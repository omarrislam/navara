'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('booking_reminders', {
      id: { type: Sequelize.INTEGER.UNSIGNED, primaryKey: true, autoIncrement: true },
      booking_uid: { type: Sequelize.STRING(255), allowNull: false, unique: true },
      attendee_email: { type: Sequelize.STRING(255), allowNull: false },
      attendee_name: { type: Sequelize.STRING(255), allowNull: false },
      meeting_start: { type: Sequelize.DATE, allowNull: false },
      meeting_url: { type: Sequelize.STRING(500), allowNull: true },
      timezone: { type: Sequelize.STRING(64), allowNull: true },
      scheduled_for: { type: Sequelize.DATE, allowNull: false },
      status: {
        type: Sequelize.ENUM('pending', 'sent', 'failed', 'cancelled'),
        allowNull: false,
        defaultValue: 'pending',
      },
      attempts: { type: Sequelize.INTEGER.UNSIGNED, allowNull: false, defaultValue: 0 },
      last_error: { type: Sequelize.TEXT, allowNull: true },
      sent_at: { type: Sequelize.DATE, allowNull: true },
      created_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.literal('CURRENT_TIMESTAMP') },
    });

    await queryInterface.addIndex('booking_reminders', ['status', 'scheduled_for'], {
      name: 'idx_reminders_status_due',
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('booking_reminders');
  },
};
