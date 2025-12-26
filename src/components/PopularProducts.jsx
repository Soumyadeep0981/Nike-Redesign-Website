
import React from 'react';
import PropTypes from 'prop-types';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ProductCard from './ProductCard';

const PopularProducts = ({ products, onSelect, onCardClick, onAddToCart, isInWishlist }) => {
  const scrollContainerRef = React.useRef(null);

  const scroll = (direction) => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === 'left' ? -300 : 300;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  // Combined handler for when a product card is clicked
  const handleProductCardClick = (product) => {
    onSelect(product); // Update the main hero image
    onCardClick(product); // Open the product detail modal
  };

  return (
    <section className="relative p-4 -mt-72 md:px-12 lg:px-20 max-w-7xl mx-auto py-16">
      <h2 className="text-4xl font-extrabold text-gray-900 mb-10 border-l-4 border-blue-500 pl-3">Popular</h2>
      
      {/* Slider Buttons - Hidden on mobile */}
      <button onClick={() => scroll('left')} className="absolute left-0 md:left-5 top-1/2 z-20 -translate-y-1/2 bg-white/80 backdrop-blur-sm p-2 rounded-full shadow-md hover:bg-white transition-all hidden md:block">
        <ChevronLeft size={24} className="text-gray-800" />
      </button>
      <button onClick={() => scroll('right')} className="absolute right-0 md:right-5 top-1/2 z-20 -translate-y-1/2 bg-white/80 backdrop-blur-sm p-2 rounded-full shadow-md hover:bg-white transition-all hidden md:block">
        <ChevronRight size={24} className="text-gray-800" />
      </button>

      {/* Scrollable Product Container */}
      <div 
        ref={scrollContainerRef}
        className="flex overflow-x-auto gap-6 pb-4 -mb-4 scroll-smooth scrollbar-hide" // `scrollbar-hide` requires a plugin or custom CSS
      >
        {products.map((product) => (
          // Responsive card width for better viewing on all devices
          <div key={product.id} className="w-3/4 sm:w-1/2 md:w-1/3 lg:w-1/4 xl:w-1/5 flex-shrink-0">
            <ProductCard
              product={product}
              onCardClick={handleProductCardClick} // This will now trigger both hero image change and modal
              onAddToCart={onAddToCart} // Cart button adds to cart
              isInWishlist={isInWishlist(product.id)}
            />
          </div>
        ))}
      </div>
    </section>
  );
};

PopularProducts.propTypes = {
  products: PropTypes.array.isRequired,
  onSelect: PropTypes.func,
  onCardClick: PropTypes.func,
  onAddToCart: PropTypes.func,
  isInWishlist: PropTypes.func,
};

export default PopularProducts;