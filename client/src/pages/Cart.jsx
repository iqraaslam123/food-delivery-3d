import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function Cart() {
  const { items, setQuantity, removeItem, subtotal, count, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const deliveryFee = items.length ? 2.99 : 0;
  const total = Math.round((subtotal + deliveryFee) * 100) / 100;

  const goCheckout = () => {
    navigate(user ? '/checkout' : '/login', {
      state: user ? undefined : { from: '/checkout' },
    });
  };

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <div className="text-6xl">🛒</div>
        <h1 className="mt-4 text-2xl font-extrabold">Your cart is empty</h1>
        <p className="mt-2 text-gray-500">Add some delicious dishes to get started.</p>
        <Link to="/menu" className="btn-primary mt-6">
          Browse Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <h1 className="text-3xl font-extrabold">Your Cart ({count})</h1>
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          {items.map((item) => (
            <div key={item._id} className="card flex items-center gap-4 p-4">
              <img
                src={item.image}
                alt={item.name}
                className="h-20 w-20 rounded-xl object-cover"
              />
              <div className="flex-1">
                <h3 className="font-bold">{item.name}</h3>
                <p className="text-sm text-gray-500">${item.price.toFixed(2)} each</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setQuantity(item._id, item.quantity - 1)}
                  className="h-8 w-8 rounded-lg bg-brand-50 font-bold text-brand-600"
                >
                  −
                </button>
                <span className="w-6 text-center font-semibold">{item.quantity}</span>
                <button
                  onClick={() => setQuantity(item._id, item.quantity + 1)}
                  className="h-8 w-8 rounded-lg bg-brand-50 font-bold text-brand-600"
                >
                  +
                </button>
              </div>
              <div className="w-20 text-right font-extrabold text-brand-600">
                ${(item.price * item.quantity).toFixed(2)}
              </div>
              <button
                onClick={() => removeItem(item._id)}
                className="text-gray-400 hover:text-red-500"
                aria-label="Remove"
              >
                ✕
              </button>
            </div>
          ))}
          <button onClick={clearCart} className="text-sm text-gray-500 hover:text-red-500">
            Clear cart
          </button>
        </div>

        <div className="card h-fit p-6">
          <h2 className="text-lg font-bold">Order Summary</h2>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-gray-500">Subtotal</dt>
              <dd className="font-semibold">${subtotal.toFixed(2)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-gray-500">Delivery</dt>
              <dd className="font-semibold">${deliveryFee.toFixed(2)}</dd>
            </div>
            <div className="mt-2 flex justify-between border-t pt-3 text-base">
              <dt className="font-bold">Total</dt>
              <dd className="font-extrabold text-brand-600">${total.toFixed(2)}</dd>
            </div>
          </dl>
          <button onClick={goCheckout} className="btn-primary mt-6 w-full">
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
}
