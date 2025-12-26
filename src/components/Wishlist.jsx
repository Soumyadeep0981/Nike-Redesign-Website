import React from 'react';
import { Link } from 'react-router-dom';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import { HeartCrack, Heart } from 'lucide-react';
import Navbar from './Navbar';
import ProductCard from './ProductCard';
import { useWishlist } from './WishlistContext';
import { useCart } from './CartContext';
import Notification from './Notification';

const Wishlist = (props) => {
  const { wishlistItems, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const [notification, setNotification] = React.useState({ show: false, message: '' });

  const showNotification = (message) => {
    setNotification({ show: true, message });
    setTimeout(() => {
      setNotification({ show: false, message: '' });
    }, 3000);
  };

  const handleMoveToCart = (product) => {
    // Assuming default quantity of 1 and no size selected initially for wishlist items moved to cart
    // You might want to open a modal for size selection here if sizes are mandatory.
    const success = addToCart(product, 1, product.sizes && product.sizes.length > 0 ? product.sizes[0].size : null);
    if (success) {
      removeFromWishlist(product.id);
      showNotification(`${product.name} moved to cart!`);
    } else {
      showNotification('Please select a size for this item.', 'warning');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-gray-100 font-sans"
    >
      <Notification message={notification.message} show={notification.show} />
      <div className="fixed top-0 left-0 w-full z-20 bg-gray-800/80 backdrop-blur-md shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Navbar {...props} />
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pt-28">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-10 border-l-4 border-pink-500 pl-4">Your Wishlist</h1>

        {wishlistItems.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-lg shadow-md">
            <HeartCrack size={64} className="mx-auto text-gray-400 mb-4" />
            <p className="text-2xl text-gray-600 mb-4">Your wishlist is empty.</p>
            <Link to="/" className="text-lg text-blue-600 hover:underline font-semibold">
              Start Browsing
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {wishlistItems.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onCardClick={() => { /* Optionally open product detail modal */ }}
                onAddToCart={() => handleMoveToCart(product)} // Re-use onAddToCart for moving to cart
                onRemoveFromWishlist={() => removeFromWishlist(product.id)} // New prop for removing from wishlist
                isInWishlist={true} // Indicate it's in wishlist for styling
              />
            ))}
          </div>
        )}
      </main>
    </motion.div>
  );
};

export default Wishlist;