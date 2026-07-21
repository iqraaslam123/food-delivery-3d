import Food from '../models/Food.js';

export async function getFoods(req, res) {
  const { category, search } = req.query;
  const filter = {};
  if (category && category !== 'All') filter.category = category;
  if (search) filter.name = { $regex: search, $options: 'i' };
  const foods = await Food.find(filter).sort({ createdAt: -1 });
  return res.json(foods);
}

export async function getFood(req, res) {
  const food = await Food.findById(req.params.id);
  if (!food) return res.status(404).json({ message: 'Food not found' });
  return res.json(food);
}

export async function createFood(req, res) {
  const { name, description, price, category, image, rating, isAvailable } = req.body;
  if (!name || price === undefined || !category) {
    return res.status(400).json({ message: 'Name, price and category are required' });
  }
  const food = await Food.create({
    name,
    description,
    price,
    category,
    image,
    rating,
    isAvailable,
  });
  return res.status(201).json(food);
}

export async function updateFood(req, res) {
  const food = await Food.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!food) return res.status(404).json({ message: 'Food not found' });
  return res.json(food);
}

export async function deleteFood(req, res) {
  const food = await Food.findByIdAndDelete(req.params.id);
  if (!food) return res.status(404).json({ message: 'Food not found' });
  return res.json({ message: 'Food deleted' });
}
