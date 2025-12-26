import React, { useState, useEffect } from 'react';
import { useWishlist } from './WishlistContext';
import { Heart } from 'lucide-react';

const ProductDetailModal = ({ product, onClose, onAddToCart }) => {
  const [selectedSize, setSelectedSize] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [showSizeWarning, setShowSizeWarning] = useState(false);
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  if (!product) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4" onClick={onClose}>
      <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl relative max-h-[90vh] flex flex-col md:flex-row overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <button
          onClick={onClose}
          className="absolute top-2 right-3 text-gray-600 hover:text-gray-900 text-3xl font-bold z-10"
          aria-label="Close modal"
        >
          &times;
        </button>
        {/* Wishlist Button in Modal */}
        <button
          onClick={(e) => { e.stopPropagation(); isInWishlist(product.id) ? removeFromWishlist(product.id) : addToWishlist(product); }}
          className={`absolute top-2 right-12 p-2 rounded-full shadow-md transition-colors duration-300 z-10 ${isInWishlist(product.id) ? 'bg-red-500 text-white' : 'bg-white text-gray-400 hover:text-red-500 hover:bg-gray-100'}`}
        >
          <Heart size={20} fill={isInWishlist(product.id) ? 'currentColor' : 'none'} />
        </button>

        <div className="w-full md:w-1/2 md:sticky top-0 h-64 md:h-auto">
          <img src={product.image_url} alt={product.name} className="w-full h-full object-contain rounded-t-lg md:rounded-l-lg md:rounded-t-none" />
        </div>

        <div className="w-full md:w-1/2 p-6 flex flex-col">
          <h2 className="text-2xl lg:text-3xl font-bold mb-2">{product.name}</h2>
          <p className="text-gray-600 mb-4 text-sm">{product.description}</p>
          <p className="text-2xl font-semibold mb-5">${product.price}</p>

          <div className="mb-6">
            <h3 className="text-md font-semibold mb-3">Select Size</h3>
            <div className="flex flex-wrap gap-2">
              {product.sizes && product.sizes.map(({ size, available }) => (
                <button
                  key={size}
                  onClick={() => available && setSelectedSize(size)}
                  disabled={!available}
                  className={`
                    border rounded-md px-4 py-2 text-sm font-medium
                    ${!available
                      ? 'bg-gray-200 text-gray-400 cursor-not-allowed line-through'
                      : selectedSize === size
                        ? 'bg-black text-white border-black'
                        : 'bg-white text-black border-gray-300 hover:border-black'
                    }
                  `}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-md font-semibold mb-3">Quantity</h3>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setQuantity(q => Math.max(1, q - 1))}
                className="border rounded-full w-8 h-8 flex items-center justify-center text-lg hover:bg-gray-100 transition-colors"
                aria-label="Decrement quantity"
              >
                -
              </button>
              <span className="text-lg font-semibold">{quantity}</span>
              <button
                onClick={() => setQuantity(q => q + 1)}
                className="border rounded-full w-8 h-8 flex items-center justify-center text-lg hover:bg-gray-100 transition-colors"
                aria-label="Increment quantity"
              >
                +
              </button>
            </div>
          </div>

          <button
            onClick={() => {
              onAddToCart(product, quantity, selectedSize);
            }}
            className="w-full bg-black text-white py-3 rounded-full hover:bg-gray-800 transition-colors duration-300 disabled:bg-gray-400"
            disabled={product.sizes && product.sizes.length > 0 && !selectedSize}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailModal;