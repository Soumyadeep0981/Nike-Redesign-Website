import { useState, useMemo } from 'react';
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

// --- ASSET IMPORTS ---
import nikeMens1 from '../assets/mens/nike-mens1.png';
import nikeMens2 from '../assets/mens/nike-mens2.png';
import nikeMens3 from '../assets/mens/nike-mens3.png';
import nikeMens4 from '../assets/mens/nike-mens4.png';
import nikeMens5 from '../assets/mens/nike-mens5.png';
import nikeMens6 from '../assets/mens/nike-mens6.png';
import nikeMens7 from '../assets/mens/nike-mens7.png';
import nikeMens8 from '../assets/mens/nike-mens8.png';
import nikeMens9 from '../assets/mens/nike-mens9.png';
import nikeMens10 from '../assets/mens/nike-mens10.png';
import nikeMens11 from '../assets/mens/nike-mens11.png';
import nikeMens12 from '../assets/mens/nike-mens12.png';
import nikeMens13 from '../assets/mens/nike-mens13.png';
import nikeMens14 from '../assets/mens/nike-mens14.png';
import nikeMens15 from '../assets/mens/nike-mens15.png';
import nikeMens16 from '../assets/mens/nike-mens16.png';
import nikeMens17 from '../assets/mens/nike-mens17.png';
import nikeMens18 from '../assets/mens/nike-mens18.png';
import nikeMens19 from '../assets/mens/nike-mens19.png';
import nikeMens20 from '../assets/mens/nike-mens20.png';
import nikeMens21 from '../assets/mens/nike-mens21.png';
import nikeMens22 from '../assets/mens/nike-mens22.png';
import nikeMens23 from '../assets/mens/nike-mens23.png';
import nikeMens24 from '../assets/mens/nike-mens24.png';
import nikeMens25 from '../assets/mens/nike-mens25.png';
import nikeMens26 from '../assets/mens/nike-mens26.png';
import nikeVideo2 from '../assets/video/nike-video2.mp4';

