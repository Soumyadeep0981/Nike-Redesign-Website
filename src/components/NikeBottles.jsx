/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';
import ProductCard from './ProductCard';
import ShopMensSideNavbar from './ShopMensSideNavbar';
import ProductDetailModal from './ProductDetailModal';
import Notification from './Notification';
import Navbar from './Navbar';
import { ArrowUpIcon, FunnelIcon } from '@heroicons/react/24/solid';
import { useCart } from './CartContext';
import { useLocation,Link } from 'react-router-dom';
import { useWishlist } from './WishlistContext';

// --- ASSET IMPORTS for Nike Bottles (assuming these assets exist in src/assets/bottles/) ---
import bottle1 from '../assets/bottles/nike-bottle1.webp';
import bottle2 from '../assets/bottles/nike-bottle2.webp';
import bottle3 from '../assets/bottles/nike-bottle3.webp';
import bottle4 from '../assets/bottles/nike-bottle4.webp';
import bottle5 from '../assets/bottles/nike-bottle5.webp';
import bottle6 from '../assets/bottles/nike-bottle6.webp';
import bottle7 from '../assets/bottles/nike-bottle7.webp';
import bottle8 from '../assets/bottles/nike-bottle8.webp';
import bottle9 from '../assets/bottles/nike-bottle9.webp';
import bottle10 from '../assets/bottles/nike-bottle10.webp';
import bottle11 from '../assets/bottles/nike-bottle11.webp';
import bottle12 from '../assets/bottles/nike-bottle12.webp';
import bottle13 from '../assets/bottles/nike-bottle13.webp';
import bottle14 from '../assets/bottles/nike-bottle14.webp';
import bottle15 from '../assets/bottles/nike-bottle15.webp';
import bottle16 from '../assets/bottles/nike-bottle16.webp';
import bottle17 from '../assets/bottles/nike-bottle17.webp';
import bottle18 from '../assets/bottles/nike-bottle18.webp';
import bottle19 from '../assets/bottles/nike-bottle19.webp';
import bottle20 from '../assets/bottles/nike-bottle20.webp';
import bottle21 from '../assets/bottles/nike-bottle21.webp';
import bottle22 from '../assets/bottles/nike-bottle22.webp';
import bottle23 from '../assets/bottles/nike-bottle23.webp';
import bottle24 from '../assets/bottles/nike-bottle24.webp';
import bottle25 from '../assets/bottles/nike-bottle25.webp';
import bottle26 from '../assets/bottles/nike-bottle26.webp';
import bottle27 from '../assets/bottles/nike-bottle27.webp';

