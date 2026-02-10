const Reminder = require('../models/reminderModel');

exports.createReminder = async (req, res) => {
  const reminder = await Reminder.create(req.body);
  res.status(201).json(reminder);
};

exports.getReminders = async (req, res) => {
  const reminders = await Reminder.find();
  res.json(reminders);
};
