import React, { useState, useMemo } from 'react';
import { useCart } from './CartContext';
import { useLocation, Link } from 'react-router-dom';
import { FunnelIcon } from '@heroicons/react/24/solid';

// --- ASSET IMPORTS for Jordan Jackets ---
import jordanJack1 from '../assets/jordan-jackets/jordan-jack1.avif';
import jordanJack2 from '../assets/jordan-jackets/jordan-jack2.avif';
import jordanJack3 from '../assets/jordan-jackets/jordan-jack3.avif';
import jordanJack4 from '../assets/jordan-jackets/jordan-jack4.avif';
import jordanJack5 from '../assets/jordan-jackets/jordan-jack5.avif';
import jordanJack6 from '../assets/jordan-jackets/jordan-jack6.avif';
import jordanJack7 from '../assets/jordan-jackets/jordan-jack7.avif';
import jordanJack8 from '../assets/jordan-jackets/jordan-jack8.avif';
import jordanJack9 from '../assets/jordan-jackets/jordan-jack9.avif';
import jordanJack10 from '../assets/jordan-jackets/jordan-jack10.avif';
import jordanJack11 from '../assets/jordan-jackets/jordan-jack11.avif';
import jordanJack12 from '../assets/jordan-jackets/jordan-jack12.avif';
import jordanJack13 from '../assets/jordan-jackets/jordan-jack13.avif';
import jordanJack14 from '../assets/jordan-jackets/jordan-jack14.avif';
import ProductCard from './ProductCard';
import ProductDetailModal from './ProductDetailModal';
import Notification from './Notification';
import Navbar from './Navbar';
import ShopMensSideNavbar from './ShopMensSideNavbar';
import { useWishlist } from './WishlistContext';

// --- PRODUCT DATA for Jordan Jackets ---
export const jordanProducts = [
  { id: 'jj1', name: 'Jordan Flight MVP', price: 150, image_url: jordanJack1, category: 'Sports Wear', colorName: ['Black'], description: 'Premium flight jacket.', rating: 4.8, discount: 0, sizes: [] },
  { id: 'jj2', name: 'Jordan Essentials Statement', price: 130, image_url: jordanJack2, category: 'Casual Wear', colorName: ['Red'], description: 'A bold statement piece.', rating: 4.6, discount: 10, sizes: [] },
  { id: 'jj3', name: 'Jordan Artist Series', price: 175, image_url: jordanJack3, category: 'Casual Wear', colorName: ['White'], description: 'Designed by guest artists.', rating: 4.9, discount: 0, sizes: [] },
  { id: 'jj4', name: 'Jordan Flight Renegade', price: 120, image_url: jordanJack4, category: 'Gym and Training', colorName: ['Black'], description: 'Lightweight and flexible.', rating: 4.5, discount: 0, sizes: [] },
  { id: 'jj5', name: 'Jordan Dri-FIT Sport', price: 95, image_url: jordanJack5, category: 'Gym and Training', colorName: ['Blue'], description: 'Sweat-wicking technology.', rating: 4.7, discount: 5, sizes: [] },
  { id: 'jj6', name: 'Jordan Brooklyn Fleece', price: 110, image_url: jordanJack6, category: 'Casual Wear', colorName: ['Grey'], description: 'Comfort for the streets.', rating: 4.6, discount: 0, sizes: [] },
  { id: 'jj7', name: 'Jordan 23 Engineered', price: 220, image_url: jordanJack7, category: 'Sports Wear', colorName: ['Black'], description: 'Modern, technical design.', rating: 4.8, discount: 0, sizes: [] },
  { id: 'jj8', name: 'Jordan Alpha-Therma', price: 145, image_url: jordanJack8, category: 'Gym and Training', colorName: ['Red'], description: 'Insulated for warmth.', rating: 4.7, discount: 15, sizes: [] },
  { id: 'jj9', name: 'Jordan Legacy Flight', price: 160, image_url: jordanJack9, category: 'Sports Wear', colorName: ['White'], description: 'Heritage-inspired style.', rating: 4.8, discount: 0, sizes: [] },
  { id: 'jj10', name: 'Jordan "Why Not?" Zer0', price: 135, image_url: jordanJack10, category: 'Sports Wear', colorName: ['Grey'], description: 'From Russell Westbrook\'s line.', rating: 4.7, discount: 0, sizes: [] },
  { id: 'jj11', name: 'Jordan Air Statement', price: 180, image_url: jordanJack11, category: 'Casual Wear', colorName: ['Black'], description: 'A bold look for any occasion.', rating: 4.9, discount: 20, sizes: [] },
  { id: 'jj12', name: 'Jordan Quai 54', price: 190, image_url: jordanJack12, category: 'Sports Wear', colorName: ['Blue'], description: 'From the Paris streetball tournament.', rating: 4.9, discount: 0, sizes: [] },
  { id: 'jj13', name: 'Jordan Wings Windwear', price: 100, image_url: jordanJack13, category: 'Casual Wear', colorName: ['White'], description: 'Lightweight wind protection.', rating: 4.5, discount: 0, sizes: [] },
  { id: 'jj14', name: 'Jordan Flight Heritage', price: 250, image_url: jordanJack14, category: 'Sports Wear', colorName: ['Black'], description: 'Premium materials and design.', rating: 5.0, discount: 0, sizes: [] },
];

