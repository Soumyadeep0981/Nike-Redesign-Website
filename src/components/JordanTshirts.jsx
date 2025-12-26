import React, { useState, useMemo } from 'react';
import { useCart } from './CartContext';
import { useLocation, Link } from 'react-router-dom';
import { FunnelIcon } from '@heroicons/react/24/solid';

import ProductCard from './ProductCard';
import ProductDetailModal from './ProductDetailModal';
import Notification from './Notification';
import Navbar from './Navbar';
import ShopMensSideNavbar from './ShopMensSideNavbar';
import { useWishlist } from './WishlistContext';
 
// --- ASSET IMPORTS for Jordan T-Shirts ---
// Assuming these assets exist in src/assets/jordan-tshirts/
import jordanTshirt1 from '../assets/jordan-tshirts/jordan-tshirt1.avif';
import jordanTshirt2 from '../assets/jordan-tshirts/jordan-tshirt2.avif';
import jordanTshirt3 from '../assets/jordan-tshirts/jordan-tshirt3.avif';
import jordanTshirt4 from '../assets/jordan-tshirts/jordan-tshirt4.avif';
import jordanTshirt5 from '../assets/jordan-tshirts/jordan-tshirt5.avif';
import jordanTshirt6 from '../assets/jordan-tshirts/jordan-tshirt6.avif';
import jordanTshirt7 from '../assets/jordan-tshirts/jordan-tshirt7.avif';
import jordanTshirt8 from '../assets/jordan-tshirts/jordan-tshirt8.avif';
import jordanTshirt9 from '../assets/jordan-tshirts/jordan-tshirt9.avif';
import jordanTshirt10 from '../assets/jordan-tshirts/jordan-tshirt10.avif';
import jordanTshirt11 from '../assets/jordan-tshirts/jordan-tshirt11.avif';
import jordanTshirt12 from '../assets/jordan-tshirts/jordan-tshirt12.avif';
import jordanTshirt13 from '../assets/jordan-tshirts/jordan-tshirt13.avif';
import jordanTshirt14 from '../assets/jordan-tshirts/jordan-tshirt14.avif';
import jordanTshirt15 from '../assets/jordan-tshirts/jordan-tshirt15.avif';
import jordanTshirt16 from '../assets/jordan-tshirts/jordan-tshirt16.avif';
import jordanTshirt17 from '../assets/jordan-tshirts/jordan-tshirt17.avif';
import jordanTshirt18 from '../assets/jordan-tshirts/jordan-tshirt18.avif';
import jordanTshirt19 from '../assets/jordan-tshirts/jordan-tshirt19.avif';
import jordanTshirt20 from '../assets/jordan-tshirts/jordan-tshirt20.avif';
import jordanTshirt21 from '../assets/jordan-tshirts/jordan-tshirt21.avif';
import jordanTshirt22 from '../assets/jordan-tshirts/jordan-tshirt22.avif';
import jordanTshirt23 from '../assets/jordan-tshirts/jordan-tshirt23.avif';
import jordanTshirt24 from '../assets/jordan-tshirts/jordan-tshirt24.avif';
import jordanTshirt25 from '../assets/jordan-tshirts/jordan-tshirt25.avif';
import jordanTshirt26 from '../assets/jordan-tshirts/jordan-tshirt26.avif';
import jordanTshirt27 from '../assets/jordan-tshirts/jordan-tshirt27.avif';
import jordanTshirt28 from '../assets/jordan-tshirts/jordan-tshirt28.avif';
import jordanTshirt29 from '../assets/jordan-tshirts/jordan-tshirt29.avif';
import jordanTshirt30 from '../assets/jordan-tshirts/jordan-tshirt30.avif';
import jordanTshirt31 from '../assets/jordan-tshirts/jordan-tshirt31.avif';
import jordanTshirt32 from '../assets/jordan-tshirts/jordan-tshirt32.avif';


