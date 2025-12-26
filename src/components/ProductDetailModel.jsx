import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingCart, Star } from 'lucide-react';

const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const modalVariants = {
  hidden: { y: "-50vh", opacity: 0 },
  visible: {
    y: "0",
    opacity: 1,
    transition: { delay: 0.2, type: 'spring', stiffness: 120 },
  },
  exit: {
    y: "50vh",
    opacity: 0,
    transition: { duration: 0.3, ease: 'easeInOut' }
  }
};

const StarRating = ({ rating }) => {
  if (typeof rating !== 'number' || isNaN(rating)) return null;
  const totalStars = 5;
  const fullStars = Math.floor(rating);
  const halfStars = Math.round(rating - fullStars);
  const emptyStars = totalStars - fullStars - halfStars;
  return (
    <div className="flex items-center">
      {[...Array(fullStars)].map((_, i) => <Star key={`full-${i}`} size={16} className="text-yellow-400 fill-yellow-400" />)}
      {[...Array(halfStars)].map((_, i) => <Star key={`half-${i}`} size={16} className="text-yellow-400" />)}
      {[...Array(emptyStars)].map((_, i) => <Star key={`empty-${i}`} size={16} className="text-gray-300" />)}
      <span className="text-xs text-gray-500 ml-2">({rating.toFixed(1)})</span>
    </div>
  );
};

const ProductDetailModel = ({ product, isOpen, onClose, onAddToCart }) => {
  const [selectedSize, setSelectedSize] = useState(null);
  const [showSizeWarning, setShowSizeWarning] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSelectedSize(null); // Reset size when modal opens
      setShowSizeWarning(false); // Reset warning
    }
  }, [isOpen]);

  if (!product) return null;

  const handleAddToCartClick = () => {
    if (selectedSize) {
      onAddToCart(product, 1, selectedSize);
      onClose(); // Close modal after adding to cart
    } else {
      setShowSizeWarning(true);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-black/50 z-50 flex justify-center items-center p-4"
          variants={backdropVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
          onClick={onClose}
        >
          <motion.div
            className="bg-white rounded-lg shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto flex flex-col md:flex-row"
            variants={modalVariants}
            exit="exit"
            onClick={(e) => e.stopPropagation()} // Prevent closing modal when clicking inside
          >
            <div className="w-full md:w-1/2 h-80 md:h-auto bg-gray-100 flex items-center justify-center p-4">
              <img src={product.image_url || product.image} alt={product.name} className="w-full h-full object-contain" />
            </div>
            <div className="w-full md:w-1/2 p-6 flex flex-col">
              <div className="flex justify-between items-start">
                <h2 className="text-2xl lg:text-3xl font-bold text-gray-900">{product.name}</h2>
                <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                  <X size={24} />
                </button>
              </div>
              <p className="text-sm text-gray-500 mt-1">{product.category}</p>
              <div className="my-4">
                <StarRating rating={product.rating} />
              </div>
              <div className="flex items-baseline space-x-2 mb-4">
                <p className="text-3xl font-extrabold text-pink-600">${(product.price * (1 - (product.discount || 0) / 100)).toFixed(2)}</p>
                {product.discount > 0 && <p className="text-lg text-gray-400 line-through">${product.price.toFixed(2)}</p>}
              </div>
              <p className="text-gray-600 mb-6 flex-grow text-sm">
                A placeholder description for the {product.name}. This shoe combines style and comfort for the modern athlete. Perfect for both performance and lifestyle.
              </p>
              <div className="mt-auto">
                <div className="mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <p className="text-sm font-semibold text-gray-700">Select Size:</p>
                    {showSizeWarning && <p className="text-xs text-red-500">Please select a size</p>}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes?.map(({ size, available }) => (
                      <button
                        key={size}
                        onClick={() => { if (available) { setSelectedSize(size); setShowSizeWarning(false); } }}
                        disabled={!available}
                        className={`px-4 py-2 border rounded-md text-sm font-medium transition-colors ${selectedSize === size ? 'bg-black text-white border-black' : 'bg-white text-gray-800 border-gray-300'} ${!available ? 'bg-gray-100 text-gray-400 cursor-not-allowed line-through' : 'hover:bg-gray-100'}`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
                <button 
                  onClick={handleAddToCartClick}
                  className="w-full bg-pink-600 text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-pink-500 transition-colors disabled:bg-gray-400"
                >
                  <ShoppingCart size={20} />
                  Add to Cart
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProductDetailModel;