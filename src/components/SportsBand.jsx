import { useState } from 'react';
import { FunnelIcon } from "@heroicons/react/24/solid";
import { motion } from 'framer-motion';
import { useLocation, Link } from 'react-router-dom';
import Navbar from './Navbar';
import ProductCard from './ProductCard';
import ShopMensSideNavbar from './ShopMensSideNavbar';
import ProductDetailModal from './ProductDetailModal';
import Notification from './Notification';
import { useWishlist } from './WishlistContext';
import { useCart } from './CartContext';

// --- ASSET IMPORTS (assuming these assets will be added) ---
import sportsBand1 from '../assets/sports-band/sport-band1.avif';
import sportsBand2 from '../assets/sports-band/sport-band2.avif';
import sportsBand3 from '../assets/sports-band/sport-band3.avif';
import sportsBand4 from '../assets/sports-band/sport-band4.avif';
import sportsBand5 from '../assets/sports-band/sport-band5.avif';
import sportsBand6 from '../assets/sports-band/sport-band6.avif';
import sportsBand7 from '../assets/sports-band/sport-band7.avif';
import sportsBand8 from '../assets/sports-band/sport-band8.avif';
import sportsBand9 from '../assets/sports-band/sport-band9.avif';
import sportsBand10 from '../assets/sports-band/sport-band10.avif';
import sportsBand11 from '../assets/sports-band/sport-band11.avif';
import sportsBand12 from '../assets/sports-band/sport-band12.avif';
import sportsBand13 from '../assets/sports-band/sport-band13.avif';
import sportsBand14 from '../assets/sports-band/sport-band14.avif';
import bandsBanner from '../assets/sports-band/bands-banner.jpg'; // Added banner import


// --- MOCK DATA for Sports Bands ---
const sportsBandProducts = Array.from({ length: 14 }, (_, i) => {
    const bandImages = [
        sportsBand1, sportsBand2, sportsBand3, sportsBand4, sportsBand5,
        sportsBand6, sportsBand7, sportsBand8, sportsBand9, sportsBand10,
        sportsBand11, sportsBand12, sportsBand13, sportsBand14
    ];
    const bandTypes = ['Sport Band', 'Sport Loop', 'Leather Link', 'Braided Solo Loop'];
    const colorOptions = [
        ['Black'], ['Blue'], ['Red'], ['Green'],
        ['Silver'], ['Orange'], ['Purple'], ['White']
    ];
     const sizeOptions = [
        [{ size: 'S/M', available: true }, { size: 'M/L', available: true }],
        [{ size: 'One Size', available: true }],
        [{ size: '41mm', available: true }, { size: '45mm', available: false }],
        [{ size: '4', available: true }, { size: '5', available: true }, { size: '6', available: false }]
    ];

    return {
        id: `sb${i + 1}`, 
        name: `Nike ${bandTypes[i % bandTypes.length]}`, 
        description: 'Durable and comfortable for any workout or daily wear.',
        rating: parseFloat((4.2 + (i % 8) / 10).toFixed(1)),
        image_url: bandImages[i],
        price: 49 + (i * 5),
        discount: i % 4 === 0 ? 10 : 0,
        bandType: bandTypes[i % bandTypes.length],
        colorName: colorOptions[i % colorOptions.length],
        sizes: sizeOptions[i % sizeOptions.length],
    };
});

const SportsBand = () => {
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
    bandType: [],
    colour: [],
    priceRange: null,
  });

  const isFilterActive = filters.discount || filters.bandType.length > 0 || filters.colour.length > 0 || filters.priceRange;

  // Dynamically get all unique colors from the products
  const availableColors = [...new Set(sportsBandProducts.flatMap(p => p.colorName))];

  // Dynamically get all unique band types from the products
  const availableBandTypes = [...new Set(sportsBandProducts.map(p => p.bandType))];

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
    setFilters({ discount: null, bandType: [], colour: [], priceRange: null });
    setSortBy('default');
  };

  const filteredProducts = sportsBandProducts
    .filter(product => {
      return product.name.toLowerCase().includes(searchQuery.toLowerCase());
    })
    .filter(product => {
      if (filters.discount && (!product.discount || product.discount < filters.discount)) return false;
      if (filters.bandType.length > 0 && !filters.bandType.includes(product.bandType)) return false;
      if (filters.colour.length > 0 && !product.colorName.some(c => filters.colour.includes(c))) return false;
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
              src={bandsBanner}
              alt="Nike Sports Bands Banner"
            />
            <div className="absolute inset-0 bg-black/30"></div>
            <div className="absolute inset-0 flex flex-col justify-center items-center text-center text-white p-4">
              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight drop-shadow-lg">
                Nike Sports Bands
              </h1>
              <p className="mt-4 text-lg md:text-xl max-w-2xl drop-shadow-md">
                Style and performance for your wrist.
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
                availableColors={availableColors}
                showCategoryFilter={false} 
                types={availableBandTypes}
                typeFilterName="Band Type"
                typeFilterKey="bandType"
              />
            </div>
            <main className="flex-1 p-4 sm:p-6 md:p-10 bg-gray-100">
              <div className="flex justify-between items-center mb-6 md:mb-10">
                <h1 className="text-2xl mt-11 sm:text-4xl font-extrabold text-gray-900 border-l-4 border-blue-500 pl-4">
                  Sports Bands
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
                  {/* This navigation can be updated to reflect categories relevant to bands or other accessories */}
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

export default SportsBand;