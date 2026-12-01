import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem('coursemaster_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('coursemaster_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  function addToCart(course) {
    setCartItems((prev) => {
      if (prev.some((item) => item._id === course._id)) {
        return prev;
      }
      return [...prev, course];
    });
  }

  function removeFromCart(courseId) {
    setCartItems((prev) => prev.filter((item) => item._id !== courseId));
  }

  function clearCart() {
    setCartItems([]);
  }

  function isInCart(courseId) {
    return cartItems.some((item) => item._id === courseId);
  }

  const cartCount = cartItems.length;
  const cartTotal = cartItems.reduce((sum, item) => sum + Number(item.price || 0), 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        clearCart,
        isInCart,
        cartCount,
        cartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}

