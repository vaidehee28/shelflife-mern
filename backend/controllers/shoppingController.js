const ShoppingItem = require('../models/ShoppingItem');

const scope = (req) => ({ _id: req.params.id, householdId: req.user.householdId });
const notFound = (res) => res.status(404).json({ message: 'Item not found' });

exports.list = async (req, res) => {
  const items = await ShoppingItem.find({ householdId: req.user.householdId }).sort({ purchased: 1, createdAt: -1 });
  res.json({ items });
};

exports.create = async (req, res) => {
  const name = String(req.body?.name || '').trim();
  if (!name) return res.status(400).json({ message: 'name is required' });
  const item = await ShoppingItem.create({ householdId: req.user.householdId, name });
  res.status(201).json({ item });
};

exports.update = async (req, res) => {
  const { purchased } = req.body || {};
  if (typeof purchased !== 'boolean') return res.status(400).json({ message: 'purchased must be true or false' });
  const item = await ShoppingItem.findOneAndUpdate(scope(req), { purchased }, { new: true });
  if (!item) return notFound(res);
  res.json({ item });
};

exports.remove = async (req, res) => {
  const item = await ShoppingItem.findOneAndDelete(scope(req));
  if (!item) return notFound(res);
  res.json({ message: 'Item removed' });
};
