import { useCart } from '../context/CartContext.jsx';

export default function FoodCard({ food }) {
  const { addItem } = useCart();

  return (
    <div className="card group overflow-hidden transition hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-44 overflow-hidden bg-brand-100">
        {food.image ? (
          <img
            src={food.image}
            alt={food.name}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
          />
        ) : (
          <div className="grid h-full w-full place-items-center text-5xl">🍽️</div>
        )}
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-brand-600">
          {food.category}
        </span>
        <span className="absolute right-3 top-3 rounded-full bg-black/70 px-2.5 py-1 text-xs font-semibold text-white">
          ★ {food.rating?.toFixed(1)}
        </span>
      </div>
      <div className="p-4">
        <h3 className="text-lg font-bold">{food.name}</h3>
        <p className="mt-1 line-clamp-2 h-10 text-sm text-gray-500">{food.description}</p>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-xl font-extrabold text-brand-600">
            ${food.price.toFixed(2)}
          </span>
          <button onClick={() => addItem(food)} className="btn-primary px-4 py-2 text-sm">
            Add +
          </button>
        </div>
      </div>
    </div>
  );
}
