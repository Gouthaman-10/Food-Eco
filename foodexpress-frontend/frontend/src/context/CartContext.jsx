import React, { createContext, useContext, useState } from 'react';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const deliveryFee = 2.99;

  const addToCart = (item, customInstructions = null) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(i => i.id === item.id && i.customInstructions === customInstructions);
      if (existingItem) {
        return prevCart.map(i => 
          i.id === item.id && i.customInstructions === customInstructions 
            ? { ...i, quantity: i.quantity + 1 } 
            : i
        );
      }
      return [...prevCart, { ...item, quantity: 1, customInstructions, isCustom: !!customInstructions }];
    });
  };

  const updateQuantity = (itemId, change, customInstructions) => {
    setCart(prevCart => {
      const item = prevCart.find(i => i.id === itemId && i.customInstructions === customInstructions);
      if (item.quantity + change <= 0) {
        return prevCart.filter(i => !(i.id === itemId && i.customInstructions === customInstructions));
      }
      return prevCart.map(i => 
        i.id === itemId && i.customInstructions === customInstructions 
          ? { ...i, quantity: i.quantity + change } 
          : i
      );
    });
  };

  const removeFromCart = (itemId, customInstructions) => {
    setCart(prevCart => prevCart.filter(i => !(i.id === itemId && i.customInstructions === customInstructions)));
  };

  const clearCart = () => setCart([]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const total = subtotal + deliveryFee;

  return (
    <CartContext.Provider value={{ 
      cart, cartCount, subtotal, total, deliveryFee, 
      addToCart, updateQuantity, removeFromCart, clearCart 
    }}>
      {children}
    </CartContext.Provider>
  );
};