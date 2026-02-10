const User = require('../models/userModel');

exports.registerUser = async (req, res) => {
  const user = await User.create(req.body);
  res.status(201).json(user);
};

exports.loginUser = async (req, res) => {
  const user = await User.findOne({ email: req.body.email });
  if (!user) return res.status(401).json({ message: 'User not found' });
  res.json(user);
};
