const mongoose = require('mongoose');

const EMIPlanSchema = new mongoose.Schema({
  months: { type: Number, required: true },
  interestRate: { type: Number, required: true }, // e.g. 10.5
  processingFee: { type: Number, default: 0 },
  cashback: { type: Number, default: 0 },
});

const VariantSchema = new mongoose.Schema({
  color: { type: String, required: true },
  storage: { type: String, required: true },
  price: { type: Number, required: true },
  mrp: { type: Number, required: true },
  images: [{ type: String }], // URLs
});

const ProductSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  description: { type: String },
  variants: [VariantSchema],
  emiPlans: [EMIPlanSchema], // Plans available for this product
  features: [{ type: String }], // Key features
});

module.exports = mongoose.model('Product', ProductSchema);
