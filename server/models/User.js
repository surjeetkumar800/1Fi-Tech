const mongoose = require('mongoose');

const CartItemSchema = new mongoose.Schema({
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
    variant: {
        color: String,
        storage: String,
        price: Number,
        image: String
    },
    plan: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product.emiPlans'
    },
    planDetails: {
        months: Number,
        interestRate: Number,
        emiAmount: Number
    },
    quantity: { type: Number, default: 1 }
});

const UserSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    cart: [CartItemSchema],
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', UserSchema);