const JordanCollection = () => {
  const pageTitle = "Jordan Collection";
  const { addToCart } = useCart();
  const location = useLocation();

  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [notification, setNotification] = useState({ show: false, message: '' });
  const { isInWishlist } = useWishlist();
  const [sortBy, setSortBy] = useState('default');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const [filters, setFilters] = useState({
    discount: null,
    category: [],
    colour: [],
    priceRange: null,
  });

  const isFilterActive = filters.discount || filters.category.length > 0 || filters.colour.length > 0 || filters.priceRange;

  const availableColors = useMemo(() => [...new Set(jordanProducts.flatMap(p => p.colorName || []))], []);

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
    setFilters({ discount: null, category: [], colour: [], priceRange: null });
    setSortBy('default');
  };

  const filteredProducts = useMemo(() => {
    return jordanProducts
      .filter(product => product.name.toLowerCase().includes(searchQuery.toLowerCase()))
      .filter(product => {
        if (filters.discount && (!product.discount || product.discount < filters.discount)) return false;
        if (filters.category.length > 0 && !filters.category.includes(product.category)) return false;
        if (filters.colour.length > 0 && !product.colorName.some(c => filters.colour.includes(c))) return false;
        if (filters.priceRange) {
          const price = product.price * (1 - (product.discount || 0) / 100);
          if (price < filters.priceRange.min || price > filters.priceRange.max) return false;
        }
        return true;
      });
  }, [searchQuery, filters]).sort((a, b) => {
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
    <div className="bg-gray-50 min-h-screen">
      <Notification message={notification.message} show={notification.show} />
      <div className="fixed top-0 left-0 w-full z-50 bg-gray-800/80 backdrop-blur-md shadow-lg">
        <div className="w-full mx-auto bg-gray-800 px-4 sm:px-6 lg:px-8"> 
          <Navbar searchQuery={searchQuery} setSearchQuery={setSearchQuery} isSearchOpen={isSearchOpen} setIsSearchOpen={setIsSearchOpen} />
        </div>
      </div>

      <div className={`flex ${isSearchOpen ? 'pt-0' : 'pt-16'}`}>
        {isFilterOpen && <div className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden" onClick={() => setIsFilterOpen(false)}></div>}
        <div className={`fixed top-16 left-0 h-[calc(100%-4rem)] w-72 bg-white z-40 transform ${isFilterOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out lg:sticky lg:h-[calc(100vh-4rem)] lg:overflow-y-auto lg:translate-x-0 lg:w-72 lg:flex-shrink-0 lg:bg-transparent scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100 text-base`}>
          <ShopMensSideNavbar filters={filters} onFilterChange={handleFilterChange} onClearFilters={clearFilters} availableColors={availableColors} />
        </div>
        <main className="flex-1 p-4 sm:p-6 md:p-10 bg-gray-100">
          <div className="flex justify-between items-center mb-6 md:mb-10">
            <h1 className="text-2xl mt-11 sm:text-4xl font-extrabold text-gray-900 border-l-4 border-blue-500 pl-4">
              {pageTitle}
            </h1>
            <button onClick={() => setIsFilterOpen(true)} className={`lg:hidden fixed bottom-6 right-6 z-40 flex items-center gap-2 text-white px-4 py-3 rounded-full shadow-lg transition-all duration-300 hover:scale-105 ${isFilterActive ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-800 hover:bg-gray-700'}`}>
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
          {/* Secondary Navigation for Jordan Collection */}
          <nav className="mb-8 bg-white p-4 rounded-lg shadow">
            <ul className="flex flex-wrap justify-center gap-4 md:gap-6">
              {[
                { name: 'Jordan Jackets', path: '/jordan-collection/*' },
                { name: 'Jordan Shoes', path: '/jordan-collection/shoes' },
                { name: 'Jordan Lowerpant', path: '/jordan-collection/lowerpants' },
                { name: 'Jordan T-Shirts', path: '/jordan-collection/tshirts' },
                { name: 'Jordan Bottles', path: '/jordan-collection/bottles' }, // Placeholder
              ].map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <li key={item.name}>
                    <Link to={item.path} className={`font-semibold transition-colors pb-1 border-b-2 ${isActive ? 'text-blue-600 border-blue-500' : 'text-gray-700 border-transparent hover:text-blue-600 hover:border-blue-500'}`}>
                      {item.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
         
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
            {filteredProducts.map((product) => ( // Changed onSelect to onCardClick for consistency
              <ProductCard key={product.id} product={product} onCardClick={() => setSelectedProduct(product)} onAddToCart={handleAddToCart} isInWishlist={isInWishlist(product.id)} />
            ))}
          </div>
        </main>
      </div>
      <ProductDetailModal product={selectedProduct} onClose={() => setSelectedProduct(null)} onAddToCart={handleAddToCart} />
    </div>
  );
};

export default JordanCollection;