// --- MOCK DATA for Jordan T-Shirts (moved to a separate file for Fast Refresh compatibility) ---
export const jordanTshirtProducts = [
  {
    id: 'jt1',
    name: 'Jordan Jumpman T-Shirt',
    description: 'Classic Jordan style with a comfortable fit.',
    rating: 4.7,
    image_url: jordanTshirt1,
    price: 40,
    discount: 0,
    category: 'T-Shirts',
    colorName: ['Black', 'White'],
    sizes: [{ size: 'S', available: true }, { size: 'M', available: true }, { size: 'L', available: true }],
  },
  {
    id: 'jt2',
    name: 'Jordan Flight Heritage T-Shirt',
    description: 'Premium cotton tee with heritage graphics.',
    rating: 4.8,
    image_url: jordanTshirt2,
    price: 55,
    discount: 10,
    category: 'T-Shirts',
    colorName: ['Red', 'Black'],
    sizes: [{ size: 'M', available: true }, { size: 'L', available: true }, { size: 'XL', available: true }],
  },
  {
    id: 'jt3',
    name: 'Jordan Essentials T-Shirt',
    description: 'Soft and versatile for everyday wear.',
    rating: 4.6,
    image_url: jordanTshirt3,
    price: 35,
    discount: 0,
    category: 'T-Shirts',
    colorName: ['White', 'Blue'],
    sizes: [{ size: 'S', available: true }, { size: 'M', available: false }, { size: 'L', available: true }],
  },
  // Dynamically generated T-shirts from 4 to 32
  ...Array.from({ length: 29 }, (_, i) => {
    const tshirtImages = [
      jordanTshirt4, jordanTshirt5, jordanTshirt6, jordanTshirt7, jordanTshirt8, jordanTshirt9, jordanTshirt10,
      jordanTshirt11, jordanTshirt12, jordanTshirt13, jordanTshirt14, jordanTshirt15, jordanTshirt16,
      jordanTshirt17, jordanTshirt18, jordanTshirt19, jordanTshirt20, jordanTshirt21, jordanTshirt22,
      jordanTshirt23, jordanTshirt24, jordanTshirt25, jordanTshirt26, jordanTshirt27, jordanTshirt28,
      jordanTshirt29, jordanTshirt30, jordanTshirt31, jordanTshirt32
    ];
    const colorOptions = [['Black', 'Red'], ['White', 'Grey'], ['Blue', 'Yellow'], ['Green', 'Black']];
    const categoryOptions = ['T-Shirts', 'Sportswear', 'Casual Wear'];

    return {
      id: `jt${i + 4}`,
      name: `Jordan Graphic Tee ${i + 4}`,
      description: 'Comfortable and stylish Jordan graphic t-shirt.',
      rating: parseFloat((4.0 + (i % 9) / 10).toFixed(1)),
      image_url: tshirtImages[i],
      price: 30 + (i * 2),
      discount: i % 5 === 0 ? 15 : 0,
      category: categoryOptions[i % categoryOptions.length],
      colorName: colorOptions[i % colorOptions.length],
      sizes: [
        { size: 'S', available: i % 3 !== 0 },
        { size: 'M', available: true },
        { size: 'L', available: true },
        { size: 'XL', available: i % 2 === 0 },
      ],
    };
  }),
];

const JordanTshirts = () => {
  const pageTitle = "Jordan T-Shirts";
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

  const availableColors = useMemo(() => [...new Set(jordanTshirtProducts.flatMap(p => p.colorName || []))], []);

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
    return jordanTshirtProducts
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
            <h1 className="text-2xl sm:text-4xl mt-11 font-extrabold text-gray-900 border-l-4 border-blue-500 pl-4">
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
                { name: 'Jordan Jackets', path: '/jordan-collection' },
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
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} onCardClick={() => setSelectedProduct(product)} onAddToCart={handleAddToCart} isInWishlist={isInWishlist(product.id)} />
            ))}
          </div>
        </main>
      </div>
      <ProductDetailModal product={selectedProduct} onClose={() => setSelectedProduct(null)} onAddToCart={handleAddToCart} />
    </div>
  );
};

export default JordanTshirts;