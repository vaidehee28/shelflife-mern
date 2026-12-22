const { Schema, model } = require('mongoose');

const CATEGORIES = ['Dairy', 'Produce', 'Groceries', 'Medicine', 'Snacks'];

const pantryItemSchema = new Schema(
  {
    householdId: { type: Schema.Types.ObjectId, ref: 'Household', required: true, index: true },
    name: { type: String, required: true, trim: true, maxlength: 100 },
    category: { type: String, required: true, enum: CATEGORIES },
    quantity: { type: Number, required: true, min: 0 },
    unit: { type: String, required: true, trim: true, default: 'pcs', maxlength: 20 },
    expiryDate: { type: Date, required: true },
    lowStockThreshold: { type: Number, min: 0, default: 1 },
    alertDaysBefore: { type: Number, min: 0, default: 3 },
  },
  { timestamps: true }
);

module.exports = model('PantryItem', pantryItemSchema);
