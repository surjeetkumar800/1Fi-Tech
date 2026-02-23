const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const User = require('../models/User');
const Product = require('../models/Product');

// Get Cart
router.get('/', auth, async (req, res) => {
    try {
        const user = await User.findById(req.user.id).populate('cart.product');
        res.json(user.cart);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// Add to Cart
router.post('/add', auth, async (req, res) => {
    const { productId, variant, planId, planDetails, quantity } = req.body;

    try {
        let user = await User.findById(req.user.id);

        // Check if product exists in cart with same variant and plan
        // Simple check: if product ID matches. More complex: check variant + plan.
        // user.cart.unshift({ product: productId, variant, plan: planId, planDetails, quantity });

        // For better experience, let's just push for now (allowing multiples).
        user.cart.push({ product: productId, variant, plan: planId, planDetails, quantity });

        await user.save();
        res.json(user.cart);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// Remove from Cart
router.delete('/:itemId', auth, async (req, res) => {
    try {
        let user = await User.findById(req.user.id);
        user.cart = user.cart.filter(item => item._id.toString() !== req.params.itemId);
        await user.save();
        res.json(user.cart);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
