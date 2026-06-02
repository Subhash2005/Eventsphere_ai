const express = require('express');
const router = express.Router();
const Shop = require('../models/Shop');
const Item = require('../models/Item');
const User = require('../models/User');

// Create a Shop
router.post('/shop', async (req, res) => {
  try {
    const { ownerId, name, category, location, image } = req.body;
    
    const shop = new Shop({
      owner: ownerId,
      name,
      category,
      location,
      image: image || '/images/venue.png'
    });
    
    await shop.save();

    // Update user with shopId
    await User.findByIdAndUpdate(ownerId, { shopId: shop._id });

    res.status(201).json({ message: 'Shop created successfully', shop });
  } catch (error) {
    res.status(500).json({ error: 'Server error', details: error.message });
  }
});

// Get Shop details by User ID
router.get('/shop/user/:userId', async (req, res) => {
  try {
    const shop = await Shop.findOne({ owner: req.params.userId });
    if (!shop) return res.status(404).json({ error: 'Shop not found' });
    res.json(shop);
  } catch (error) {
    res.status(500).json({ error: 'Server error', details: error.message });
  }
});

// Get all Shops (for Customer Marketplace)
router.get('/shops', async (req, res) => {
  try {
    const shops = await Shop.find();
    // We fetch items so the frontend can search through them
    const items = await Item.find();
    
    // Attach items to shops
    const shopsWithItems = shops.map(shop => {
      const shopItems = items.filter(item => item.shop.toString() === shop._id.toString());
      return {
        ...shop.toObject(),
        items: shopItems
      };
    });
    
    res.json(shopsWithItems);
  } catch (error) {
    res.status(500).json({ error: 'Server error', details: error.message });
  }
});

const Order = require('../models/Order');

// Place an Order
router.post('/order', async (req, res) => {
  try {
    const { shopId, vendorId, teamId, itemId, quantity, totalPrice } = req.body;
    const order = new Order({
      shopId, vendorId, teamId, itemId, quantity, totalPrice
    });
    await order.save();
    res.status(201).json({ message: 'Order placed successfully', order });
  } catch (error) {
    res.status(500).json({ error: 'Server error', details: error.message });
  }
});

// Get Orders for a specific vendor
router.get('/orders/vendor/:vendorId', async (req, res) => {
  try {
    const orders = await Order.find({ vendorId: req.params.vendorId })
      .populate('itemId')
      .populate('teamId', 'name email phone')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: 'Server error', details: error.message });
  }
});

// Add an Item to a Shop
router.post('/item', async (req, res) => {
  try {
    const { shopId, name, description, price, unit } = req.body;
    
    const item = new Item({
      shop: shopId,
      name,
      description,
      price,
      unit
    });
    
    await item.save();
    res.status(201).json({ message: 'Item added successfully', item });
  } catch (error) {
    res.status(500).json({ error: 'Server error', details: error.message });
  }
});

// Get Shop by Shop ID (Public)
router.get('/shop/public/:shopId', async (req, res) => {
  try {
    const shop = await Shop.findById(req.params.shopId);
    if (!shop) return res.status(404).json({ error: 'Shop not found' });
    res.json(shop);
  } catch (error) {
    res.status(500).json({ error: 'Server error', details: error.message });
  }
});

// Get Items for a specific Shop
router.get('/shop/:shopId/items', async (req, res) => {
  try {
    const items = await Item.find({ shop: req.params.shopId });
    res.json(items);
  } catch (error) {
    res.status(500).json({ error: 'Server error', details: error.message });
  }
});

module.exports = router;
