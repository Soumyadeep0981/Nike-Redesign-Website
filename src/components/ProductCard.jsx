import React from 'react';
import PropTypes from 'prop-types';
import { useState } from 'react';
import { ShoppingCart, Star, Heart } from 'lucide-react';
import { useWishlist } from './WishlistContext';

// Helper function to map color names to Tailwind CSS background classes
const getColorClass = (colorName) => {
  switch (colorName.toLowerCase()) {
    case 'black': return 'bg-black';
    case 'white': return 'bg-white';
    case 'red': return 'bg-red-500';
    case 'blue': return 'bg-blue-500';
    case 'green': return 'bg-green-500';
    case 'gray': return 'bg-gray-500';
    case 'yellow': return 'bg-yellow-500';
    case 'orange': return 'bg-orange-500';
    case 'purple': return 'bg-purple-500';
    case 'indigo': return 'bg-indigo-500';
    case 'teal': return 'bg-teal-500';
    case 'pink': return 'bg-pink-500';
    case 'charcoal': return 'bg-gray-700';
    case 'mint': return 'bg-green-300';
    case 'team red': return 'bg-red-700';
    case 'gold': return 'bg-yellow-400';
    case 'dark gray': return 'bg-gray-800';
    case 'blue/white': return 'bg-gradient-to-r from-blue-500 to-white'; // Example for mixed
    case 'black/gray': return 'bg-gradient-to-r from-black to-gray-500'; // Example for mixed
    case 'lime': return 'bg-lime-500';
    case 'brown': return 'bg-amber-700';
    case 'cyan': return 'bg-cyan-500';
    case 'heather gray': return 'bg-gray-400';
    case 'navy': return 'bg-blue-800';
    case 'forest green': return 'bg-green-800';
    case 'khaki': return 'bg-yellow-700';
    default: return 'bg-gray-200'; // Default color if not found
  }
};

// Helper component to render dynamic star ratings
const StarRating = ({ rating }) => {
  // Guard against invalid rating values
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
      <span className="text-xs text-gray-500 ml-1">({rating})</span>
    </div>
  );
};

StarRating.propTypes = {
  rating: PropTypes.number.isRequired,
};


// eslint-disable-next-line no-unused-vars
const ProductCard = ({ product, onCardClick, onAddToCart, onRemoveFromWishlist }) => {
  const [selectedSize, setSelectedSize] = useState(null); // Keep selectedSize for internal use
  const shoeImagePreview = product.image_url;

  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  const discountedPrice = product.discount ? Number(product.price) * (1 - product.discount / 100) : Number(product.price);

  const handleAddToCartClick = (e) => {
    // Stop the click from bubbling up to the parent div, which opens the modal
    e.stopPropagation();
    if (selectedSize) {
      // If a size is selected on the card, add to cart directly
      onAddToCart?.(product, 1, selectedSize);
    } else {
      // Otherwise, open the modal to force a size selection
      onCardClick?.(product);
    }
  };

  const handleWishlistClick = (e) => {
    e.stopPropagation(); // Prevent opening product modal
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  return (
    <div
      // Using flex-col and flex-grow to ensure footer is pushed to the bottom

      className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 w-full overflow-hidden flex flex-col border border-gray-100 cursor-pointer group"
      onClick={() => onCardClick?.(product)} // Click anywhere on the card to open the modal
    >
      <div className="relative w-full aspect-[4/5] bg-gray-50 mb-2 rounded-lg overflow-hidden group">
        <img 
            src={shoeImagePreview} 
            alt={product.name} 
            className="object-contain w-full h-full p-4 transition-transform duration-500 ease-in-out group-hover:scale-110"
        />
        {/* Discount Badge */}
        {product.discount && (
          <div className="absolute top-0 left-0 bg-red-500 text-white text-sm font-bold px-3 py-1 rounded-br-lg">
            {product.discount}% OFF
          </div>
        )}
        {/* Wishlist Button */}
        <button
          onClick={handleWishlistClick}
          className={`absolute top-2 right-2 p-2 rounded-full shadow-md transition-colors duration-300 ${isInWishlist(product.id) ? 'bg-red-500 text-white' : 'bg-white text-gray-400 hover:text-red-500 hover:bg-gray-100'}`}
        >
          <Heart size={20} fill={isInWishlist(product.id) ? 'currentColor' : 'none'} />
        </button>
        {/* Add to Cart button on hover */}

        <button 
          onClick={handleAddToCartClick}
          className="absolute bottom-2 right-2 bg-black text-white p-2 rounded-full opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform md:translate-y-2 group-hover:translate-y-0"
        >
          <ShoppingCart size={20} />
        </button>
      </div>

      {/* flex-grow pushes the footer down */}
      <div className="p-3 flex flex-col flex-grow">
        <div className="flex-grow">
          <h4 className="font-bold text-gray-800 text-sm md:text-base leading-tight truncate">{product.name}</h4>
          <p className="text-gray-500 text-xs mt-1 mb-2">{product.description}</p>
          {/* Color Swatches */}
          {product.colorName && product.colorName.length > 0 && (
            <div className="flex items-center mt-2 mb-2 space-x-1">
              {product.colorName.map((color, index) => (
                <span
                  key={index}
                  className={`w-4 h-4 rounded-full border border-gray-300 ${getColorClass(color)}`}
                  title={color} // Tooltip for color name
                ></span>
              ))}
            </div>
          )}
          {/* Size Selector */}
          {product.sizes && product.sizes.length > 0 && (
            <div className="mt-2">
              <p className="text-xs font-semibold text-gray-600 mb-1">Select Size:</p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map(({ size, available }) => (
                  <button
                    key={size}
                    onClick={(e) => { e.stopPropagation(); if (available) setSelectedSize(size); }}
                    disabled={!available}
                    className={`px-2 py-1 border rounded text-xs transition-colors ${selectedSize === size ? 'bg-black text-white border-black' : 'bg-white text-gray-800 border-gray-300'} ${!available ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'hover:bg-gray-100'}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}
          {product.chestSizeCm && <p className="text-gray-600 text-xs">Chest: {product.chestSizeCm} cm</p>}
          {product.sleevesSizeCm && <p className="text-gray-600 text-xs">Sleeves: {product.sleevesSizeCm} cm</p>}
          {product.totalLengthCm && <p className="text-gray-600 text-xs">Length: {product.totalLengthCm} cm</p>}
        </div>
        {/* Footer with price and rating */}
        <div className="mt-4">
          <div className="flex items-baseline space-x-2">
            <p className="font-bold text-base md:text-lg text-gray-900">${discountedPrice.toFixed(2)}</p>
            {product.discount && <p className="text-sm text-gray-500 line-through">${product.price.toFixed(2)}</p>}
          </div>
          <div className="mt-1">
            <StarRating rating={product.rating} />
          </div>
        </div>
      </div>
    </div>
  );
};


ProductCard.propTypes = {
  product: PropTypes.object.isRequired,
  onCardClick: PropTypes.func, // Renamed from onSelect
  onAddToCart: PropTypes.func,
  onRemoveFromWishlist: PropTypes.func, // Added for Wishlist.jsx
};


export default ProductCard;