// --- MOCK DATA for Nike Bottles ---
export const bottleProducts = [
  {
    id: 'bottle1',
    name: 'Nike HyperCharge Straw Bottle',
    description: '24 oz bottle with a detachable straw for easy sipping.',
    rating: 4.7,
    image_url: bottle1,
    price: 25,
    discount: 0,
    category: 'Water Bottle',
    colorName: ['Black', 'White'],
    sizes: [],
  },
  {
    id: 'bottle2',
    name: 'Nike Fuel Jug',
    description: '64 oz jug to keep you hydrated through your toughest workouts.',
    rating: 4.8,
    image_url: bottle2,
    price: 35,
    discount: 5,
    category: 'Water Bottle',
    colorName: ['Gray', 'Black'],
    sizes: [],
  },
  {
    id: 'bottle3',
    name: 'Nike Recharge Squeeze Bottle',
    description: '20 oz squeeze bottle for quick and easy hydration on the move.',
    rating: 4.5,
    image_url: bottle3,
    price: 15,
    discount: 0,
    category: 'Water Bottle',
    colorName: ['Clear', 'Red'],
    sizes: [],
  },
  {
    id: 'bottle4',
    name: 'Nike Stainless Steel Bottle',
    description: '32 oz insulated stainless steel bottle to keep your drinks cold.',
    rating: 4.9,
    image_url: bottle4,
    price: 40,
    discount: 10,
    category: 'Water Bottle',
    colorName: ['Silver', 'Black'],
    sizes: [],
  },
  {
    id: 'bottle5',
    name: 'Nike Flow Water Bottle',
    description: 'Easy-grip design for comfortable carrying.',
    rating: 4.6,
    image_url: bottle5,
    price: 20,
    discount: 0,
    category: 'Water Bottle',
    colorName: ['Black', 'Gray'],
    sizes: [],
  },
  {
    id: 'bottle6',
    name: 'Nike Sport Water Bottle',
    description: 'Classic sport bottle with a convenient push-pull spout.',
    rating: 4.4,
    image_url: bottle6,
    price: 12,
    discount: 0,
    category: 'Water Bottle',
    colorName: ['White', 'Black'],
    sizes: [],
  },
  {
    id: 'bottle7',
    name: 'Nike Hydration Bottle',
    description: 'Durable and leak-proof for all your adventures.',
    rating: 4.7,
    image_url: bottle7,
    price: 28,
    discount: 0,
    category: 'Water Bottle',
    colorName: ['Blue', 'Black'],
    sizes: [],
  },
  {
    id: 'bottle8',
    name: 'Nike Twist Bottle',
    description: 'Innovative twist-cap design for quick access.',
    rating: 4.5,
    image_url: bottle8,
    price: 18,
    discount: 0,
    category: 'Water Bottle',
    colorName: ['Orange', 'Black'],
    sizes: [],
  },
  {
    id: 'bottle9',
    name: 'Nike Big Mouth Water Bottle',
    description: 'Wide mouth for easy filling and cleaning.',
    rating: 4.3,
    image_url: bottle9,
    price: 10,
    discount: 0,
    category: 'Water Bottle',
    colorName: ['Green', 'White'],
    sizes: [],
  },
  {
    id: 'bottle10',
    name: 'Nike Insulated Bottle',
    description: 'Keeps drinks cold for hours, perfect for hot days.',
    rating: 4.8,
    image_url: bottle10,
    price: 45,
    discount: 10,
    category: 'Water Bottle',
    colorName: ['Red', 'Black'],
    sizes: [],
  },
  {
    id: 'bottle11',
    name: 'Nike Soft Flask',
    description: 'Collapsible and lightweight for trail running.',
    rating: 4.6,
    image_url: bottle11,
    price: 22,
    discount: 0,
    category: 'Water Bottle',
    colorName: ['Clear', 'Blue'],
    sizes: [],
  },
  {
    id: 'bottle12',
    name: 'Nike Metal Water Bottle',
    description: 'Sleek and durable metal construction.',
    rating: 4.7,
    image_url: bottle12,
    price: 30,
    discount: 5,
    category: 'Water Bottle',
    colorName: ['Silver', 'Blue'],
    sizes: [],
  },
  {
    id: 'bottle13',
    name: 'Nike Grip Bottle',
    description: 'Textured grip for secure handling during activity.',
    rating: 4.5,
    image_url: bottle13,
    price: 17,
    discount: 0,
    category: 'Water Bottle',
    colorName: ['Black', 'Yellow'],
    sizes: [],
  },
  {
    id: 'bottle14',
    name: 'Nike Wide Mouth Chug Bottle',
    description: 'Designed for quick, high-volume hydration.',
    rating: 4.8,
    image_url: bottle14,
    price: 26,
    discount: 0,
    category: 'Water Bottle',
    colorName: ['Pink', 'Black'],
    sizes: [],
  },
  {
    id: 'bottle15',
    name: 'Nike Sport Cap Bottle',
    description: 'Classic design with a convenient sport cap.',
    rating: 4.4,
    image_url: bottle15,
    price: 14,
    discount: 0,
    category: 'Water Bottle',
    colorName: ['Green', 'White'],
    sizes: [],
  },
  {
    id: 'bottle16',
    name: 'Nike Hyperfuel Bottle',
    description: 'Squeezable design for fast hydration.',
    rating: 4.7,
    image_url: bottle16,
    price: 19,
    discount: 0,
    category: 'Water Bottle',
    colorName: ['Blue', 'Orange'],
    sizes: [],
  },
  {
    id: 'bottle17',
    name: 'Nike TR Hypercharge Straw Bottle',
    description: 'Durable and easy to clean with a straw.',
    rating: 4.9,
    image_url: bottle17,
    price: 27,
    discount: 5,
    category: 'Water Bottle',
    colorName: ['Black', 'Green'],
    sizes: [],
  },
  // Adding more bottles up to 27 with generic data
  // You can customize these details as needed
  // ... (additional bottles would follow this pattern)
  {
    id: 'bottle18',
    name: 'Nike Big Mouth Bottle',
    description: 'Easy to grip and hold, with a wide opening.',
    rating: 4.6,
    image_url: bottle18,
    price: 15,
    discount: 0,
    category: 'Water Bottle',
    colorName: ['Black', 'White'],
    sizes: [],
  },
  {
    id: 'bottle19',
    name: 'Nike Renew Recharge Bottle',
    description: 'Made with sustainable materials.',
    rating: 4.8,
    image_url: bottle19,
    price: 24,
    discount: 0,
    category: 'Water Bottle',
    colorName: ['Clear', 'Black'],
    sizes: [],
  },
  {
    id: 'bottle20',
    name: 'Nike TR Renew Recharge Chug',
    description: 'Chug-style lid for quick hydration.',
    rating: 4.7,
    image_url: bottle20,
    price: 28,
    discount: 5,
    category: 'Water Bottle',
    colorName: ['Clear', 'Gray'],
    sizes: [],
  },
  {
    id: 'bottle21',
    name: 'Nike Hypercharge Graphic Bottle',
    description: 'Ergonomic design with a bold graphic.',
    rating: 4.5,
    image_url: bottle21,
    price: 21,
    discount: 0,
    category: 'Water Bottle',
    colorName: ['White', 'Black'],
    sizes: [],
  },
  {
    id: 'bottle22',
    name: 'Nike Hypercharge Twist Top',
    description: 'Twist-off top for easy filling and cleaning.',
    rating: 4.6,
    image_url: bottle22,
    price: 23,
    discount: 0,
    category: 'Water Bottle',
    colorName: ['White', 'Blue'],
    sizes: [],
  },
  {
    id: 'bottle23',
    name: 'Nike Recharge Stainless Steel',
    description: 'Insulated to keep your drinks at the right temperature.',
    rating: 4.9,
    image_url: bottle23,
    price: 38,
    discount: 10,
    category: 'Water Bottle',
    colorName: ['Maroon', 'Silver'],
    sizes: [],
  },
  {
    id: 'bottle24',
    name: 'Nike Core Flow Bottle',
    description: 'Classic design for everyday hydration.',
    rating: 4.4,
    image_url: bottle24,
    price: 16,
    discount: 0,
    category: 'Water Bottle',
    colorName: ['Blue', 'White'],
    sizes: [],
  },
  {
    id: 'bottle25',
    name: 'Nike SS Hypercharge Straw',
    description: 'Stainless steel bottle with a convenient straw lid.',
    rating: 4.8,
    image_url: bottle25,
    price: 42,
    discount: 0,
    category: 'Water Bottle',
    colorName: ['Blue', 'White'],
    sizes: [],
  },
  {
    id: 'bottle26',
    name: 'Nike SS Recharge Straw',
    description: 'Durable stainless steel with a flip-up straw.',
    rating: 4.7,
    image_url: bottle26,
    price: 40,
    discount: 5,
    category: 'Water Bottle',
    colorName: ['Black', 'Red'],
    sizes: [],
  },
  {
    id: 'bottle27',
    name: 'Nike Sport Bottle Red',
    description: 'Ergonomic design for athletes on the go.',
    rating: 4.6,
    image_url: bottle27,
    price: 20,
    discount: 0,
    category: 'Water Bottle',
    colorName: ['Red', 'Black'],
    sizes: [],
  },
];

