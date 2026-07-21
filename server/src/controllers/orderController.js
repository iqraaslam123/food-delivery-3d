import Order from '../models/Order.js';
import Food from '../models/Food.js';

export async function createOrder(req, res) {
  const { items, deliveryAddress, phone, paymentMethod } = req.body;

  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ message: 'Order must contain at least one item' });
  }
  if (!deliveryAddress || !phone) {
    return res.status(400).json({ message: 'Delivery address and phone are required' });
  }

  // Re-price from the database to avoid trusting client-provided prices.
  const foodIds = items.map((i) => i.food);
  const foods = await Food.find({ _id: { $in: foodIds } });
  const foodMap = new Map(foods.map((f) => [String(f._id), f]));

  const orderItems = [];
  let totalAmount = 0;
  for (const item of items) {
    const food = foodMap.get(String(item.food));
    if (!food) {
      return res.status(400).json({ message: `Invalid food item: ${item.food}` });
    }
    const quantity = Math.max(1, Number(item.quantity) || 1);
    totalAmount += food.price * quantity;
    orderItems.push({
      food: food._id,
      name: food.name,
      price: food.price,
      quantity,
      image: food.image,
    });
  }

  const order = await Order.create({
    user: req.user._id,
    items: orderItems,
    totalAmount: Math.round(totalAmount * 100) / 100,
    deliveryAddress,
    phone,
    paymentMethod: paymentMethod === 'card' ? 'card' : 'cash',
  });

  return res.status(201).json(order);
}

export async function getMyOrders(req, res) {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  return res.json(orders);
}

export async function getOrder(req, res) {
  const order = await Order.findById(req.params.id);
  if (!order) return res.status(404).json({ message: 'Order not found' });
  if (String(order.user) !== String(req.user._id) && req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Not authorized to view this order' });
  }
  return res.json(order);
}

export async function getAllOrders(req, res) {
  const orders = await Order.find()
    .sort({ createdAt: -1 })
    .populate('user', 'name email');
  return res.json(orders);
}

export async function updateOrderStatus(req, res) {
  const { status } = req.body;
  const allowed = ['pending', 'preparing', 'out-for-delivery', 'delivered', 'cancelled'];
  if (!allowed.includes(status)) {
    return res.status(400).json({ message: 'Invalid status' });
  }
  const order = await Order.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true }
  );
  if (!order) return res.status(404).json({ message: 'Order not found' });
  return res.json(order);
}
