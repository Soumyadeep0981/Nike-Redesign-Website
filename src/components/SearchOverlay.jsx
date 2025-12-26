import React, { useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, X, History } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useDebounce } from './hooks.jsx';

// Import all product lists from their respective files
import { popularProducts as heroPopularProducts } from './Hero';
import { newReleaseProducts } from './NewReleases';
import { jacketProducts } from './NikeJacket';
import { bottleProducts } from './NikeBottles';
import { shoeGloveProducts } from './NikeShoesGloves';
import { lowerpantProducts } from './MensLowerpant';
import { tshirtProducts } from './MensTshirts';
import { jordanTshirtProducts } from './JordanTshirts';
import { jordanBottleProducts } from './JordanBottle';
import { jordanLowerPants } from './JordanLowerpant';
import { jordanShoesProducts } from './JordanShoesCollection';
import { jordanProducts as jordanJacketsProducts } from './JordanCollection';

// Combine all products into a single array for comprehensive search
const allAppProducts = [
  ...heroPopularProducts, ...newReleaseProducts, ...jacketProducts,
  ...bottleProducts, ...shoeGloveProducts, ...lowerpantProducts,
  ...tshirtProducts, ...jordanTshirtProducts, ...jordanBottleProducts,
  ...jordanLowerPants, ...jordanShoesProducts, ...jordanJacketsProducts,
];

// Helper function to highlight search matches
const getHighlightedText = (text, highlight) => {
  if (!highlight.trim()) {
    return <span>{text}</span>;
  }
  const regex = new RegExp(`(${highlight})`, 'gi');
  const parts = text.split(regex);
  return (
    <span>
      {parts.map((part, i) =>
        regex.test(part) ? <strong key={i} className="text-blue-400 font-bold">{part}</strong> : <span key={i}>{part}</span>
      )}
    </span>
  );
};

const SearchOverlay = ({ isSearchOpen, setIsSearchOpen, searchQuery, setSearchQuery, addSearchToHistory, recentSearches, setRecentSearches, onProductSelect }) => {
  const debouncedSearchQuery = useDebounce(searchQuery, 300);
  const searchInputRef = useRef(null);
  const navigate = useNavigate();

  // Filter products based on debounced search query
  const filteredProducts = debouncedSearchQuery
    ? allAppProducts.filter(product =>
        product.name.toLowerCase().includes(debouncedSearchQuery.toLowerCase())
      )
    : [];

  // Focus on the search input when the overlay opens
  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isSearchOpen]);

  const handleSearchItemClick = (product) => {
    setSearchQuery(product.name); // Set the search query to the product name
    addSearchToHistory(product.name); // Add to recent searches
    setIsSearchOpen(false); // Close overlay after selection

    // Check if the product is from the Hero's popular products to update the Hero section
    const isHeroProduct = heroPopularProducts.some(p => p.id === product.id);

    if (isHeroProduct && onProductSelect) {
      onProductSelect(product); // This will update the Hero section
    } else {
      // For other products, navigate to a generic product detail page
      // The ProductDetailModal would need to fetch product details based on this ID
      navigate(`/product-detail/${product.id}`);
    }
  };

  const handleRecentSearchClick = (query) => {
    setSearchQuery(query);
    addSearchToHistory(query); // Re-add to history to bring it to top
  };

  const handleClearRecentSearch = (itemToClear) => {
    const newRecentSearches = recentSearches.filter(item => item !== itemToClear);
    setRecentSearches(newRecentSearches);
    localStorage.setItem('recentSearches', JSON.stringify(newRecentSearches));
  };

  const handleClearAllRecentSearches = () => {
    setRecentSearches([]);
    localStorage.removeItem('recentSearches');
  };

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 bg-black/90 z-[9999] flex flex-col p-4 md:p-8"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="relative flex-grow mr-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                ref={searchInputRef}
                type="text"
                placeholder="Search for products..."
                className="w-full bg-gray-800 text-white rounded-full py-3 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && searchQuery.trim()) {
                    addSearchToHistory(searchQuery);
                  }
                }}
              />
            </div>
            <button onClick={() => setIsSearchOpen(false)} className="text-gray-400 hover:text-white">
              <X size={24} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto custom-scrollbar min-h-56">
            {searchQuery.length > 0 && filteredProducts.length > 0 ? (
              <div className="bg-gray-800 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-white mb-3">Search Results</h3>
                {filteredProducts.map(product => (
                  <Link
                    key={product.id}
                    className="flex items-center py-2 px-3 hover:bg-gray-700 rounded-md transition-colors"
                    onClick={() => handleSearchItemClick(product)}
                  >
                    <img src={product.image_url} alt={product.name} className="w-10 h-10 object-contain mr-3 rounded" />
                    <span className="text-white">{getHighlightedText(product.name, debouncedSearchQuery)}</span>
                  </Link>
                ))}
              </div>
            ) : searchQuery.length > 0 && filteredProducts.length === 0 ? (
              <p className="text-gray-400 text-center mt-8">No products found for "{searchQuery}"</p>
            ) : (
              <div className="bg-gray-800 rounded-lg p-4">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="text-lg font-semibold text-white flex items-center">
                    <History size={20} className="mr-2" /> Recent Searches
                  </h3>
                  {recentSearches.length > 0 && (
                    <button onClick={handleClearAllRecentSearches} className="text-xs text-gray-400 hover:text-white transition-colors">
                      Clear All
                    </button>
                  )}
                </div>
                {recentSearches.length === 0 ? (
                  <p className="text-gray-400">No recent searches.</p>
                ) : (
                  <ul className="space-y-2">
                    {recentSearches.map((query, index) => (
                      <li key={index} className="flex items-center justify-between text-gray-300 hover:text-white transition-colors">
                        <button onClick={() => handleRecentSearchClick(query)} className="flex-grow text-left py-1">
                          {query}
                        </button>
                        <button onClick={() => handleClearRecentSearch(query)} className="text-gray-500 hover:text-red-400 p-1 rounded-full">
                          <X size={16} />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

SearchOverlay.propTypes = {
  isSearchOpen: PropTypes.bool.isRequired,
  setIsSearchOpen: PropTypes.func.isRequired,
  searchQuery: PropTypes.string,
  setSearchQuery: PropTypes.func.isRequired,
  addSearchToHistory: PropTypes.func.isRequired,
  recentSearches: PropTypes.array.isRequired,
  setRecentSearches: PropTypes.func.isRequired,
};

export default SearchOverlay;