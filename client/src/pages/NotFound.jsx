import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <div className="text-7xl">🍽️</div>
      <h1 className="mt-4 text-4xl font-extrabold">404</h1>
      <p className="mt-2 text-gray-500">This page is off the menu.</p>
      <Link to="/" className="btn-primary mt-6">
        Back Home
      </Link>
    </div>
  );
}
