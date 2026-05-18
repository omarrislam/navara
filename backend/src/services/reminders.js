const { Op } = require('sequelize');
const logger = require('../config/logger');
const { sendBookingReminder } = require('./email');

// 2 hours before the meeting
const LEAD_TIME_MS = 2 * 60 * 60 * 1000;
// How often the scheduler ticks
const TICK_INTERVAL_MS = 60 * 1000;
// Stop retrying after N failures so a broken booking doesn't get pinged forever
const MAX_ATTEMPTS = 3;

/**
 * Insert (or no-op) a reminder row for a confirmed booking.
 *
 * Late-booking handling:
 *   - If the meeting is more than 2 hours away → schedule reminder for `start - 2h`.
 *   - If less than 2 hours away → schedule for "now" so the scheduler picks it up
 *     on the next tick (≤ 1 minute) and the visitor still gets a heads-up.
 *   - If the meeting is already in the past → skip entirely.
 *
 * Idempotent — uses `bookingUid` as a unique key so duplicate webhook deliveries
 * (or a race between our own backend and Cal.com's webhook) won't create
 * duplicate reminders.
 *
 * @returns {Promise<{ created: boolean, reason?: string, reminder?: object }>}
 */
async function enqueueReminder({ bookingUid, attendeeEmail, attendeeName, meetingStart, meetingUrl, timezone }) {
  if (!bookingUid || !attendeeEmail || !meetingStart) {
    return { created: false, reason: 'missing required fields' };
  }

  const start = new Date(meetingStart);
  if (Number.isNaN(start.getTime())) {
    return { created: false, reason: 'invalid meetingStart' };
  }

  const now = Date.now();
  if (start.getTime() <= now) {
    return { created: false, reason: 'meeting already passed' };
  }

  // Late bookings (< 2h away) → fire on the next tick instead of a negative delay.
  const scheduledFor = new Date(Math.max(start.getTime() - LEAD_TIME_MS, now));

  const { BookingReminder } = require('../models');
  try {
    const [reminder, created] = await BookingReminder.findOrCreate({
      where: { bookingUid },
      defaults: {
        bookingUid,
        attendeeEmail,
        attendeeName: attendeeName || 'there',
        meetingStart: start,
        meetingUrl: meetingUrl || null,
        timezone: timezone || null,
        scheduledFor,
        status: 'pending',
      },
    });
    return { created, reminder };
  } catch (err) {
    logger.error({ err: err.message, bookingUid }, 'failed to enqueue reminder');
    return { created: false, reason: err.message };
  }
}

async function processDueReminders() {
  const { BookingReminder } = require('../models');
  const due = await BookingReminder.findAll({
    where: {
      status: 'pending',
      scheduledFor: { [Op.lte]: new Date() },
    },
    limit: 20, // batch — keeps each tick bounded if a backlog appears
  });

  if (due.length === 0) return;

  for (const row of due) {
    try {
      await sendBookingReminder({
        to: row.attendeeEmail,
        name: row.attendeeName,
        start: row.meetingStart,
        meetingUrl: row.meetingUrl,
        timezone: row.timezone,
      });
      row.status = 'sent';
      row.sentAt = new Date();
      row.attempts = row.attempts + 1;
      await row.save();
      logger.info({ bookingUid: row.bookingUid, email: row.attendeeEmail }, 'reminder sent');
    } catch (err) {
      row.attempts = row.attempts + 1;
      row.lastError = err.message?.slice(0, 1000) || 'unknown error';
      if (row.attempts >= MAX_ATTEMPTS) row.status = 'failed';
      await row.save();
      logger.warn({ err: err.message, bookingUid: row.bookingUid, attempts: row.attempts }, 'reminder send failed');
    }
  }
}

let timer = null;

function startReminderScheduler() {
  if (timer) return; // already running
  // First tick after a short delay so app boot isn't blocked by mail I/O
  timer = setInterval(() => {
    processDueReminders().catch((err) => {
      logger.error({ err: err.message }, 'reminder scheduler tick threw');
    });
  }, TICK_INTERVAL_MS);
  logger.info({ tickMs: TICK_INTERVAL_MS }, 'reminder scheduler started');
}

function stopReminderScheduler() {
  if (timer) {
    clearInterval(timer);
    timer = null;
  }
}

module.exports = {
  enqueueReminder,
  processDueReminders,
  startReminderScheduler,
  stopReminderScheduler,
  LEAD_TIME_MS,
};
