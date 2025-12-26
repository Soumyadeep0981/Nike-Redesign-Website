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


// --- ASSET IMPORTS for Jordan Bottles (assuming these assets exist) ---
import jordanBottle1 from '../assets/jordan-bottles/jordan-bottle1.png';
import jordanBottle2 from '../assets/jordan-bottles/jordan-bottle2.png';
import jordanBottle3 from '../assets/jordan-bottles/jordan-bottle3.png';
import jordanBottle4 from '../assets/jordan-bottles/jordan-bottle4.png';
import jordanBottle5 from '../assets/jordan-bottles/jordan-bottle5.png';
import jordanBottle6 from '../assets/jordan-bottles/jordan-bottle6.png';
import jordanBottle7 from '../assets/jordan-bottles/jordan-bottle7.png';
import jordanBottle8 from '../assets/jordan-bottles/jordan-bottle8.png';
import jordanBottle9 from '../assets/jordan-bottles/jordan-bottle9.png';
import jordanBottle10 from '../assets/jordan-bottles/jordan-bottle10.png';

// --- MOCK DATA for Jordan Bottles ---
export const jordanBottleProducts = [
  {
    id: 'jb1',
    name: 'Jordan HyperCharge Straw Bottle',
    description: '24 oz bottle with iconic Jumpman logo.',
    rating: 4.8,
    image_url: jordanBottle1,
    price: 30,
    discount: 0,
    category: 'Water Bottle',
    colorName: ['Black', 'Red'],
    sizes: [],
  },
  {
    id: 'jb2',
    name: 'Jordan Fuel Jug',
    description: '64 oz capacity to keep you hydrated all day.',
    rating: 4.9,
    image_url: jordanBottle2,
    price: 40,
    discount: 10,
    category: 'Water Bottle',
    colorName: ['Gray', 'Black'],
    sizes: [],
  },
  {
    id: 'jb3',
    name: 'Jordan Squeeze Bottle',
    description: 'Easy to use during intense workouts.',
    rating: 4.6,
    image_url: jordanBottle3,
    price: 20,
    discount: 0,
    category: 'Water Bottle',
    colorName: ['Clear', 'Red'],
    sizes: [],
  },
  {
    id: 'jb4',
    name: 'Jordan Stainless Steel Bottle',
    description: 'Insulated to keep your drinks cold.',
    rating: 4.9,
    image_url: jordanBottle4,
    price: 45,
    discount: 0,
    category: 'Water Bottle',
    colorName: ['Silver', 'Black'],
    sizes: [],
  },
  {
    id: 'jb5',
    name: 'Jordan Flow Water Bottle',
    description: 'Ergonomic design for a comfortable grip.',
    rating: 4.7,
    image_url: jordanBottle5,
    price: 25,
    discount: 5,
    category: 'Water Bottle',
    colorName: ['Blue', 'White'],
    sizes: [],
  },
  {
    id: 'jb6',
    name: 'Jordan Sport Drip Bottle',
    description: 'Leak-proof valve for quick hydration.',
    rating: 4.5,
    image_url: jordanBottle6,
    price: 22,
    discount: 0,
    category: 'Water Bottle',
    colorName: ['Red', 'White'],
    sizes: [],
  },
  {
    id: 'jb7',
    name: 'Jordan Legacy Water Bottle',
    description: 'Durable design with a classic look.',
    rating: 4.6,
    image_url: jordanBottle7,
    price: 28,
    discount: 0,
    category: 'Water Bottle',
    colorName: ['Gray', 'White'],
    sizes: [],
  },
  {
    id: 'jb8',
    name: 'Jordan Pivot Bottle',
    description: 'Ergonomic shape with a textured grip.',
    rating: 4.7,
    image_url: jordanBottle8,
    price: 32,
    discount: 10,
    category: 'Water Bottle',
    colorName: ['Black', 'Gold'],
    sizes: [],
  },
  {
    id: 'jb9',
    name: 'Jordan TR Hypercharge Bottle',
    description: '32 oz capacity for serious athletes.',
    rating: 4.8,
    image_url: jordanBottle9,
    price: 38,
    discount: 0,
    category: 'Water Bottle',
    colorName: ['Pink', 'Black'],
    sizes: [],
  },
  {
    id: 'jb10',
    name: 'Jordan Playful Graphic Bottle',
    description: 'Fun design meets serious hydration.',
    rating: 4.5,
    image_url: jordanBottle10,
    price: 24,
    discount: 0,
    category: 'Water Bottle',
    colorName: ['Cyan', 'Black'],
    sizes: [],
  },
];

const JordanBottle = () => {
  const pageTitle = "Jordan Bottles";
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

  const _availableColors = useMemo(() => [...new Set(jordanBottleProducts.flatMap(p => p.colorName || []))], []);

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
    return jordanBottleProducts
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
          <ShopMensSideNavbar
            filters={filters}
            onFilterChange={handleFilterChange}
            onClearFilters={clearFilters}
            showCategoryFilter={false}
          />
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

export default JordanBottle;