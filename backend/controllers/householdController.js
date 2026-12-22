const crypto = require('crypto');
const Household = require('../models/Household');
const User = require('../models/User');

const alreadyIn = (res) => res.status(400).json({ message: 'Leave your current household first' });

exports.create = async (req, res) => {
  if (req.user.householdId) return alreadyIn(res);
  const household = await Household.create({
    name: req.body?.name,
    inviteCode: crypto.randomBytes(4).toString('hex').toUpperCase(),
    createdBy: req.user._id,
  });
  req.user.householdId = household._id;
  await req.user.save();
  res.status(201).json({ household });
};

exports.join = async (req, res) => {
  if (req.user.householdId) return alreadyIn(res);
  const inviteCode = String(req.body?.inviteCode || '').trim().toUpperCase();
  const household = await Household.findOne({ inviteCode });
  if (!household) return res.status(404).json({ message: 'Invalid invite code' });
  req.user.householdId = household._id;
  await req.user.save();
  res.json({ household });
};

exports.getMine = async (req, res) => {
  const household = await Household.findById(req.user.householdId);
  const members = await User.find({ householdId: req.user.householdId }).select('name email');
  res.json({ household, members });
};

exports.leave = async (req, res) => {
  req.user.householdId = null;
  await req.user.save();
  res.json({ message: 'You left the household' });
};
