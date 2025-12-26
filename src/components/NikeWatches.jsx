import { useState } from 'react';
import { FunnelIcon } from "@heroicons/react/24/solid";
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import { useLocation, Link } from 'react-router-dom';
import Navbar from './Navbar';
import ProductCard from './ProductCard';
import ShopMensSideNavbar from './ShopMensSideNavbar';
import ProductDetailModal from './ProductDetailModal';
import Notification from './Notification';
import { useWishlist } from './WishlistContext';
import { useCart } from './CartContext';

// --- ASSET IMPORTS (Placeholders - you'll need to add these assets) ---
import nikeWatch1 from '../assets/nike-watches/nike-watch1.jpg';
import nikeWatch2 from '../assets/nike-watches/nike-watch2.jpg';
import nikeWatch3 from '../assets/nike-watches/nike-watch3.jpg';
import nikeWatch4 from '../assets/nike-watches/nike-watch4.jpg';
import nikeWatch5 from '../assets/nike-watches/nike-watch5.jpg';
import nikeWatch6 from '../assets/nike-watches/nike-watch6.jpg';
import nikeWatch7 from '../assets/nike-watches/nike-watch7.jpg';
import watchesBanner from '../assets/nike-watches/watch-banner.png';

// --- MOCK DATA for Nike Watches ---
const nikeWatchProducts = Array.from({ length: 7 }, (_, i) => {
    const watchImages = [
        nikeWatch1, nikeWatch2, nikeWatch3, nikeWatch4, nikeWatch5, nikeWatch6, nikeWatch7
    ];
    const watchModels = ['Series 9', 'Ultra 2', 'SE', 'Series 8', 'Ultra', 'Series 7', 'SE (2nd Gen)'];
    const watchTypes = ['GPS', 'GPS + Cellular'];
    const colorOptions = [
        ['Midnight', 'Starlight'], ['Titanium', 'Orange'], ['Silver', 'Blue'],
        ['Red', 'Graphite'], ['Alpine Green'], ['Product(RED)'], ['Gold', 'Stainless Steel']
    ];
    const sizeOptions = [
        [{ size: '41mm', available: true }, { size: '45mm', available: true }],
        [{ size: '49mm', available: true }],
        [{ size: '40mm', available: true }, { size: '44mm', available: false }],
        [{ size: '41mm', available: true }, { size: '45mm', available: true }],
        [{ size: '49mm', available: false }],
        [{ size: '41mm', available: true }],
        [{ size: '40mm', available: true }, { size: '44mm', available: true }]
    ];

    return {
        id: `nw${i + 1}`,
        name: `Nike Watch ${watchModels[i % watchModels.length]}`,
        description: 'The ultimate device for a healthy life and adventure.',
        rating: parseFloat((4.5 + (i % 5) / 10).toFixed(1)),
        image_url: watchImages[i],
        price: 249 + (i * 75),
        discount: i % 3 === 0 ? 15 : 0,
        watchType: watchTypes[i % watchTypes.length],
        colorName: colorOptions[i % colorOptions.length],
        sizes: sizeOptions[i % sizeOptions.length],
    };
});

