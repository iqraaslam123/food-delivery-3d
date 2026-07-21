export default function Footer() {
  return (
    <footer className="mt-16 border-t border-black/5 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-sm text-gray-500 sm:flex-row">
        <p>© {new Date().getFullYear()} Foodie3D — MERN + React Three Fiber demo.</p>
        <p>Fast delivery. Fresh food. Fun in 3D. 🍕</p>
      </div>
    </footer>
  );
}
