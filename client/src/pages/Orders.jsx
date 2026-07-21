import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import api from '../api/client.js';

const statusStyle = {
  pending: 'bg-amber-100 text-amber-700',
  preparing: 'bg-blue-100 text-blue-700',
  'out-for-delivery': 'bg-purple-100 text-purple-700',
  delivered: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-700',
};

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const location = useLocation();
  const justOrdered = location.state?.justOrdered;

  useEffect(() => {
    api
      .get('/orders/mine')
      .then(({ data }) => setOrders(data))
      .catch(() => setOrders([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="text-3xl font-extrabold">My Orders</h1>

      {justOrdered && (
        <div className="mt-4 rounded-xl bg-green-50 px-4 py-3 text-green-700">
          🎉 Order placed successfully! Your food is on the way.
        </div>
      )}

      {loading ? (
        <p className="mt-6 text-gray-500">Loading orders…</p>
      ) : orders.length === 0 ? (
        <div className="mt-10 text-center">
          <div className="text-5xl">📦</div>
          <p className="mt-3 text-gray-500">You have no orders yet.</p>
          <Link to="/menu" className="btn-primary mt-4">
            Order Something
          </Link>
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          {orders.map((order) => (
            <div key={order._id} className="card p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-sm text-gray-500">
                    Order #{order._id.slice(-6).toUpperCase()}
                  </p>
                  <p className="text-xs text-gray-400">
                    {new Date(order.createdAt).toLocaleString()}
                  </p>
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                    statusStyle[order.status] || 'bg-gray-100 text-gray-600'
                  }`}
                >
                  {order.status.replace(/-/g, ' ')}
                </span>
              </div>
              <ul className="mt-3 divide-y text-sm">
                {order.items.map((i) => (
                  <li key={i.food + i.name} className="flex justify-between py-1.5">
                    <span className="text-gray-600">
                      {i.name} × {i.quantity}
                    </span>
                    <span>${(i.price * i.quantity).toFixed(2)}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-3 flex items-center justify-between border-t pt-3">
                <span className="text-sm text-gray-500">{order.deliveryAddress}</span>
                <span className="font-extrabold text-brand-600">
                  ${order.totalAmount.toFixed(2)}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
