const PantryItem = require('../models/PantryItem');
const ShoppingItem = require('../models/ShoppingItem');
const withExpiry = require('../utils/expiry');

const FIELDS = ['name', 'category', 'quantity', 'unit', 'expiryDate', 'lowStockThreshold', 'alertDaysBefore'];
// Whitelist: clients can never set householdId
const pick = (body = {}) =>
  Object.fromEntries(FIELDS.filter((f) => body[f] !== undefined).map((f) => [f, body[f]]));
const scope = (req) => ({ _id: req.params.id, householdId: req.user.householdId });
const notFound = (res) => res.status(404).json({ message: 'Item not found' });
const getStep = (req) => {
  const step = Number(req.body?.amount ?? 1);
  return Number.isFinite(step) && step > 0 ? step : null;
};
const badStep = (res) => res.status(400).json({ message: 'amount must be a positive number' });

async function addToShoppingList(item) {
  const filter = { householdId: item.householdId, pantryItemId: item._id, purchased: false };
  try {
    const result = await ShoppingItem.updateOne(
      filter,
      { $setOnInsert: { name: item.name, category: item.category, unit: item.unit } },
      { upsert: true }
    );
    return result.upsertedCount > 0;
  } catch (err) {
    if (err.code === 11000) return false; // added by a simultaneous request
    throw err;
  }
}

// Atomic update so two members clicking at once don't overwrite each other
const changeQuantity = (req, delta) =>
  PantryItem.findOneAndUpdate(
    scope(req),
    [{ $set: { quantity: { $max: [0, { $round: [{ $add: ['$quantity', delta] }, 3] }] } } }],
    { new: true }
  );

exports.list = async (req, res) => {
  const filter = { householdId: req.user.householdId };
  if (req.query.category) filter.category = String(req.query.category);
  const items = await PantryItem.find(filter).sort({ expiryDate: 1 });
  res.json({ items: items.map(withExpiry) });
};

exports.getOne = async (req, res) => {
  const item = await PantryItem.findOne(scope(req));
  if (!item) return notFound(res);
  res.json({ item: withExpiry(item) });
};

exports.create = async (req, res) => {
  const item = await PantryItem.create({ ...pick(req.body), householdId: req.user.householdId });
  res.status(201).json({ item: withExpiry(item) });
};

exports.update = async (req, res) => {
  const item = await PantryItem.findOne(scope(req));
  if (!item) return notFound(res);
  item.set(pick(req.body));
  await item.save();
  res.json({ item: withExpiry(item) });
};

exports.remove = async (req, res) => {
  const item = await PantryItem.findOneAndDelete(scope(req));
  if (!item) return notFound(res);
  await ShoppingItem.deleteMany({ pantryItemId: item._id, householdId: item.householdId, purchased: false });
  res.json({ message: 'Item deleted' });
};

exports.decrement = async (req, res) => {
  const step = getStep(req);
  if (!step) return badStep(res);
  const item = await changeQuantity(req, -step);
  if (!item) return notFound(res);
  const addedToShoppingList = item.quantity <= item.lowStockThreshold && (await addToShoppingList(item));
  res.json({ item: withExpiry(item), addedToShoppingList });
};

exports.increment = async (req, res) => {
  const step = getStep(req);
  if (!step) return badStep(res);
  const item = await changeQuantity(req, step);
  if (!item) return notFound(res);
  res.json({ item: withExpiry(item) });
};
