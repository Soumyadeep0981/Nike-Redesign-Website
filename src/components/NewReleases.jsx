import  { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import Navbar from './Navbar';
import NewReleaseVideo from './NewReleaseVideo';
import ProductCard from './ProductCard';
import SideNavbar from './SideNavbar';
import ProductSkeletonCard from './ProductSkeletonCard';
import Notification from './Notification';
import nikeRedImg from '../assets/nike-red.png';
import ProductDetailModal from './ProductDetailModal';
import nikeBlueImg from '../assets/nike-blue.png';
import nikeBlackImg from '../assets/nike-black.png';
import nikeGreenImg from '../assets/nike-green.png';
import nikeSeaImg from '../assets/nike-seablue.png';
import nikeGreyImg from '../assets/nike-grey.png';
import nikePurpleImg from '../assets/nike-purple.png';
import nikeRedWhiteImg from '../assets/nike-RedWhite.png';
import nikeWhiteBlackImg from '../assets/nike-Whiteblack.png';
import nikeBlackredImg from '../assets/nike-BlackRed.png';
import { useLocation, Link } from 'react-router-dom';
import { FunnelIcon } from '@heroicons/react/24/solid';
import { useCart } from './CartContext';
import { useWishlist } from './WishlistContext';

// Mock data for the new releases
export const newReleaseProducts = [
  { id: 'red', name: 'Nike Air Max (Red)', description: 'Classic Comfort', rating: 4.2, color: 'text-red-500', image_url: nikeRedImg, price: 120, discount: 25, category: 'Lifestyle', gender: 'Men', colorName: ['Red'], sizes: [
    { size: 7, available: true }, { size: 8, available: false }, { size: 9, available: true }, { size: 10, available: true }, { size: 11, available: true }
  ]},
  { id: 'blue', name: 'Air Jordan 1 (Blue)', description: 'Timeless Style', rating: 4.5, color: 'text-blue-500', image_url: nikeBlueImg, price: 170, category: 'Basketball', gender: 'Men', colorName: ['Blue', 'Black'], sizes: [
    { size: 8, available: true }, { size: 9, available: true }, { size: 10, available: false }, { size: 11, available: true }, { size: 12, available: true }
  ]},
  { id: 'black', name: 'Nike Free Run (Black)', description: 'Flexible & Light', rating: 4.8, color: 'text-gray-800', image_url: nikeBlackImg, price: 100, discount: 10, category: 'Running', gender: 'Unisex', colorName: ['Black'], sizes: [
    { size: 7, available: true }, { size: 8, available: true }, { size: 9, available: true }, { size: 10, available: true }, { size: 11, available: false }, { size: 12, available: true }, { size: 13, available: true }
  ]},
  { id: 'green', name: 'Nike Dunk Low (Green)', description: 'Skateboarding Icon', rating: 4.7, color: 'text-green-500', image_url: nikeGreenImg, price: 110, discount: 40, category: 'Lifestyle', gender: 'Men', colorName: ['Green', 'White'], sizes: [
    { size: 8, available: true }, { size: 9, available: false }, { size: 10, available: true }
  ]},
  { id: 'sea', name: 'Nike Adapt (Sea)', description: 'Men\'s Running Shoes', rating: 4.4, color: 'text-cyan-500', image_url: nikeSeaImg, price: 155, category: 'Running', gender: 'Men', colorName: ['Blue'], sizes: [
    { size: 9, available: true }, { size: 10, available: false }, { size: 11, available: true }
  ]},
  { id: 'blackred', name: 'Nike Adapt (Bred)', description: 'Men\'s Running Shoes', rating: 4.9, color: 'text-red-600', image_url: nikeBlackredImg, price: 200, discount: 15, category: 'Running', gender: 'Men', colorName: ['Black', 'Red'], sizes: [
    { size: 10, available: true }, { size: 11, available: true }, { size: 12, available: true }, { size: 13, available: false }
  ]},
  { id: 'grey', name: 'Nike Adapt (Grey)', description: 'Men\'s Lifestyle Shoes', rating: 4.5, color: 'text-gray-500', image_url: nikeGreyImg, price: 130, category: 'Lifestyle', gender: 'Unisex', colorName: ['Grey'], sizes: [
    { size: 8, available: true }, { size: 9, available: true }, { size: 10, available: true }, { size: 11, available: false }
  ]},
  { id: 'purple', name: 'Nike Adapt (Purple)', description: 'Women\'s Training Shoes', rating: 4.7, color: 'text-purple-500', image_url: nikePurpleImg, price: 165, category: 'Training', gender: 'Women', colorName: ['Purple'], sizes: [
    { size: 6, available: true }, { size: 7, available: false }, { size: 8, available: true }, { size: 9, available: true }
  ]},
  { id: 'redwhite', name: 'Nike Adapt (Red/White)', description: 'Basketball Shoes', rating: 4.8, color: 'text-red-600', image_url: nikeRedWhiteImg, price: 190, category: 'Basketball', gender: 'Unisex', colorName: ['Red', 'White'], sizes: [
    { size: 9, available: true }, { size: 10, available: true }, { size: 11, available: true }, { size: 12, available: false }
  ]},
  { id: 'whiteblack', name: 'Nike Adapt (White/Black)', description: 'Classic Streetwear', rating: 4.9, color: 'text-black', image_url: nikeWhiteBlackImg, price: 115, category: 'Lifestyle', gender: 'Women', colorName: ['White', 'Black'], sizes: [
    { size: 7, available: true }, { size: 8, available: true }, { size: 9, available: true }, { size: 10, available: true }
  ]},
];

const NewRelease = () => {
  const { addToCart } = useCart();
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
   
  const [isLoading, setIsLoading] = useState(true);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [notification, setNotification] = useState({ show: false, message: '' });
  const [showNavbar, setShowNavbar] = useState(true);
  const lastScrollY = useRef(0);
  const location = useLocation();
  const [filters, setFilters] = useState({
    // ... (existing filters)
    discount: null,
    gender: [],
    category: [],
    colour: [],
  });

  const isFilterActive = filters.discount || filters.gender.length > 0 || filters.category.length > 0 || filters.colour.length > 0;

  // Effect to handle navbar background change on scroll
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
        setShowNavbar(false); // Scrolling down
      } else {
        setShowNavbar(true); // Scrolling up
      }
      lastScrollY.current = currentScrollY;
    };

    // Add event listener when the component mounts
    window.addEventListener('scroll', handleScroll);

    // Clean up the event listener when the component unmounts
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Effect to simulate product loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500); // Simulate a 1.5-second network request

    return () => clearTimeout(timer);
  }, []);

  // Function to show a notification for a few seconds
  const showNotification = (message) => {
    setNotification({ show: true, message });
    setTimeout(() => {
      setNotification({ show: false, message: '' });
    }, 3000); // Hide after 3 seconds
  };

  const handleAddToCart = (product, quantity, size) => {
    addToCart(product, quantity, size, location.pathname);
    showNotification(`${product.name} added to cart!`);
  };


  // Handler for updating filters
  const handleFilterChange = (filterType, value) => {
    setFilters(prevFilters => {
      // For single-select filters like discount
      if (filterType === 'discount') {
        return { ...prevFilters, discount: prevFilters.discount === value ? null : value };
      }
      // For multi-select filters
      const currentValues = prevFilters[filterType];
      const newValues = currentValues.includes(value)
        ? currentValues.filter(v => v !== value)
        : [...currentValues, value];
      return { ...prevFilters, [filterType]: newValues };
    });
  };

  // Apply all active filters to the product list
  const filteredProducts = newReleaseProducts
    .filter(product => {
      // Search Query Filter
      return product.name.toLowerCase().includes(searchQuery.toLowerCase());
    })
    .filter(product => {
      // Discount Filter
      if (filters.discount && (!product.discount || product.discount < filters.discount)) return false;
      // Gender Filter
      if (filters.gender.length > 0 && !filters.gender.includes(product.gender)) return false;
      // Category Filter
      if (filters.category.length > 0 && !filters.category.includes(product.category)) return false;
      // Colour Filter
      if (filters.colour.length > 0 && !product.colorName.some(c => filters.colour.includes(c))) return false;
      
      // If all checks pass, include the product
      return true;
    }
  );

  const { isInWishlist } = useWishlist();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
    >
      {/* Notification Component - Moved to top level */}
      <Notification message={notification.message} show={notification.show} />

      <div className="relative min-h-screen bg-gray-100 font-sans">
        {/* Navbar container with blur on scroll */}
        <div className={`fixed top-0 left-0 w-full z-20 transition-all duration-500 bg-gray-800/80 backdrop-blur-md shadow-lg ${!showNavbar ? '-translate-y-full' : 'translate-y-0'}`}>
          <div className="w-full mx-auto bg-gray-800 px-4  sm:px-6 lg:px-8">
            <Navbar 
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              isSearchOpen={isSearchOpen}
              setIsSearchOpen={setIsSearchOpen}
            />
          </div>
        </div>
        {/* Content wrapper to push content below the fixed navbar */}
        {/* 
          Adjust padding-top to account for the navbar.
          On small screens, if the search is open, we don't add padding 
          to allow the search overlay to cover the top of the screen.
        */}
        <div className={isSearchOpen ? 'pt-0' : 'pt-16'}>
          <NewReleaseVideo cart={[]} />
          <nav className="bg-white p-4 rounded-lg shadow-md my-6 max-w-7xl mx-auto">
            <ul className="flex flex-wrap justify-center gap-4 md:gap-6 ">
              {['Nike Jacket', 'Nike bottles', 'Mens Lowerpant', 'Mens T-shirt', 'Bags'].map((item) => {
                const getPath = (itemName) => {
                  switch (itemName) {
                    case 'Nike Jacket': return '/nike-jackets';
                    case 'Nike bottles': return '/nike-waterbottle';
                    case 'Mens Lowerpant': return '/mens-lowerpant';
                    case 'Mens T-shirt': return '/mens-tshirts';
                    case 'Bags': return '/bags';
                    default: return '/';
                  }
                };
                const path = getPath(item);
                const isActive = location.pathname === path;

                return (
                  <li key={item}>
                    <Link
                      to={path}
                      className={`font-semibold transition-colors pb-1 border-b-2 ${isActive ? 'text-blue-600 border-blue-500' : 'text-gray-700 border-transparent hover:text-blue-600 hover:border-blue-500'}`}
                    >
                      {item}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="flex">
            {/* Sidebar for filters */}
            {/* Overlay for mobile */}
            {isFilterOpen && (
              <div 
                className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
                onClick={() => setIsFilterOpen(false)}
              ></div>
            )}
            {/* Sidebar */}
            <div className={`fixed top-0 left-0 h-full w-72 bg-white z-40 transform ${isFilterOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)] lg:overflow-y-auto lg:translate-x-0 lg:w-72 lg:flex-shrink-0 lg:bg-transparent scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100 text-base`}>
              <SideNavbar 
                filters={filters}
                onFilterChange={handleFilterChange}
                onClose={() => setIsFilterOpen(false)}
                
              />
            </div>
            {/* Main Content */}
            <main className="flex-1 p-4 sm:p-6 md:p-10 bg-gray-100">
              <div className="flex justify-between items-center mb-6 md:mb-10">
                <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 border-l-4 border-blue-500 pl-4">New Releases</h1>
                <button
                  onClick={() => setIsFilterOpen(true)}
                  className={`lg:hidden fixed bottom-6 right-6 z-40 flex items-center gap-2 text-white px-4 py-3 rounded-full shadow-lg transition-all duration-300 hover:scale-105 ${isFilterActive ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-800 hover:bg-gray-700'}`}
                >
                  <FunnelIcon className="h-5 w-5" />
                  Filters
                </button>
              </div>
              {isLoading ? (
                // Skeleton Loader Grid
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-6">
                  {Array.from({ length: 8 }).map((_, index) => (
                    <ProductSkeletonCard key={index} />
                  ))}
                </div>
              ) : filteredProducts.length > 0 ? (
                // Products Grid with fade-in animation
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-6 animate-fade-in">
                  {filteredProducts.map((product) => (
                    <ProductCard 
                      key={product.id}
                      product={product}
                      onCardClick={() => setSelectedProduct(product)}
                      onAddToCart={handleAddToCart}
                      isInWishlist={isInWishlist(product.id)}
                    />
                  ))}
                </div>
              ) : (
                // No products found message
                <div className="text-center py-16">
                  <p className="text-xl text-gray-600">No products found for &quot;{searchQuery}&quot;</p>
                </div>
              )}
            </main>
          </div>
        </div>
      </div>
      
      {/* Product Detail Modal */}
      <ProductDetailModal product={selectedProduct} onClose={() => setSelectedProduct(null)} onAddToCart={handleAddToCart} />
    </motion.div>
  );
};

export default NewRelease;