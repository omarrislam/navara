const nodemailer = require('nodemailer');
const logger = require('../config/logger');

async function getTransport() {
  // DB-first per R6 — fall back to env if row missing or DB unreachable
  let cfg = null;
  try {
    const { EmailConfig } = require('../models');
    cfg = await EmailConfig.findByPk(1);
  } catch (err) {
    logger.warn({ err: err.message }, 'email config DB read failed; using env fallback');
  }

  const host = cfg?.smtpHost || process.env.SMTP_HOST;
  const port = cfg?.smtpPort || Number(process.env.SMTP_PORT) || 465;
  const secure = cfg?.smtpSecure ?? (process.env.SMTP_SECURE === 'false' ? false : true);
  const user = cfg?.smtpUser || process.env.SMTP_USER;
  const pass = cfg?.smtpPass || process.env.SMTP_PASS;

  if (!host || !user || !pass) {
    throw new Error('SMTP configuration missing (need host/user/pass)');
  }

  return {
    transport: nodemailer.createTransport({ host, port, secure, auth: { user, pass } }),
    fromName: cfg?.fromName || 'Navara',
    fromEmail: cfg?.fromEmail || user,
    notifyEmail: cfg?.notifyEmail || process.env.NOTIFY_EMAIL,
  };
}

function formatLeadBody(lead) {
  return [
    `Name:     ${lead.name}`,
    `Company:  ${lead.company}`,
    `Market:   ${lead.market}`,
    `Industry: ${lead.industry}`,
    `Goal:     ${lead.goal || '-'}`,
    `Services: ${Array.isArray(lead.services) ? lead.services.join(', ') : '-'}`,
    `Budget:   ${lead.budget || '-'}`,
    `Phone:    ${lead.phone || '-'}`,
    `Email:    ${lead.email}`,
    '',
    'Note:',
    lead.note || '(none)',
    '',
    `Submitted at: ${lead.submittedAt?.toISOString?.() || lead.submittedAt}`,
    `Lead ID: ${lead.id}`,
  ].join('\n');
}

async function sendLeadNotification(lead) {
  const { transport, fromName, fromEmail, notifyEmail } = await getTransport();
  if (!notifyEmail) throw new Error('notifyEmail not configured');

  const subject = `New Lead: ${lead.name} from ${lead.company} (${lead.market})`;
  const text = formatLeadBody(lead);

  await transport.sendMail({
    from: `"${fromName}" <${fromEmail}>`,
    to: notifyEmail,
    subject,
    text,
  });
}

async function sendTestEmail() {
  const { transport, fromName, fromEmail, notifyEmail } = await getTransport();
  if (!notifyEmail) throw new Error('notifyEmail not configured');

  await transport.sendMail({
    from: `"${fromName}" <${fromEmail}>`,
    to: notifyEmail,
    subject: 'Navara — SMTP test email',
    text: `This is a test email from the Navara backend at ${new Date().toISOString()}.\n\nIf you received this, your SMTP configuration is working correctly.`,
  });
}

function formatStartTime(iso, timezone) {
  if (!iso) return null;
  try {
    const d = new Date(iso);
    return d.toLocaleString('en-US', {
      timeZone: timezone || undefined,
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      timeZoneName: 'short',
    });
  } catch {
    return iso;
  }
}

/**
 * Sends the pre-meeting reminder. Picks one of two copy variants depending on lead time:
 *   - default: "Reminder — your call with Navara is in 2 hours"
 *   - imminent (<= 30 min away): "Heads up — your call is starting soon"
 *
 * @param {object} args
 * @param {string} args.to            Visitor email
 * @param {string} args.name          Visitor full name
 * @param {Date}   args.start         Meeting start time
 * @param {string} [args.meetingUrl]  Join link
 * @param {string} [args.timezone]    IANA tz for pretty rendering
 */
async function sendBookingReminder({ to, name, start, meetingUrl, timezone }) {
  if (!to) throw new Error('to email required');
  if (!start) throw new Error('start required');

  const { transport, fromName, fromEmail, notifyEmail } = await getTransport();
  const startPretty = formatStartTime(start, timezone);
  const minutesAway = Math.round((new Date(start).getTime() - Date.now()) / 60000);
  const imminent = minutesAway <= 30;

  const subject = imminent
    ? `Heads up — your call with ${fromName} is starting soon`
    : `Reminder — your call with ${fromName} is in 2 hours`;

  const body = [
    `Hi ${name || 'there'},`,
    '',
    imminent
      ? `Quick reminder — your discovery call with ${fromName} is starting in about ${Math.max(minutesAway, 0)} minutes.`
      : `Just a friendly reminder that your discovery call with ${fromName} is in about 2 hours.`,
    '',
    startPretty ? `📅  ${startPretty}` : null,
    meetingUrl ? `🔗  Join: ${meetingUrl}` : null,
    '',
    `If anything has come up and you need to reschedule, just reply to this email — we'll sort it out.`,
    '',
    `Looking forward to speaking with you.`,
    '',
    `— ${fromName}`,
  ].filter(Boolean).join('\n');

  await transport.sendMail({
    from: `"${fromName}" <${fromEmail}>`,
    to,
    replyTo: notifyEmail || fromEmail,
    subject,
    text: body,
  });
}

module.exports = {
  getTransport,
  sendLeadNotification,
  sendTestEmail,
  sendBookingReminder,
  formatLeadBody,
};