// --- MOCK DATA for Men's Wear ---
const mensProducts = [
  { id: 'red', name: 'Nike Air Max (Black)', description: 'Classic Comfort for your feet.', rating: 4.2, color: 'text-red-500', image_url: nikeMens1, price: 120, discount: 25, category: 'Sports Wear', colorName: ['Black', 'Red'], 
    chestSizeCm: 98,
    sleevesSizeCm: 22,
    totalLengthCm: 72,
    sizes: [
    { size: 7, available: true }, { size: 8, available: false }, { size: 9, available: true }, { size: 10, available: true }
  ]},
  { id: 'blue', name: 'Nike 1 (White-Black)', description: 'A timeless style for any occasion.', rating: 4.5, color: 'text-blue-500', image_url: nikeMens2, price: 170, category: 'Casual Wear', colorName: ['White', 'Black'], 
    chestSizeCm: 102,
    sleevesSizeCm: 23,
    totalLengthCm: 74,
    sizes: [
    { size: 8, available: true }, { size: 9, available: true }, { size: 10, available: false }, { size: 11, available: true }
  ]},
  { id: 'black', name: 'Nike Free Run (Black-Red)', description: 'Premium basketball-inspired design.', rating: 4.8, color: 'text-gray-800', image_url: nikeMens3, price: 100, discount: 10, category: 'Party Wear', colorName: ['Black', 'Red'], 
    chestSizeCm: 96,
    sleevesSizeCm: 21,
    totalLengthCm: 70,
    sizes: [
    { size: 9, available: true }, { size: 10, available: true }, { size: 11, available: false }
  ]},
  { id: 'yellow', name: 'Air Jordan 4 (Blackish-White)', description: 'Flexible and light for all-day wear.', rating: 4.6, color: 'text-yellow-500', image_url: nikeMens4, price: 210, category: 'Party Wear', colorName: ['White', 'Black'], 
    chestSizeCm: 100,
    sleevesSizeCm: 22.5,
    totalLengthCm: 73,
    sizes: [
    { size: 8, available: true }, { size: 9, available: false }, { size: 10, available: true }
  ]},
  { id: 'mens5', name: 'Nike Zoom Fly 5', description: 'Responsive running for your best performance.', rating: 4.7, color: 'text-green-500', image_url: nikeMens5, price: 160, category: 'Sports Wear', colorName: ['Green'], 
    chestSizeCm: 99,
    sleevesSizeCm: 22,
    totalLengthCm: 72,
    sizes: [
    { size: 8, available: true }, { size: 9, available: true }, { size: 10, available: true }
  ]},
  { id: 'mens6', name: 'Nike Pegasus 40', description: 'A workhorse with wings for your daily runs.', rating: 4.8, color: 'text-blue-400', image_url: nikeMens6, price: 130, discount: 15, category: 'Sports Wear', colorName: ['Red', 'White'], 
    chestSizeCm: 101,
    sleevesSizeCm: 23,
    totalLengthCm: 74,
    sizes: [
    { size: 9, available: true }, { size: 10, available: false }, { size: 11, available: true }
  ]},
  { id: 'mens7', name: 'Nike Air Force 1 \'07', description: 'Legendary style that lives on.', rating: 4.9, color: 'text-gray-200', image_url: nikeMens7, price: 110, category: 'Casual Wear', colorName: ['White'], 
    chestSizeCm: 104,
    sleevesSizeCm: 24,
    totalLengthCm: 75,
    sizes: [
    { size: 7, available: true }, { size: 8, available: true }, { size: 9, available: true }
  ]},
  { id: 'mens8', name: 'Nike Blazer Mid \'77', description: 'Vintage basketball style for the modern era.', rating: 4.6, color: 'text-red-600', image_url: nikeMens8, price: 105, category: 'Sports Wear', colorName: ['Red', 'Blue'], 
    chestSizeCm: 97,
    sleevesSizeCm: 21.5,
    totalLengthCm: 71,
    sizes: [
    { size: 8, available: false }, { size: 9, available: true }, { size: 10, available: true }
  ]},
  { id: 'mens9', name: 'Nike Metcon 8', description: 'Training Powerhouse', rating: 4.7, color: 'text-yellow-400', image_url: nikeMens9, price: 130, category: 'Sports Wear', colorName: ['Grey', 'Pink'], sizes: [
    { size: 10, available: true }, { size: 11, available: true }, { size: 12, available: true }
  ]},
  { id: 'mens10', name: 'Nike React Infinity 3', description: 'Soft & Supportive', rating: 4.5, color: 'text-purple-500', image_url: nikeMens10, price: 160, discount: 20, category: 'Casual Wear', colorName: ['Black', 'White'], sizes: [
    { size: 8, available: true }, { size: 9, available: true }, { size: 10, available: false }
  ]},
  { id: 'mens11', name: 'Air Jordan 1 Mid', description: 'Iconic Everywhere', rating: 4.8, color: 'text-black', image_url: nikeMens11, price: 125, category: 'Party Wear', colorName: ['Orange', 'White'], sizes: [
    { size: 9, available: true }, { size: 10, available: true }, { size: 11, available: true }
  ]},
  { id: 'mens12', name: 'Nike Dunk High Retro', description: '80s Basketball Icon', rating: 4.7, color: 'text-orange-500', image_url: nikeMens12, price: 125, category: 'Casual Wear', colorName: ['Blue', 'Grey'], sizes: [
    { size: 8, available: true }, { size: 9, available: false }, { size: 10, available: true }
  ]},
  { id: 'mens13', name: 'Nike Invincible 3', description: 'Maximum Cushioning', rating: 4.9, color: 'text-cyan-400', image_url: nikeMens13, price: 180, category: 'Sports Wear', colorName: ['Blue', 'Red'], sizes: [
    { size: 9, available: true }, { size: 10, available: true }, { size: 11, available: false }
  ]},
  { id: 'mens14', name: 'Nike Killshot 2', description: 'Classic Court Shoe', rating: 4.6, color: 'text-gray-700', image_url: nikeMens14, price: 90, category: 'Casual Wear', colorName: ['Green', 'Yellow'], sizes: [
    { size: 7, available: true }, { size: 8, available: true }, { size: 9, available: true }
  ]},
  { id: 'mens15', name: 'Nike Waffle One', description: 'Modern Heritage', rating: 4.5, color: 'text-red-500', image_url: nikeMens15, price: 100, discount: 30, category: 'Casual Wear', colorName: ['Green', 'Brown'], sizes: [
    { size: 8, available: true }, { size: 9, available: true }, { size: 10, available: true }
  ]},
  { id: 'mens16', name: 'Nike Air Max 97', description: 'Futuristic Design', rating: 4.8, color: 'text-gray-400', image_url: nikeMens16, price: 175, category: 'Party Wear', colorName: ['Blue', 'White'], sizes: [
    { size: 9, available: false }, { size: 10, available: true }, { size: 11, available: true }
  ]},
  { id: 'mens17', name: 'Nike Go FlyEase', description: 'Easy On, Easy Off', rating: 4.9, color: 'text-blue-500', image_url: nikeMens17, price: 120, category: 'Casual Wear', colorName: ['Yellow', 'Blue', 'Green'], sizes: [
    { size: 8, available: true }, { size: 9, available: true }, { size: 10, available: true }
  ]},
  { id: 'mens18', name: 'Nike Air VaporMax 2023', description: 'Walk on Air', rating: 4.7, color: 'text-black', image_url: nikeMens18, price: 210, category: 'Party Wear', colorName: ['Orange', 'Pink'], sizes: [
    { size: 9, available: true }, { size: 10, available: false }, { size: 11, available: true }
  ]},
  { id: 'mens19', name: 'Nike Pegasus Trail 4', description: 'Road-to-Trail Runner', rating: 4.6, color: 'text-green-600', image_url: nikeMens19, price: 140, category: 'Sports Wear', colorName: ['White', 'Grey'], sizes: [
    { size: 10, available: true }, { size: 11, available: true }, { size: 12, available: true }
  ]},
  { id: 'mens20', name: 'Nike Air Max Plus', description: 'Tuned Air Experience', rating: 4.8, color: 'text-orange-600', image_url: nikeMens20, price: 175, discount: 10, category: 'Party Wear', colorName: ['Red'], sizes: [
    { size: 8, available: true }, { size: 9, available: true }, { size: 10, available: true }
  ]},
  { id: 'mens21', name: 'Nike Court Vision Low', description: '80s Hoops Style', rating: 4.5, color: 'text-white', image_url: nikeMens21, price: 75, category: 'Casual Wear', colorName: ['Grey', 'Red'], sizes: [
    { size: 7, available: true }, { size: 8, available: true }, { size: 9, available: false }
  ]},
  { id: 'mens22', name: 'Nike Revolution 6', description: 'Entry-Level Runner', rating: 4.4, color: 'text-gray-800', image_url: nikeMens22, price: 65, category: 'Sports Wear', colorName: ['Red', 'White'], sizes: [
    { size: 9, available: true }, { size: 10, available: true }, { size: 11, available: true }
  ]},
  { id: 'mens23', name: 'Nike Free Metcon 5', description: 'Versatile Trainer', rating: 4.7, color: 'text-blue-300', image_url: nikeMens23, price: 120, category: 'Sports Wear', colorName: ['Blue', 'Yellow'], sizes: [
    { size: 8, available: true }, { size: 9, available: true }, { size: 10, available: false }
  ]},
  { id: 'mens24', name: 'Nike Air Huarache', description: 'Classic Street-Level', rating: 4.6, color: 'text-purple-400', image_url: nikeMens24, price: 125, category: 'Casual Wear', colorName: ['Blue', 'Orange'], sizes: [
    { size: 9, available: true }, { size: 10, available: true }, { size: 11, available: true }
  ]},
  { id: 'mens25', name: 'Nike Air Max 270', description: 'Big Air, Bold Look', rating: 4.8, color: 'text-red-700', image_url: nikeMens25, price: 160, category: 'Party Wear', colorName: ['Grey', 'Green'], sizes: [
    { size: 8, available: false }, { size: 9, available: true }, { size: 10, available: true }
  ]},
  { id: 'mens26', name: 'Nike Air Presto', description: 'T-Shirt for Your Feet', rating: 4.9, color: 'text-yellow-500', image_url: nikeMens26, price: 135, discount: 20, category: 'Casual Wear', colorName: ['Blue', 'White'], sizes: [
    { size: 9, available: true }, { size: 10, available: true }, { size: 11, available: true }
  ]},
];

