const { DataTypes } = require('sequelize');

/**
 * Queue row for the "2 hours before the meeting" reminder.
 * The reminder service polls this table once a minute and dispatches anything
 * whose `scheduledFor` has passed and whose status is still `pending`.
 *
 * `bookingUid` is unique so a Cal.com webhook fired twice (or our own backend
 * race vs. the webhook) cannot enqueue duplicates.
 */
module.exports = (sequelize) => {
  const BookingReminder = sequelize.define(
    'BookingReminder',
    {
      id: {
        type: DataTypes.INTEGER.UNSIGNED,
        primaryKey: true,
        autoIncrement: true,
      },
      bookingUid: {
        type: DataTypes.STRING(255),
        allowNull: false,
        unique: true,
        field: 'booking_uid',
      },
      attendeeEmail: { type: DataTypes.STRING(255), allowNull: false, field: 'attendee_email' },
      attendeeName: { type: DataTypes.STRING(255), allowNull: false, field: 'attendee_name' },
      meetingStart: { type: DataTypes.DATE, allowNull: false, field: 'meeting_start' },
      meetingUrl: { type: DataTypes.STRING(500), allowNull: true, field: 'meeting_url' },
      timezone: { type: DataTypes.STRING(64), allowNull: true },
      scheduledFor: { type: DataTypes.DATE, allowNull: false, field: 'scheduled_for' },
      status: {
        type: DataTypes.ENUM('pending', 'sent', 'failed', 'cancelled'),
        allowNull: false,
        defaultValue: 'pending',
      },
      attempts: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false, defaultValue: 0 },
      lastError: { type: DataTypes.TEXT, allowNull: true, field: 'last_error' },
      sentAt: { type: DataTypes.DATE, allowNull: true, field: 'sent_at' },
      createdAt: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW, field: 'created_at' },
    },
    {
      tableName: 'booking_reminders',
      timestamps: false,
      underscored: true,
      indexes: [
        { name: 'idx_reminders_status_due', fields: ['status', 'scheduled_for'] },
      ],
    }
  );

  return BookingReminder;
};
