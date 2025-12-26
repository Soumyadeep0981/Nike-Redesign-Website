import React, { createContext, useState, useContext } from 'react';
import PropTypes from 'prop-types';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [lastShoppingPath, setLastShoppingPath] = useState('/new-releases'); // Default path

  const addToCart = (product, quantity, size, path) => {
    // For products that have sizes, a size must be selected.
    if (product.sizes && product.sizes.length > 0 && !size) {
      // Return false to indicate failure, so the UI can show a notification.
      return false;
    }

    // If a path is provided, update the last shopping location
    if (path) {
      setLastShoppingPath(path);
    }

    setCartItems(prevItems => {
      // Create a unique ID for the cart item based on product ID and size
      const cartItemId = `${product.id}-${size}`;
      const existingItem = prevItems.find(item => item.cartItemId === cartItemId);

      if (existingItem) {
        // If item with the same size already exists, update its quantity
        return prevItems.map(item =>
          item.cartItemId === cartItemId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        // If not, add the new item to the cart
        return [...prevItems, { ...product, quantity, size, cartItemId }];
      }
    });
    return true; // Indicate success
  };

  const removeFromCart = (cartItemId) => {
    setCartItems(prevItems => prevItems.filter(item => item.cartItemId !== cartItemId));
  };

  const updateItemQuantity = (cartItemId, newQuantity) => {
    if (newQuantity < 1) {
      // If quantity drops below 1, remove the item
      removeFromCart(cartItemId);
    } else {
      setCartItems(prevItems =>
        prevItems.map(item =>
          item.cartItemId === cartItemId ? { ...item, quantity: newQuantity } : item
        )
      );
    }
  };

  const value = { cartItems, addToCart, removeFromCart, updateItemQuantity, lastShoppingPath };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

CartProvider.propTypes = {
    children: PropTypes.node.isRequired,
};