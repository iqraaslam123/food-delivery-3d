import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useCart } from '../context/CartContext.jsx';

export default function Navbar() {
  const { user, logout, isAdmin } = useAuth();
  const { count } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const linkClass = ({ isActive }) =>
    `px-3 py-2 rounded-lg text-sm font-medium transition ${
      isActive ? 'text-brand-600 bg-brand-50' : 'text-gray-600 hover:text-brand-600'
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2 text-xl font-extrabold text-brand-600">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-500 text-white">
            🍔
          </span>
          Foodie3D
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          <NavLink to="/" className={linkClass} end>
            Home
          </NavLink>
          <NavLink to="/menu" className={linkClass}>
            Menu
          </NavLink>
          {user && (
            <NavLink to="/orders" className={linkClass}>
              My Orders
            </NavLink>
          )}
          {isAdmin && (
            <NavLink to="/admin" className={linkClass}>
              Admin
            </NavLink>
          )}
        </div>

        <div className="flex items-center gap-2">
          <Link to="/cart" className="relative rounded-xl p-2 hover:bg-brand-50">
            <span className="text-xl">🛒</span>
            {count > 0 && (
              <span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-brand-500 text-xs font-bold text-white">
                {count}
              </span>
            )}
          </Link>
          {user ? (
            <div className="flex items-center gap-2">
              <span className="hidden text-sm text-gray-600 sm:inline">
                Hi, {user.name.split(' ')[0]}
              </span>
              <button onClick={handleLogout} className="btn-outline px-3 py-1.5 text-sm">
                Logout
              </button>
            </div>
          ) : (
            <Link to="/login" className="btn-primary px-4 py-1.5 text-sm">
              Login
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
}
