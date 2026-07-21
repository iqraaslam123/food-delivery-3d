import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import api from '../api/client.js';

export default function Checkout() {
  const { items, subtotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    deliveryAddress: user?.address || '',
    phone: user?.phone || '',
    paymentMethod: 'cash',
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const deliveryFee = items.length ? 2.99 : 0;
  const total = Math.round((subtotal + deliveryFee) * 100) / 100;

  const change = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.deliveryAddress || !form.phone) {
      setError('Please provide a delivery address and phone number.');
      return;
    }
    setSubmitting(true);
    try {
      await api.post('/orders', {
        items: items.map((i) => ({ food: i._id, quantity: i.quantity })),
        deliveryAddress: form.deliveryAddress,
        phone: form.phone,
        paymentMethod: form.paymentMethod,
      });
      clearCart();
      navigate('/orders', { state: { justOrdered: true } });
    } catch (err) {
      setError(err.response?.data?.message || 'Could not place order. Try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <h1 className="text-2xl font-extrabold">Nothing to check out</h1>
        <button onClick={() => navigate('/menu')} className="btn-primary mt-6">
          Browse Menu
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <h1 className="text-3xl font-extrabold">Checkout</h1>
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <form onSubmit={submit} className="card space-y-4 p-6 lg:col-span-2">
          <h2 className="text-lg font-bold">Delivery Details</h2>
          {error && (
            <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>
          )}
          <div>
            <label className="label">Delivery Address</label>
            <textarea
              name="deliveryAddress"
              value={form.deliveryAddress}
              onChange={change}
              rows={3}
              className="input"
              placeholder="Street, city, apartment…"
            />
          </div>
          <div>
            <label className="label">Phone Number</label>
            <input
              name="phone"
              value={form.phone}
              onChange={change}
              className="input"
              placeholder="Your contact number"
            />
          </div>
          <div>
            <label className="label">Payment Method</label>
            <div className="flex gap-3">
              {['cash', 'card'].map((m) => (
                <label
                  key={m}
                  className={`flex-1 cursor-pointer rounded-xl border px-4 py-3 text-center capitalize ${
                    form.paymentMethod === m
                      ? 'border-brand-500 bg-brand-50 font-semibold text-brand-700'
                      : 'border-gray-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value={m}
                    checked={form.paymentMethod === m}
                    onChange={change}
                    className="hidden"
                  />
                  {m === 'cash' ? '💵 Cash on Delivery' : '💳 Card'}
                </label>
              ))}
            </div>
          </div>
          <button disabled={submitting} className="btn-primary w-full">
            {submitting ? 'Placing order…' : `Place Order — $${total.toFixed(2)}`}
          </button>
        </form>

        <div className="card h-fit p-6">
          <h2 className="text-lg font-bold">Summary</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {items.map((i) => (
              <li key={i._id} className="flex justify-between">
                <span className="text-gray-600">
                  {i.name} × {i.quantity}
                </span>
                <span className="font-semibold">${(i.price * i.quantity).toFixed(2)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 space-y-2 border-t pt-3 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Delivery</span>
              <span>${deliveryFee.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-base font-extrabold text-brand-600">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
