import { createContext, useContext, useState } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]); // [{ product, qty }]

  function addItem(product) {
    setItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) => i.product.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...prev, { product, qty: 1 }];
    });
  }

  function removeItem(productId) {
    setItems((prev) => prev.filter((i) => i.product.id !== productId));
  }

  const totalAmount = items.reduce((sum, i) => sum + Number(i.product.price) * i.qty, 0);

  // ADD THIS: Calculate the total quantity of items in the cart
  const cartCount = items.reduce((count, i) => count + i.qty, 0);

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, totalAmount, cartCount }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}