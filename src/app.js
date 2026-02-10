const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const app = express();
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Finance App jalan 🚀');
});

// Routes
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/finances', require('./routes/financeRoutes'));
app.use('/api/reminders', require('./routes/reminderRoutes'));

module.exports = app;
