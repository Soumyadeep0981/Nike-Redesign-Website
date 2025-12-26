import React, { createContext, useState, useContext, useEffect } from 'react';
import PropTypes from 'prop-types';

const WishlistContext = createContext();

export const useWishlist = () => useContext(WishlistContext);

export const WishlistProvider = ({ children }) => {
  const [wishlistItems, setWishlistItems] = useState(() => {
    // Initialize wishlist from localStorage
    try {
      const storedWishlist = localStorage.getItem('wishlistItems');
      return storedWishlist ? JSON.parse(storedWishlist) : [];
    } catch (error) {
      console.error("Failed to parse wishlist from localStorage", error);
      return [];
    }
  });

  // Save wishlist to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem('wishlistItems', JSON.stringify(wishlistItems));
    } catch (error) {
      console.error("Failed to save wishlist to localStorage", error);
    }
  }, [wishlistItems]);

  const addToWishlist = (product) => {
    setWishlistItems(prevItems => {
      // Check if the product is already in the wishlist
      const exists = prevItems.some(item => item.id === product.id);
      if (exists) {
        return prevItems; // Don't add if already exists
      }
      return [...prevItems, { ...product }];
    });
    return true; // Indicate success
  };

  const removeFromWishlist = (productId) => {
    setWishlistItems(prevItems => prevItems.filter(item => item.id !== productId));
  };

  const isInWishlist = (productId) => {
    return wishlistItems.some(item => item.id === productId);
  };

  const value = { wishlistItems, addToWishlist, removeFromWishlist, isInWishlist };

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
};

WishlistProvider.propTypes = {
  children: PropTypes.node.isRequired,
};