const NikeWatches = () => {
  const { addToCart } = useCart();
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [notification, setNotification] = useState({ show: false, message: '' });
  const { isInWishlist } = useWishlist();
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const location = useLocation();
  const [sortBy, setSortBy] = useState('default');
  const [filters, setFilters] = useState({
    discount: null,
    watchType: [],
    priceRange: null,
  });

  const isFilterActive = filters.discount || filters.watchType.length > 0 || filters.priceRange;

  // Dynamically get all unique colors and types from the products
  
  const availableWatchTypes = [...new Set(nikeWatchProducts.map(p => p.watchType))];

  const showNotification = (message) => {
    setNotification({ show: true, message });
    setTimeout(() => {
      setNotification({ show: false, message: '' });
    }, 3000);
  };

  const handleAddToCart = (product, quantity, size) => {
    addToCart(product, quantity, size, location.pathname);
    showNotification(`${product.name} added to cart!`);
  };

  const handleFilterChange = (filterType, value) => {
    setFilters(prevFilters => {
      if (filterType === 'priceRange') {
        return { ...prevFilters, priceRange: prevFilters.priceRange?.min === value.min ? null : value };
      }
      if (filterType === 'discount') {
        return { ...prevFilters, discount: prevFilters.discount === value ? null : value };
      }
      const currentValues = prevFilters[filterType];
      const newValues = currentValues.includes(value)
        ? currentValues.filter(v => v !== value)
        : [...currentValues, value];
      return { ...prevFilters, [filterType]: newValues };
    });
  };

  const clearFilters = () => {
    setFilters({ discount: null, watchType: [], priceRange: null });
    setSortBy('default');
  };

  const filteredProducts = nikeWatchProducts
    .filter(product => {
      return product.name.toLowerCase().includes(searchQuery.toLowerCase());
    })
    .filter(product => {
      if (filters.discount && (!product.discount || product.discount < filters.discount)) return false;
      if (filters.watchType.length > 0 && !filters.watchType.includes(product.watchType)) return false; 
      if (filters.priceRange) {
        const price = product.price * (1 - (product.discount || 0) / 100);
        if (price < filters.priceRange.min || price > filters.priceRange.max) return false;
      }
      return true;
    }).sort((a, b) => {
        const discountedPrice = (product) => product.discount ? product.price * (1 - product.discount / 100) : product.price;
        switch (sortBy) {
          case 'price-asc': return discountedPrice(a) - discountedPrice(b);
          case 'price-desc': return discountedPrice(b) - discountedPrice(a);
          case 'name-asc': return a.name.localeCompare(b.name);
          case 'name-desc': return b.name.localeCompare(a.name);
          default: return 0;
        }
      });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
    >
      <Notification message={notification.message} show={notification.show} />
      <div className="relative min-h-screen bg-gray-100 font-sans">
        <div className="fixed top-0 left-0 w-full z-50 bg-gray-800/80 backdrop-blur-md shadow-lg">
          <div className="w-full mx-auto bg-gray-800 px-4 sm:px-6 lg:px-8">
            <Navbar
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              isSearchOpen={isSearchOpen}
              setIsSearchOpen={setIsSearchOpen}
            />
          </div>
        </div>
        <div className={isSearchOpen ? 'pt-0' : 'pt-16'}>
          <div className="relative w-full h-[50vh] md:h-[60vh] overflow-hidden">
            <img
              className="absolute top-1/2 left-1/2 w-full h-full object-cover transform -translate-x-1/2 -translate-y-1/2"
              src={watchesBanner}
              alt="Nike Smart Watches Banner"
            />
            <div className="absolute inset-0 bg-black/30"></div>
            <div className="absolute inset-0 flex flex-col justify-center items-center text-center text-white p-4">
              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight drop-shadow-lg">
                Nike Smart Watches
              </h1>
              <p className="mt-4 text-lg md:text-xl max-w-2xl drop-shadow-md">
                The perfect partner for your run and your day.
              </p>
            </div>
          </div>
          <div className="flex">
            {isFilterOpen && (
              <div
                className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
                onClick={() => setIsFilterOpen(false)}
              ></div>
            )}
            <div className={`fixed top-0 left-0 h-full w-72 bg-white z-40 transform ${isFilterOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)] lg:overflow-y-auto lg:translate-x-0 lg:w-72 lg:flex-shrink-0 lg:bg-transparent scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100 text-base`}>
              <ShopMensSideNavbar
                filters={filters}
                onFilterChange={handleFilterChange}
                onClearFilters={clearFilters}
                showCategoryFilter={false}
                types={availableWatchTypes}
                typeFilterName="Watch Type"
                typeFilterKey="watchType"
              />
            </div>
            <main className="flex-1 p-4 sm:p-6 md:p-10 bg-gray-100">
              <div className="flex justify-between items-center mb-6 md:mb-10">
                <h1 className="text-2xl mt-11 sm:text-4xl font-extrabold text-gray-900 border-l-4 border-blue-500 pl-4">
                  Smart Watches
                </h1>
                <button
                  onClick={() => setIsFilterOpen(true)}
                  className={`lg:hidden fixed bottom-6 right-6 z-40 flex items-center gap-2 text-white px-4 py-3 rounded-full shadow-lg transition-all duration-300 hover:scale-105 ${isFilterActive ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-800 hover:bg-gray-700'}`}
                >
                  <FunnelIcon className="h-5 w-5" />
                  Filters
                </button>
              </div>
              <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4 p-4 bg-white rounded-lg shadow">
            <input
              type="text"
              placeholder="Search by name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full sm:w-auto flex-grow px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            />
            <div className="flex items-center gap-4 w-full sm:w-auto">
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500">
                <option value="default">Sort By</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name-asc">Name: A-Z</option>
                <option value="name-desc">Name: Z-A</option>
              </select>
              <button onClick={clearFilters} className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors w-full sm:w-auto">Clear</button>
            </div>
          </div>
              <nav className="mb-8 bg-white p-4 rounded-lg shadow">
                <ul className="flex flex-wrap justify-center gap-4 md:gap-6 ">
                  {['Sports Bands', 'Smart Watches', 'Sports Equipments'].map((item) => {
                    const getPath = (itemName) => {
                      if (itemName === 'Sports Bands') return '/sports-bands';
                      if (itemName === 'Smart Watches') return '/smart-watches';
                      if (itemName === 'Sports Equipments') return '/sports-equipments';
                      return '/';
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
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} onCardClick={() => setSelectedProduct(product)} onAddToCart={handleAddToCart} isInWishlist={isInWishlist(product.id)} />
                ))}
              </div>
            </main>
          </div>
        </div>
      </div>
      <ProductDetailModal product={selectedProduct} onClose={() => setSelectedProduct(null)} onAddToCart={handleAddToCart} />
    </motion.div>
  );
};

export default NikeWatches;