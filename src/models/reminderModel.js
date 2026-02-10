const mongoose = require('mongoose');

const reminderSchema = mongoose.Schema({
  title: { type: String, required: true },
  date: { type: Date, required: true }
});

module.exports = mongoose.model('Reminder', reminderSchema);
