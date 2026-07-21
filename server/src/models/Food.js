import mongoose from 'mongoose';

const foodSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    price: { type: Number, required: true, min: 0 },
    category: {
      type: String,
      required: true,
      enum: ['Burgers', 'Pizza', 'Sushi', 'Desserts', 'Drinks', 'Salads', 'Sides'],
      default: 'Burgers',
    },
    image: { type: String, default: '' },
    rating: { type: Number, default: 4.5, min: 0, max: 5 },
    isAvailable: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const Food = mongoose.model('Food', foodSchema);
export default Food;
