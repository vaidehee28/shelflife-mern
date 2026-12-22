const { Schema, model } = require('mongoose');

const userSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 60 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true, match: /^\S+@\S+\.\S+$/ },
    password: { type: String, required: true, select: false },
    householdId: { type: Schema.Types.ObjectId, ref: 'Household', default: null },
    tokenVersion: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = model('User', userSchema);
