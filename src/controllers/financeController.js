const Finance = require('../models/financeModel');

exports.createFinance = async (req, res) => {
  const finance = await Finance.create(req.body);
  res.status(201).json(finance);
};

exports.getFinances = async (req, res) => {
  const finances = await Finance.find();
  res.json(finances);
};

exports.updateFinance = async (req, res) => {
  const finance = await Finance.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(finance);
};

exports.deleteFinance = async (req, res) => {
  await Finance.findByIdAndDelete(req.params.id);
  res.json({ message: 'Finance deleted' });
};
