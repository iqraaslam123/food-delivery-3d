import { useEffect, useState, useCallback } from 'react';
import api from '../api/client.js';

const categories = ['Burgers', 'Pizza', 'Sushi', 'Desserts', 'Drinks', 'Salads', 'Sides'];
const statuses = ['pending', 'preparing', 'out-for-delivery', 'delivered', 'cancelled'];

const emptyFood = {
  name: '',
  description: '',
  price: '',
  category: 'Burgers',
  image: '',
  rating: 4.5,
};

export default function Admin() {
  const [tab, setTab] = useState('foods');

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-3xl font-extrabold">Admin Dashboard</h1>
      <div className="mt-4 flex gap-2">
        {['foods', 'orders'].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`rounded-full px-5 py-2 text-sm font-semibold capitalize transition ${
              tab === t ? 'bg-brand-500 text-white' : 'bg-white ring-1 ring-black/5'
            }`}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="mt-6">{tab === 'foods' ? <FoodsManager /> : <OrdersManager />}</div>
    </div>
  );
}

function FoodsManager() {
  const [foods, setFoods] = useState([]);
  const [form, setForm] = useState(emptyFood);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');

  const load = useCallback(() => {
    api.get('/foods').then(({ data }) => setFoods(data));
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const change = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const reset = () => {
    setForm(emptyFood);
    setEditingId(null);
    setError('');
  };

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    const payload = {
      ...form,
      price: Number(form.price),
      rating: Number(form.rating),
    };
    try {
      if (editingId) {
        await api.put(`/foods/${editingId}`, payload);
      } else {
        await api.post('/foods', payload);
      }
      reset();
      load();
    } catch (err) {
      setError(err.response?.data?.message || 'Save failed.');
    }
  };

  const edit = (food) => {
    setEditingId(food._id);
    setForm({
      name: food.name,
      description: food.description,
      price: food.price,
      category: food.category,
      image: food.image,
      rating: food.rating,
    });
  };

  const remove = async (id) => {
    if (!window.confirm('Delete this item?')) return;
    await api.delete(`/foods/${id}`);
    load();
  };

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <form onSubmit={submit} className="card h-fit space-y-3 p-5">
        <h2 className="text-lg font-bold">{editingId ? 'Edit Dish' : 'Add Dish'}</h2>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <input name="name" value={form.name} onChange={change} placeholder="Name" className="input" required />
        <textarea
          name="description"
          value={form.description}
          onChange={change}
          placeholder="Description"
          className="input"
          rows={2}
        />
        <div className="grid grid-cols-2 gap-3">
          <input
            name="price"
            value={form.price}
            onChange={change}
            placeholder="Price"
            type="number"
            step="0.01"
            className="input"
            required
          />
          <input
            name="rating"
            value={form.rating}
            onChange={change}
            placeholder="Rating"
            type="number"
            step="0.1"
            max="5"
            className="input"
          />
        </div>
        <select name="category" value={form.category} onChange={change} className="input">
          {categories.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <input name="image" value={form.image} onChange={change} placeholder="Image URL" className="input" />
        <div className="flex gap-2">
          <button className="btn-primary flex-1">{editingId ? 'Update' : 'Add'}</button>
          {editingId && (
            <button type="button" onClick={reset} className="btn-outline">
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="lg:col-span-2">
        <div className="space-y-3">
          {foods.map((f) => (
            <div key={f._id} className="card flex items-center gap-4 p-3">
              <img src={f.image} alt={f.name} className="h-14 w-14 rounded-lg object-cover" />
              <div className="flex-1">
                <p className="font-semibold">{f.name}</p>
                <p className="text-xs text-gray-500">
                  {f.category} · ${f.price.toFixed(2)}
                </p>
              </div>
              <button onClick={() => edit(f)} className="btn-outline px-3 py-1.5 text-sm">
                Edit
              </button>
              <button
                onClick={() => remove(f._id)}
                className="rounded-lg px-3 py-1.5 text-sm font-semibold text-red-600 hover:bg-red-50"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function OrdersManager() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(() => {
    setLoading(true);
    api
      .get('/orders/all')
      .then(({ data }) => setOrders(data))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const updateStatus = async (id, status) => {
    await api.put(`/orders/${id}/status`, { status });
    load();
  };

  if (loading) return <p className="text-gray-500">Loading orders…</p>;
  if (orders.length === 0) return <p className="text-gray-500">No orders yet.</p>;

  return (
    <div className="space-y-4">
      {orders.map((o) => (
        <div key={o._id} className="card p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="font-semibold">#{o._id.slice(-6).toUpperCase()}</p>
              <p className="text-xs text-gray-500">
                {o.user?.name} · {o.user?.email}
              </p>
              <p className="text-xs text-gray-400">
                {new Date(o.createdAt).toLocaleString()}
              </p>
            </div>
            <select
              value={o.status}
              onChange={(e) => updateStatus(o._id, e.target.value)}
              className="input max-w-[200px] capitalize"
            >
              {statuses.map((s) => (
                <option key={s} value={s}>
                  {s.replace(/-/g, ' ')}
                </option>
              ))}
            </select>
          </div>
          <ul className="mt-3 text-sm text-gray-600">
            {o.items.map((i) => (
              <li key={i.food + i.name}>
                {i.name} × {i.quantity}
              </li>
            ))}
          </ul>
          <div className="mt-2 flex justify-between border-t pt-2 text-sm">
            <span className="text-gray-500">{o.deliveryAddress}</span>
            <span className="font-extrabold text-brand-600">
              ${o.totalAmount.toFixed(2)}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
