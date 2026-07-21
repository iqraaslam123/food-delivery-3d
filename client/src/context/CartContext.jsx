import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const CartContext = createContext(null);

function loadInitial() {
  try {
    return JSON.parse(localStorage.getItem('cart')) || [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadInitial);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(items));
  }, [items]);

  const addItem = (food) => {
    setItems((prev) => {
      const existing = prev.find((i) => i._id === food._id);
      if (existing) {
        return prev.map((i) =>
          i._id === food._id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...food, quantity: 1 }];
    });
  };

  const setQuantity = (id, quantity) => {
    setItems((prev) =>
      prev
        .map((i) => (i._id === id ? { ...i, quantity: Math.max(0, quantity) } : i))
        .filter((i) => i.quantity > 0)
    );
  };

  const removeItem = (id) => setItems((prev) => prev.filter((i) => i._id !== id));
  const clearCart = () => setItems([]);

  const totals = useMemo(() => {
    const count = items.reduce((sum, i) => sum + i.quantity, 0);
    const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
    return { count, subtotal: Math.round(subtotal * 100) / 100 };
  }, [items]);

  return (
    <CartContext.Provider
      value={{ items, addItem, setQuantity, removeItem, clearCart, ...totals }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
