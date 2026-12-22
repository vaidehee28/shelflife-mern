const { Schema, model } = require('mongoose');

const shoppingItemSchema = new Schema(
  {
    householdId: { type: Schema.Types.ObjectId, ref: 'Household', required: true },
    pantryItemId: { type: Schema.Types.ObjectId, ref: 'PantryItem' },
    name: { type: String, required: true, trim: true, maxlength: 100 },
    category: String,
    unit: String,
    purchased: { type: Boolean, default: false },
  },
  { timestamps: true }
);

// Only one pending entry per pantry item, even with simultaneous clicks
shoppingItemSchema.index(
  { householdId: 1, pantryItemId: 1 },
  { unique: true, partialFilterExpression: { purchased: false, pantryItemId: { $type: 'objectId' } } }
);

module.exports = model('ShoppingItem', shoppingItemSchema);
