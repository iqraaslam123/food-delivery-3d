import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDB } from './config/db.js';
import Food from './models/Food.js';
import User from './models/User.js';
import Order from './models/Order.js';

const img = (id) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=600&q=80`;

const foods = [
  {
    name: 'Classic Cheeseburger',
    description: 'Juicy beef patty, cheddar, lettuce, tomato and house sauce.',
    price: 9.99,
    category: 'Burgers',
    image: img('1568901346375-23c9450c58cd'),
    rating: 4.7,
  },
  {
    name: 'Double Bacon Burger',
    description: 'Two patties, crispy bacon and melted cheese.',
    price: 12.49,
    category: 'Burgers',
    image: img('1550547660-d9450f859349'),
    rating: 4.8,
  },
  {
    name: 'Margherita Pizza',
    description: 'Fresh mozzarella, basil and San Marzano tomatoes.',
    price: 11.0,
    category: 'Pizza',
    image: img('1574071318508-1cdbab80d002'),
    rating: 4.6,
  },
  {
    name: 'Pepperoni Pizza',
    description: 'Loaded with pepperoni and gooey cheese.',
    price: 13.5,
    category: 'Pizza',
    image: img('1628840042765-356cda07504e'),
    rating: 4.9,
  },
  {
    name: 'Salmon Nigiri Set',
    description: 'Eight pieces of fresh salmon nigiri.',
    price: 15.75,
    category: 'Sushi',
    image: img('1579871494447-9811cf80d66c'),
    rating: 4.8,
  },
  {
    name: 'Dragon Roll',
    description: 'Shrimp tempura, avocado and eel sauce.',
    price: 14.25,
    category: 'Sushi',
    image: img('1617196034796-73dfa7b1fd56'),
    rating: 4.7,
  },
  {
    name: 'Chocolate Lava Cake',
    description: 'Warm molten chocolate cake with vanilla ice cream.',
    price: 6.5,
    category: 'Desserts',
    image: img('1606313564200-e75d5e30476c'),
    rating: 4.9,
  },
  {
    name: 'New York Cheesecake',
    description: 'Creamy classic cheesecake with berry compote.',
    price: 6.0,
    category: 'Desserts',
    image: img('1533134242443-d4fd215305ad'),
    rating: 4.6,
  },
  {
    name: 'Fresh Lemonade',
    description: 'Hand-squeezed lemonade with mint.',
    price: 3.5,
    category: 'Drinks',
    image: img('1621263764928-df1444c5e859'),
    rating: 4.5,
  },
  {
    name: 'Iced Caramel Latte',
    description: 'Espresso, milk and caramel over ice.',
    price: 4.25,
    category: 'Drinks',
    image: img('1461023058943-07fcbe16d735'),
    rating: 4.6,
  },
  {
    name: 'Caesar Salad',
    description: 'Romaine, parmesan, croutons and Caesar dressing.',
    price: 8.0,
    category: 'Salads',
    image: img('1550304943-4f24f54ddde9'),
    rating: 4.4,
  },
  {
    name: 'Crispy French Fries',
    description: 'Golden fries with sea salt.',
    price: 4.0,
    category: 'Sides',
    image: img('1573080496219-bb080dd4f877'),
    rating: 4.5,
  },
];

async function run() {
  const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/food_delivery_3d';
  await connectDB(uri);

  await Promise.all([Food.deleteMany({}), User.deleteMany({}), Order.deleteMany({})]);

  await Food.insertMany(foods);

  await User.create({
    name: 'Admin',
    email: 'admin@food.com',
    password: 'admin123',
    role: 'admin',
    address: '1 Admin Street',
    phone: '555-0100',
  });

  await User.create({
    name: 'Demo User',
    email: 'user@food.com',
    password: 'user123',
    role: 'user',
    address: '42 Demo Avenue',
    phone: '555-0199',
  });

  console.log(`Seeded ${foods.length} foods and 2 users.`);
  console.log('Admin login: admin@food.com / admin123');
  console.log('User login:  user@food.com / user123');

  await mongoose.disconnect();
  process.exit(0);
}

run().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