const ShopMens = () => {
  const { addToCart } = useCart();
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [notification, setNotification] = useState({ show: false, message: '' });
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const { isInWishlist } = useWishlist();
  const location = useLocation();
  const [sortBy, setSortBy] = useState('default');
  const [filters, setFilters] = useState({
    discount: null,
    category: [],
    colour: [],
    priceRange: null,
  });

  const isFilterActive = filters.discount || filters.category.length > 0 || filters.colour.length > 0 || filters.priceRange;

  // Dynamically get all unique colors from the products
  const availableColors = [...new Set(mensProducts.flatMap(p => p.colorName))];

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
      if (filterType === 'discount' ) {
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
    setFilters({ discount: null, category: [], colour: [], priceRange: null });
    setSortBy('default');
  };

  const filteredProducts = mensProducts
    .filter(product => {
      return product.name.toLowerCase().includes(searchQuery.toLowerCase());
    })
    .filter(product => {
      if (filters.discount && (!product.discount || product.discount < filters.discount)) return false;
      if (filters.category.length > 0 && !filters.category.includes(product.category)) return false;
      if (filters.colour.length > 0 && !product.colorName.some(c => filters.colour.includes(c))) return false;
      if (filters.priceRange) {
        const price = product.price * (1 - (product.discount || 0) / 100);
        if (price < filters.priceRange.min || price > filters.priceRange.max) return false;
      }
      return true;
    })
    .sort((a, b) => {
      const discountedPrice = (product) => product.discount ? product.price * (1 - product.discount / 100) : product.price;
      switch (sortBy) {
        case 'price-asc': return discountedPrice(a) - discountedPrice(b);
        case 'price-desc': return discountedPrice(b) - discountedPrice(a);
        case 'name-asc': return a.name.localeCompare(b.name);
        case 'name-desc': return b.name.localeCompare(a.name);
        default: return 0;
      }
    });;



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
          <div className="relative w-full h-[72vh] overflow-hidden">
            <video
              className="absolute top-1/2 left-1/2 w-full h-full object-cover transform -translate-x-1/2 -translate-y-1/2"
              src={nikeVideo2}
              autoPlay
              loop
              muted
              playsInline
            />
            <div className="absolute inset-0 bg-black/30"></div>
            <div className="absolute inset-0 flex flex-col justify-center items-center text-center text-white p-4">
                <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight drop-shadow-lg">
                   Nike Men's Collection
                </h1>
                <p className="mt-4 text-lg md:text-xl max-w-2xl drop-shadow-md">
                    Discover the latest in men's fashion and sportswear.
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
              />
            </div>
            <main className="flex-1 p-4 sm:p-6 md:p-10 bg-gray-100">
              <div className="flex justify-between items-center mb-6 md:mb-10">
                <h1 className="text-2xl mt-11 sm:text-4xl font-extrabold text-gray-900 border-l-4 border-blue-500 pl-4">
                  Men&apos;s Collection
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
                  {['Men\'s T-Shirts', 'Men\'s Lowerpant', 'Bags', 'Nike Waterbottle', 'Shoes & Gloves', 'Nike Jacket'].map((item) => {
                    const getPath = (itemName) => {
                      if (itemName === 'Men\'s T-Shirts') return '/mens-tshirts';
                      if (itemName === 'Men\'s Lowerpant') return '/mens-lowerpant';
                      if (itemName === 'Bags') return '/bags';
                      if (itemName === 'Nike Waterbottle') return '/nike-waterbottle';
                      if (itemName === 'Shoes & Gloves') return '/nike-footballer-shoes-gloves';
                      if (itemName === 'Nike Jacket') return '/nike-jackets';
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
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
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

export default ShopMens