const NikeBottles = () => {
  const { addToCart } = useCart();
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [notification, setNotification] = useState({ show: false, message: '' });
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const location = useLocation();
  const { isInWishlist } = useWishlist();
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('default');
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const [filters, setFilters] = useState({
    discount: null,
    category: [],
    colour: [],
    priceRange: null,
  });

  const isFilterActive = filters.discount || filters.category.length > 0 || filters.colour.length > 0 || filters.priceRange;

  const availableColors = [...new Set(bottleProducts.flatMap(p => p.colorName))];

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
    setFilters({ discount: null, category: [], colour: [], priceRange: null });
    setSortBy('default');
  };

  const filteredProducts = bottleProducts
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
    <>
      <Notification message={notification.message} show={notification.show} />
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
      <div className={`flex ${isSearchOpen ? 'pt-0' : 'pt-16'}`}>
        {isFilterOpen && <div className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden" onClick={() => setIsFilterOpen(false)}></div>}
        <div className={`fixed top-16 left-0 h-[calc(100%-4rem)] w-72 bg-white z-40 transform ${isFilterOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out lg:sticky lg:h-[calc(100vh-4rem)] lg:overflow-y-auto lg:translate-x-0 lg:w-72 lg:flex-shrink-0 lg:bg-transparent scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100 text-base`}>
          <ShopMensSideNavbar filters={filters} onFilterChange={handleFilterChange} onClearFilters={clearFilters} availableColors={availableColors} />
        </div>
        <main className="flex-1 p-4 sm:p-6 md:p-10 bg-gray-100">
          <div className="flex justify-between items-center mb-6 md:mb-10">
            <h1 className="text-2xl mt-11 sm:text-4xl font-extrabold text-gray-900 border-l-4 border-blue-500 pl-4">Nike Water Bottles</h1>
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
      <ProductDetailModal product={selectedProduct} onClose={() => setSelectedProduct(null)} onAddToCart={handleAddToCart} />
    </>
  );
};

export default NikeBottles;