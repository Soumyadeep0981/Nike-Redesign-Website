import React, { useState, useMemo } from 'react';
import { useCart } from './CartContext';
import { useLocation, Link } from 'react-router-dom';
import { FunnelIcon } from '@heroicons/react/24/solid';

import ProductCard from './ProductCard';
import ProductDetailModal from './ProductDetailModal';
import Notification from './Notification';
import { useWishlist } from './WishlistContext';
import Navbar from './Navbar';
import ShopMensSideNavbar from './ShopMensSideNavbar';

// --- ASSET IMPORTS for Jordan Lower Pants ---
import lowerpant1 from '../assets/jordan-lower/jordan-lower1.avif';
import lowerpant2 from '../assets/jordan-lower/jordan-lower2.avif';
import lowerpant3 from '../assets/jordan-lower/jordan-lower3.avif';
import lowerpant4 from '../assets/jordan-lower/jordan-lower4.avif';
import lowerpant5 from '../assets/jordan-lower/jordan-lower5.avif';
import lowerpant6 from '../assets/jordan-lower/jordan-lower6.avif';
import lowerpant7 from '../assets/jordan-lower/jordan-lower7.avif';
import lowerpant8 from '../assets/jordan-lower/jordan-lower8.avif';
import lowerpant9 from '../assets/jordan-lower/jordan-lower9.avif';
import lowerpant10 from '../assets/jordan-lower/jordan-lower10.avif';
import lowerpant11 from '../assets/jordan-lower/jordan-lower11.avif';
import lowerpant12 from '../assets/jordan-lower/jordan-lower12.avif';
import lowerpant13 from '../assets/jordan-lower/jordan-lower13.avif';
import lowerpant14 from '../assets/jordan-lower/jordan-lower14.avif';
import lowerpant15 from '../assets/jordan-lower/jordan-lower15.avif';
import lowerpant16 from '../assets/jordan-lower/jordan-lower16.avif';
import lowerpant17 from '../assets/jordan-lower/jordan-lower17.avif';
import lowerpant18 from '../assets/jordan-lower/jordan-lower18.avif';
import lowerpant19 from '../assets/jordan-lower/jordan-lower19.avif';
import lowerpant20 from '../assets/jordan-lower/jordan-lower20.avif';
import lowerpant21 from '../assets/jordan-lower/jordan-lower21.avif';
import lowerpant22 from '../assets/jordan-lower/jordan-lower22.avif';
import lowerpant23 from '../assets/jordan-lower/jordan-lower23.avif';
import lowerpant24 from '../assets/jordan-lower/jordan-lower24.avif';
import lowerpant25 from '../assets/jordan-lower/jordan-lower25.avif';
import lowerpant26 from '../assets/jordan-lower/jordan-lower26.avif';
import lowerpant27 from '../assets/jordan-lower/jordan-lower27.avif';
import lowerpant28 from '../assets/jordan-lower/jordan-lower28.avif';
import lowerpant29 from '../assets/jordan-lower/jordan-lower29.avif';
import lowerpant30 from '../assets/jordan-lower/jordan-lower30.avif';
import lowerpant31 from '../assets/jordan-lower/jordan-lower31.avif';
import lowerpant32 from '../assets/jordan-lower/jordan-lower32.avif';

// --- MOCK DATA for Jordan Lower Pants ---
export const jordanLowerPants = [
  {
    id: 'jlp1',
    name: 'Jordan Essentials Fleece Pants',
    description: 'Soft, comfortable fleece for everyday wear.',
    rating: 4.7,
    image_url: lowerpant1,
    price: 75,
    discount: 0,
    category: 'Casual Wear',
    colorName: ['Black', 'Red'],
    sizes: [
      { size: 'S', available: true },
      { size: 'M', available: true },
      { size: 'L', available: false },
      { size: 'XL', available: true },
    ],
  },
  {
    id: 'jlp2',
    name: 'Jordan Dri-FIT Sport Woven Pants',
    description: 'Lightweight and sweat-wicking for active days.',
    rating: 4.6,
    image_url: lowerpant2,
    price: 90,
    discount: 10,
    category: 'Sports',
    colorName: ['Grey', 'Black'],
    sizes: [
      { size: 'M', available: true },
      { size: 'L', available: true },
      { size: 'XL', available: true },
    ],
  },
  {
    id: 'jlp3',
    name: 'Jordan Flight MVP Fleece Pants',
    description: 'Premium comfort with iconic Jordan styling.',
    rating: 4.8,
    image_url: lowerpant3,
    price: 85,
    discount: 0,
    category: 'Lifestyle',
    colorName: ['Blue', 'White'],
    sizes: [
      { size: 'S', available: true },
      { size: 'M', available: false },
      { size: 'L', available: true },
    ],
  },
  // Dynamically generated pants
  ...Array.from({ length: 29 }, (_, i) => {
    const pantImages = [
      lowerpant1, lowerpant2, lowerpant3, lowerpant4,lowerpant5,lowerpant6,lowerpant7,lowerpant8,lowerpant9,lowerpant10,
      lowerpant11, lowerpant12, lowerpant13, lowerpant14, lowerpant15, lowerpant16,
      lowerpant17, lowerpant18, lowerpant19, lowerpant20, lowerpant21, lowerpant22,
      lowerpant23, lowerpant24, lowerpant25, lowerpant26, lowerpant27, lowerpant28,
      lowerpant29, lowerpant30, lowerpant31, lowerpant32
    ];
    const colorOptions = [['Red', 'White'], ['Black', 'Grey'], ['Blue', 'Black'], ['Green', 'Yellow']];
    const categoryOptions = ['Sports', 'Lifestyle', 'Training', 'Casual Wear'];

    return {
      id: `jlp${i + 5}`,
      name: `Jordan Statement Fleece Pant ${i + 1}`,
      description: 'Stylish and comfortable for all-day wear.',
      rating: parseFloat((4.3 + (i % 6) / 10).toFixed(1)),
      image_url: pantImages[i],
      price: 90 + (i * 5),
      discount: i % 3 === 0 ? 15 : 0,
      category: categoryOptions[i % categoryOptions.length],
      colorName: colorOptions[i % colorOptions.length],
      sizes: [
        { size: 'S', available: i % 2 !== 0 },
        { size: 'M', available: true },
        { size: 'L', available: true },
        { size: 'XL', available: true },
      ],
    };
  }),
];

const JordanLowerpant = () => {
  const pageTitle = "Jordan Lower Pants";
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

  const availableColors = useMemo(() => [...new Set(jordanLowerPants.flatMap(p => p.colorName || []))], []);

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
    return jordanLowerPants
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
                { name: 'Jordan Jackets', path: '/jordan-collection' },
                { name: 'Jordan Shoes', path: '/jordan-collection/shoes' },
                { name: 'Jordan Lowerpant', path: '/jordan-collection/lowerpants' },
                { name: 'Jordan T-Shirts', path: '/jordan-collection/tshirts' },
                { name: 'Jordan Bottles', path: '/jordan-collection/bottles' }, 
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

export default JordanLowerpant;