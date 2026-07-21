import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import FoodScene from '../three/FoodScene.jsx';
import FoodCard from '../components/FoodCard.jsx';
import api from '../api/client.js';

const features = [
  { icon: '⚡', title: 'Lightning Fast', text: 'Hot meals delivered in 30 minutes or less.' },
  { icon: '🧑\u200d🍳', title: 'Top Chefs', text: 'Prepared fresh by award-winning kitchens.' },
  { icon: '🛰️', title: 'Live Tracking', text: 'Follow your order in real time to your door.' },
];

export default function Home() {
  const [popular, setPopular] = useState([]);

  useEffect(() => {
    api
      .get('/foods')
      .then(({ data }) =>
        setPopular([...data].sort((a, b) => b.rating - a.rating).slice(0, 4))
      )
      .catch(() => setPopular([]));
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-10 md:grid-cols-2 md:py-16">
          <div>
            <span className="inline-block rounded-full bg-brand-100 px-4 py-1.5 text-sm font-semibold text-brand-700">
              🚀 Now delivering in your city
            </span>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight md:text-6xl">
              Crave it. Tap it.{' '}
              <span className="text-brand-500">Devour it in 3D.</span>
            </h1>
            <p className="mt-4 max-w-md text-lg text-gray-600">
              Explore a mouth-watering menu brought to life with interactive 3D.
              Order your favorites and track them to your door.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/menu" className="btn-primary">
                Order Now
              </Link>
              <Link to="/register" className="btn-outline">
                Create Account
              </Link>
            </div>
          </div>

          <div className="h-[360px] w-full overflow-hidden rounded-3xl shadow-2xl md:h-[460px]">
            <FoodScene />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-6xl px-4 py-8">
        <div className="grid gap-4 sm:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="card p-6 text-center">
              <div className="text-4xl">{f.icon}</div>
              <h3 className="mt-3 text-lg font-bold">{f.title}</h3>
              <p className="mt-1 text-sm text-gray-500">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Popular */}
      <section className="mx-auto max-w-6xl px-4 py-8">
        <div className="mb-6 flex items-end justify-between">
          <h2 className="text-2xl font-extrabold md:text-3xl">Most Popular 🔥</h2>
          <Link to="/menu" className="text-sm font-semibold text-brand-600 hover:underline">
            View full menu →
          </Link>
        </div>
        {popular.length === 0 ? (
          <p className="text-gray-500">Loading delicious things…</p>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {popular.map((food) => (
              <FoodCard key={food._id} food={food} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
