import { useState, useMemo, useEffect } from 'react';
import PropTypes from 'prop-types';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import Navbar from './Navbar';
import ProductCard from './ProductCard';
import ProductDetailModal from './ProductDetailModal';
import Notification from './Notification';
import { useCart } from './CartContext';
import { useWishlist } from './WishlistContext';
import { useLocation } from 'react-router-dom';
import { Filter } from 'lucide-react';
import ShopMensSideNavbar from './ShopMensSideNavbar';

const ITEMS_PER_PAGE = 9;

const ProductListingPage = ({ pageTitle, products }) => {
  // Derive constants from props to make the component reusable
  const allColors = useMemo(() => [...new Set(products.flatMap(p => p.colorName || []))], [products]);
  const allCategories = useMemo(() => [...new Set(products.map(p => p.category).filter(Boolean))], [products]);
  const maxPrice = useMemo(() => products.length > 0 ? Math.ceil(Math.max(...products.map(p => p.price))) : 1000, [products]);

  // --- STATE MANAGEMENT ---
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [notification, setNotification] = useState({ show: false, message: '' });
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { addToCart } = useCart();
  const { isInWishlist } = useWishlist();
  const location = useLocation();
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);

  const [filters, setFilters] = useState({
    colors: [],
    categories: [],
    price: maxPrice,
    discount: false,
  });

  // Effect to reset price filter when the product set changes
  useEffect(() => {
    if (filters.price !== maxPrice) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setFilters(prev => ({ ...prev, price: maxPrice }));
    }
  }, [filters.price, maxPrice]);

  // --- FILTERING & PAGINATION LOGIC ---
  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const discountedPrice = product.discount ? product.price * (1 - product.discount / 100) : product.price;
      const searchMatch = searchQuery.length > 2 ? product.name.toLowerCase().includes(searchQuery.toLowerCase()) || product.description.toLowerCase().includes(searchQuery.toLowerCase()) : true;
      const priceMatch = discountedPrice <= filters.price;
      const colorMatch = filters.colors.length === 0 || (product.colorName && product.colorName.some(color => filters.colors.includes(color)));
      const categoryMatch = filters.categories.length === 0 || filters.categories.includes(product.category);
      const discountMatch = !filters.discount || product.discount > 0;
      return searchMatch && priceMatch && colorMatch && categoryMatch && discountMatch;
    });
  }, [products, filters, searchQuery]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setVisibleCount(ITEMS_PER_PAGE);
  }, [filters, searchQuery]);

  const productsToShow = useMemo(() => {
    return filteredProducts.slice(0, visibleCount);
  }, [filteredProducts, visibleCount]);

  // --- HANDLER FUNCTIONS ---
  const handleLoadMore = () => {
    setVisibleCount(prevCount => prevCount + ITEMS_PER_PAGE);
  };

  const showNotification = (message) => {
    setNotification({ show: true, message });
    setTimeout(() => setNotification({ show: false, message: '' }), 3000);
  };

  const handleAddToCart = (product, quantity, size) => {
    addToCart(product, quantity, size, location.pathname);
    showNotification(`${product.name} added to cart!`);
  };

  const handleFilterChange = (filterType, value) => {
    setFilters(prevFilters => {
      if (filterType === 'priceRange') {
        return { ...prevFilters, price: value };
      }
      if (filterType === 'discount') {
        return { ...prevFilters, discount: prevFilters.discount === value ? null : value };
      }
      const currentValues = prevFilters[filterType === 'colour' ? 'colors' : 'categories'] || [];
      const newValues = currentValues.includes(value)
        ? currentValues.filter(v => v !== value)
        : [...currentValues, value];
      return { ...prevFilters, [filterType === 'colour' ? 'colors' : 'categories']: newValues };
    });
  };

  // --- RENDER ---
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }} className="bg-gray-50 min-h-screen font-sans">
      <div className="fixed top-0 left-0 w-full z-20 bg-gray-800/80 backdrop-blur-md shadow-lg">
        <div className="w-full mx-auto bg-gray-800 px-4 sm:px-6 lg:px-8">
          <Navbar searchQuery={searchQuery} setSearchQuery={setSearchQuery} isSearchOpen={isSearchOpen} setIsSearchOpen={setIsSearchOpen} />
        </div>
      </div>
      <Notification message={notification.message} show={notification.show} />

      <div className="max-w-screen-2xl mx-auto flex pt-20">
        <div className={`
          fixed top-16 left-0 
          h-[calc(100%-4rem)] w-full 
          bg-white z-40 
          transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} 
          transition-transform duration-300 ease-in-out 
          lg:sticky lg:translate-x-0 lg:h-[calc(100vh-4rem)] lg:w-72 lg:flex-shrink-0 lg:bg-transparent 
          scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100 text-base lg:block`}>
          <ShopMensSideNavbar filters={{ ...filters, colour: filters.colors, category: filters.categories }} onFilterChange={handleFilterChange} onClearFilters={() => setFilters({ colors: [], categories: [], price: maxPrice, discount: false })} availableColors={allColors}
            />
        </div>
        <main className="flex-1 p-4 sm:p-6 md:p-8">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">{pageTitle} ({filteredProducts.length})</h1>
            <button onClick={() => setIsSidebarOpen(true)} className="lg:hidden p-2 rounded-md hover:bg-gray-200">
              <Filter size={24} />
            </button>
          </div>

          {filteredProducts.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {productsToShow.map((product) => (
                  <ProductCard key={product.id} product={product} onCardClick={() => setSelectedProduct(product)} onAddToCart={handleAddToCart} isInWishlist={isInWishlist(product.id)} />
                ))}
              </div>
              {visibleCount < filteredProducts.length && (
                <div className="text-center mt-10">
                  <button onClick={handleLoadMore} className="bg-gray-800 text-white font-semibold px-6 py-3 rounded-lg hover:bg-gray-900 transition-colors duration-300">
                    Load More
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-20">
              <h2 className="text-xl font-semibold text-gray-700">No products found</h2>
              <p className="text-gray-500 mt-2">Try adjusting your filters or search query.</p>
            </div>
          )}
        </main>
      </div>

      {isSidebarOpen && <div onClick={() => setIsSidebarOpen(false)} className="fixed inset-0 bg-black/50 z-20 lg:hidden" />}

      <ProductDetailModal product={selectedProduct} onClose={() => setSelectedProduct(null)} onAddToCart={handleAddToCart} />
    </motion.div>
  );
};

ProductListingPage.propTypes = {
  pageTitle: PropTypes.string.isRequired,
  products: PropTypes.array.isRequired,
};

export default ProductListingPage;