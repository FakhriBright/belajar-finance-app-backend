const express = require('express');
const router = express.Router();
const {
  createReminder,
  getReminders
} = require('../controllers/reminderController');

router.post('/', createReminder);
router.get('/', getReminders);

module.exports = router;
