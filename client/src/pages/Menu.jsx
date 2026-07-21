import { useEffect, useState } from 'react';
import FoodCard from '../components/FoodCard.jsx';
import api from '../api/client.js';

const categories = [
  'All',
  'Burgers',
  'Pizza',
  'Sushi',
  'Desserts',
  'Drinks',
  'Salads',
  'Sides',
];

export default function Menu() {
  const [foods, setFoods] = useState([]);
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const params = {};
    if (category !== 'All') params.category = category;
    if (search) params.search = search;
    const t = setTimeout(() => {
      api
        .get('/foods', { params })
        .then(({ data }) => setFoods(data))
        .catch(() => setFoods([]))
        .finally(() => setLoading(false));
    }, 250);
    return () => clearTimeout(t);
  }, [category, search]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-3xl font-extrabold md:text-4xl">Our Menu</h1>
      <p className="mt-1 text-gray-500">Pick your cravings and add them to the cart.</p>

      <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${
                category === c
                  ? 'bg-brand-500 text-white shadow'
                  : 'bg-white text-gray-600 ring-1 ring-black/5 hover:bg-brand-50'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search dishes…"
          className="input md:max-w-xs"
        />
      </div>

      <div className="mt-8">
        {loading ? (
          <p className="text-gray-500">Loading menu…</p>
        ) : foods.length === 0 ? (
          <p className="text-gray-500">No dishes found. Try another search.</p>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {foods.map((food) => (
              <FoodCard key={food._id} food={food} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
