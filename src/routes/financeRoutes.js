const express = require('express');
const router = express.Router();
const {
  createFinance,
  getFinances,
  updateFinance,
  deleteFinance
} = require('../controllers/financeController');

router.post('/', createFinance);
router.get('/', getFinances);
router.put('/:id', updateFinance);
router.delete('/:id', deleteFinance);

module.exports = router;
