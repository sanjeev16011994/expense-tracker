const asyncHandler = require("express-async-handler");
const Transaction = require("../models/transaction");

const createTransaction = asyncHandler(async (req, res) => {
  const { type, amount, description, category, date } = req.body;
  const tx = await Transaction.create({
    type,
    amount,
    description,
    category,
    date,
  });
  res.status(201).json(tx);
});

const getTransactions = asyncHandler(async (req, res) => {
  const {
    type,
    category,
    startDate,
    endDate,
    page = 1,
    limit = 20,
  } = req.query;
  const filter = {};
  if (type) filter.type = type.toLowerCase();
  if (category) filter.category = category;
  if (startDate || endDate) filter.date = {};
  if (startDate) filter.date.$gte = new Date(startDate);
  if (endDate) filter.date.$lte = new Date(endDate);

  const skip = (Math.max(Number(page), 1) - 1) * Number(limit);
  const [items, total] = await Promise.all([
    Transaction.find(filter).sort({ date: -1 }).skip(skip).limit(Number(limit)),
    Transaction.countDocuments(filter),
  ]);

  res.json({ items, total, page: Number(page), limit: Number(limit) });
});

const getTransaction = asyncHandler(async (req, res) => {
  const tx = await Transaction.findById(req.params.id);
  if (!tx) return res.status(404).json({ message: "Transaction not found" });
  res.json(tx);
});

const updateTransaction = asyncHandler(async (req, res) => {
  const tx = await Transaction.findById(req.params.id);
  if (!tx) return res.status(404).json({ message: "Transaction not found" });

  Object.assign(tx, req.body);
  await tx.save();
  res.json(tx);
});

const deleteTransaction = asyncHandler(async (req, res) => {
  const tx = await Transaction.findById(req.params.id);
  if (!tx) return res.status(404).json({ message: "Transaction not found" });
  await tx.deleteOne();
  res.json({ id: tx._id });
});

module.exports = {
  createTransaction,
  getTransaction,
  getTransactions,
  updateTransaction,
  deleteTransaction,
};
