import React, { useState, useMemo } from 'react';
import { useCart } from './CartContext';
import { useLocation, Link } from 'react-router-dom';
import { FunnelIcon } from '@heroicons/react/24/solid';

import ProductCard from './ProductCard';
import ProductDetailModal from './ProductDetailModal';
import Notification from './Notification';
import Navbar from './Navbar';
import { useWishlist } from './WishlistContext';
import ShopMensSideNavbar from './ShopMensSideNavbar';

// --- ASSET IMPORTS ---
import mensTshirt1 from '../assets/mens-tshirt/mens-tshirt1.avif';
import mensTshirt2 from '../assets/mens-tshirt/mens-tshirt2.png';// Assuming this path
import mensTshirt3 from '../assets/mens-tshirt/mens-tshirt3.avif';
import mensTshirt4 from '../assets/mens-tshirt/mens-tshirt4.avif';
import mensTshirt5 from '../assets/mens-tshirt/mens-tshirt5.avif';
import mensTshirt6 from '../assets/mens-tshirt/mens-tshirt6.avif';
import mensTshirt7 from '../assets/mens-tshirt/mens-tshirt7.avif';
import mensTshirt8 from '../assets/mens-tshirt/mens-tshirt8.avif';
import mensTshirt9 from '../assets/mens-tshirt/mens-tshirt9.avif';
import mensTshirt10 from '../assets/mens-tshirt/mens-tshirt10.avif';
import mensTshirt11 from '../assets/mens-tshirt/mens-tshirt11.avif';
import mensTshirt12 from '../assets/mens-tshirt/mens-tshirt12.avif';
import mensTshirt13 from '../assets/mens-tshirt/mens-tshirt13.avif';
import mensTshirt14 from '../assets/mens-tshirt/mens-tshirt14.avif';
import mensTshirt15 from '../assets/mens-tshirt/mens-tshirt15.avif';
import mensTshirt16 from '../assets/mens-tshirt/mens-tshirt16.avif';
import mensTshirt17 from '../assets/mens-tshirt/mens-tshirt17.avif';
import mensTshirt18 from '../assets/mens-tshirt/mens-tshirt18.avif';
import mensTshirt19 from '../assets/mens-tshirt/mens-tshirt19.avif';
import mensTshirt20 from '../assets/mens-tshirt/mens-tshirt20.avif';
import mensTshirt21 from '../assets/mens-tshirt/mens-tshirt21.avif';
import mensTshirt22 from '../assets/mens-tshirt/mens-tshirt22.avif';
import mensTshirt23 from '../assets/mens-tshirt/mens-tshirt23.avif';
import mensTshirt24 from '../assets/mens-tshirt/mens-tshirt24.avif';
import mensTshirt25 from '../assets/mens-tshirt/mens-tshirt25.avif';
import mensTshirt26 from '../assets/mens-tshirt/mens-tshirt26.avif';
import mensTshirt27 from '../assets/mens-tshirt/mens-tshirt27.avif';


// --- MOCK DATA for Men's T-Shirts ---
export const tshirtProducts = [
  {
    id: 'tshirt1',
    name: 'Nike Sportswear T-Shirt',
    description: 'Comfortable cotton t-shirt for everyday wear.',
    rating: 4.5,
    color: 'text-gray-800',
    image_url: mensTshirt1,
    price: 35,
    discount: 0,
    category: 'T-Shirts',
    colorName: ['Black', 'White'],
    sizes: [
      { size: 'S', available: true },
      { size: 'M', available: true },
      { size: 'L', available: true },
      { size: 'XL', available: false },
    ],
  },
  {
    id: 'tshirt2',
    name: 'Nike Training T-Shirt',
    description: 'Comfortable and breathable t-shirt for training.',
    rating: 4.2,
    color: 'text-blue-800',
    image_url: mensTshirt2,
    price: 40,
    discount: 10,
    category: 'T-Shirts',
    colorName: ['Blue', 'Gray'],
    sizes: [
      { size: 'S', available: true },
      { size: 'M', available: true },
      { size: 'L', available: false },
    ],
  },
  {
    id: 'tshirt3',
    name: 'Nike Dri-FIT T-Shirt',
    description: 'Sweat-wicking t-shirt for high-intensity workouts.',
    rating: 4.8,
    color: 'text-green-600',
    image_url: mensTshirt3,
    price: 45,
    discount: 5,
    category: 'T-Shirts',
    colorName: ['Green', 'Black'],
    sizes: [
      { size: 'S', available: true },
      { size: 'M', available: true },
      { size: 'L', available: true },
      { size: 'XL', available: true },
    ],
  },
  {
    id: 'tshirt4',
    name: 'Nike SB Logo T-Shirt',
    description: 'Classic skate t-shirt with a bold logo.',
    rating: 4.6,
    color: 'text-red-600',
    image_url: mensTshirt4,
    price: 38,
    discount: 0,
    category: 'T-Shirts',
    colorName: ['Red', 'White'],
    sizes: [
      { size: 'M', available: true },
      { size: 'L', available: true },
      { size: 'XL', available: false },
    ],
  },
  {
    id: 'tshirt5',
    name: 'Nike Pro Long-Sleeve',
    description: 'A compression layer for cool-weather training.',
    rating: 4.7,
    color: 'text-gray-500',
    image_url: mensTshirt5,
    price: 50,
    discount: 15,
    category: 'T-Shirts',
    colorName: ['Gray', 'Black'],
    sizes: [
      { size: 'S', available: true },
      { size: 'M', available: true },
      { size: 'L', available: true },
    ],
  },
  {
    id: 'tshirt6',
    name: 'Nike Sportswear Club Tee',
    description: 'An everyday tee with a classic embroidered logo.',
    rating: 4.4,
    color: 'text-yellow-500',
    image_url: mensTshirt6,
    price: 30,
    discount: 0,
    category: 'T-Shirts',
    colorName: ['Yellow', 'White'],
    sizes: [
      { size: 'S', available: false },
      { size: 'M', available: true },
      { size: 'L', available: true },
    ],
  },
  {
    id: 'tshirt7',
    name: 'Nike Jordan Flight Tee',
    description: 'Iconic style with a comfortable feel.',
    rating: 4.8,
    color: 'text-black',
    image_url: mensTshirt7,
    price: 42,
    discount: 0,
    category: 'T-Shirts',
    colorName: ['Black', 'Red'],
    sizes: [
      { size: 'S', available: true },
      { size: 'M', available: true },
      { size: 'L', available: true },
    ],
  },
  {
    id: 'tshirt8',
    name: 'Nike ACG "Crater" Tee',
    description: 'Made with sustainable materials for outdoor adventures.',
    rating: 4.6,
    color: 'text-purple-600',
    image_url: mensTshirt8,
    price: 55,
    discount: 10,
    category: 'T-Shirts',
    colorName: ['Purple', 'Orange'],
    sizes: [
      { size: 'M', available: true },
      { size: 'L', available: true },
      { size: 'XL', available: true },
    ],
  },
  {
    id: 'tshirt9',
    name: 'Nike Sportswear Premium',
    description: 'Heavyweight cotton for a premium feel.',
    rating: 4.9,
    color: 'text-indigo-700',
    image_url: mensTshirt9,
    price: 60,
    discount: 0,
    category: 'T-Shirts',
    colorName: ['Indigo', 'White'],
    sizes: [
      { size: 'S', available: true },
      { size: 'M', available: true },
      { size: 'L', available: false },
    ],
  },
  {
    id: 'tshirt10',
    name: 'Nike Dri-FIT ADV TechKnit',
    description: 'Engineered for performance with advanced cooling.',
    rating: 4.9,
    color: 'text-teal-500',
    image_url: mensTshirt10,
    price: 75,
    discount: 20,
    category: 'T-Shirts',
    colorName: ['Teal', 'Black'],
    sizes: [
      { size: 'S', available: true },
      { size: 'M', available: true },
      { size: 'L', available: true },
    ],
  },
  {
    id: 'tshirt11',
    name: 'Nike SB Graphic Tee',
    description: 'Skate-ready comfort with a unique graphic.',
    rating: 4.5,
    color: 'text-pink-500',
    image_url: mensTshirt11,
    price: 40,
    discount: 5,
    category: 'T-Shirts',
    colorName: ['Pink', 'Black'],
    sizes: [
      { size: 'M', available: true },
      { size: 'L', available: true },
    ],
  },
  {
    id: 'tshirt12',
    name: 'Nike Pro Dri-FIT Tight Fit',
    description: 'A stretchy, supportive layer for any workout.',
    rating: 4.7,
    color: 'text-gray-700',
    image_url: mensTshirt12,
    price: 48,
    discount: 0,
    category: 'T-Shirts',
    colorName: ['Charcoal', 'White'],
    sizes: [
      { size: 'S', available: true },
      { size: 'M', available: true },
      { size: 'L', available: true },
      { size: 'XL', available: true },
    ],
  },
  { id: 'tshirt13', name: 'Nike Sportswear Just Do It', description: 'Classic slogan tee.', rating: 4.3, color: 'text-blue-500', image_url: mensTshirt13, price: 32, discount: 0, category: 'T-Shirts', colorName: ['Blue', 'White'], sizes: [{ size: 'M', available: true }, { size: 'L', available: true }] },
  { id: 'tshirt14', name: 'Nike Yoga Dri-FIT Tee', description: 'Soft and comfortable for your practice.', rating: 4.6, color: 'text-green-400', image_url: mensTshirt14, price: 50, discount: 10, category: 'T-Shirts', colorName: ['Mint', 'Gray'], sizes: [{ size: 'S', available: true }, { size: 'M', available: true }, { size: 'L', available: true }] },
  { id: 'tshirt15', name: 'Nike Running Division Tee', description: 'Lightweight and reflective for runs.', rating: 4.8, color: 'text-orange-500', image_url: mensTshirt15, price: 65, discount: 15, category: 'T-Shirts', colorName: ['Orange', 'Black'], sizes: [{ size: 'S', available: true }, { size: 'M', available: true }] },
  { id: 'tshirt16', name: 'Nike College (Team) Tee', description: 'Show your team spirit.', rating: 4.5, color: 'text-red-700', image_url: mensTshirt16, price: 40, discount: 0, category: 'T-Shirts', colorName: ['Team Red', 'White'], sizes: [{ size: 'L', available: true }, { size: 'XL', available: true }] },
  { id: 'tshirt17', name: 'Nike Sportswear Air Tee', description: 'Celebrating Nike Air heritage.', rating: 4.4, color: 'text-yellow-400', image_url: mensTshirt17, price: 38, discount: 5, category: 'T-Shirts', colorName: ['Gold', 'Black'], sizes: [{ size: 'S', available: false }, { size: 'M', available: true }, { size: 'L', available: true }] },
  { id: 'tshirt18', name: 'Nike Pro Warm Long-Sleeve', description: 'Insulated for warmth during training.', rating: 4.7, color: 'text-gray-800', image_url: mensTshirt18, price: 70, discount: 0, category: 'T-Shirts', colorName: ['Dark Gray', 'Black'], sizes: [{ size: 'M', available: true }, { size: 'L', available: true }, { size: 'XL', available: true }] },
  { id: 'tshirt19', name: 'Nike SB Striped Tee', description: 'Classic stripes for a skate-inspired look.', rating: 4.5, color: 'text-blue-400', image_url: mensTshirt19, price: 45, discount: 10, category: 'T-Shirts', colorName: ['Blue/White', 'Black/Gray'], sizes: [{ size: 'S', available: true }, { size: 'M', available: true }] },
  { id: 'tshirt20', name: 'Nike Dri-FIT Miler Running Top', description: 'Breathable comfort for your miles.', rating: 4.6, color: 'text-lime-500', image_url: mensTshirt20, price: 40, discount: 0, category: 'T-Shirts', colorName: ['Lime', 'Black'], sizes: [{ size: 'S', available: true }, { size: 'M', available: true }, { size: 'L', available: true }] },
  { id: 'tshirt21', name: 'Nike Sportswear Worldwide Tee', description: 'A tee celebrating global sport.', rating: 4.4, color: 'text-white', image_url: mensTshirt21, price: 35, discount: 0, category: 'T-Shirts', colorName: ['White', 'Black'], sizes: [{ size: 'M', available: true }, { size: 'L', available: true }] },
  { id: 'tshirt22', name: 'Nike ACG "Trail" Long-Sleeve', description: 'Durable and ready for the trail.', rating: 4.7, color: 'text-brown-500', image_url: mensTshirt22, price: 60, discount: 5, category: 'T-Shirts', colorName: ['Brown', 'Green'], sizes: [{ size: 'L', available: true }, { size: 'XL', available: true }] },
  { id: 'tshirt23', name: 'Nike Pro Slim Fit Tee', description: 'A streamlined fit for focused workouts.', rating: 4.6, color: 'text-cyan-500', image_url: mensTshirt23, price: 42, discount: 0, category: 'T-Shirts', colorName: ['Cyan', 'White'], sizes: [{ size: 'S', available: true }, { size: 'M', available: true }] },
  { id: 'tshirt24', name: 'Nike Sportswear Futura Tee', description: 'The classic Nike logo tee.', rating: 4.5, color: 'text-gray-400', image_url: mensTshirt24, price: 30, discount: 0, category: 'T-Shirts', colorName: ['Heather Gray', 'Navy'], sizes: [{ size: 'S', available: true }, { size: 'M', available: true }, { size: 'L', available: true }, { size: 'XL', available: true }] },
  { id: 'tshirt25', name: 'Nike Dri-FIT Legend Tee', description: 'A versatile training staple.', rating: 4.8, color: 'text-red-500', image_url: mensTshirt25, price: 35, discount: 10, category: 'T-Shirts', colorName: ['Red', 'Black'], sizes: [{ size: 'M', available: true }, { size: 'L', available: true }] },
  { id: 'tshirt26', name: 'Nike SB Pocket Tee', description: 'A functional pocket on a classic tee.', rating: 4.5, color: 'text-green-700', image_url: mensTshirt26, price: 45, discount: 0, category: 'T-Shirts', colorName: ['Forest Green', 'Khaki'], sizes: [{ size: 'S', available: true }, { size: 'L', available: true }] },
  { id: 'tshirt27', name: 'Nike Sportswear Swoosh League', description: 'A tee for the love of the Swoosh.', rating: 4.6, color: 'text-orange-400', image_url: mensTshirt27, price: 38, discount: 0, category: 'T-Shirts', colorName: ['Orange', 'White'], sizes: [{ size: 'M', available: true }, { size: 'L', available: true }, { size: 'XL', available: false }] },
];

const MensTshirts = () => {
  const pageTitle = "Men's T-Shirts";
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

  const availableColors = useMemo(() => [
    'Black',
    'White',
    'Blue',
    'Red',
    'Green',
    'Gray',
    'Yellow',
    'Purple',
    'Pink',
    'Orange',
    'Brown'
  ], []);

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
    return tshirtProducts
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
          <ShopMensSideNavbar filters={filters} onFilterChange={handleFilterChange} onClearFilters={clearFilters} availableColors={availableColors} showCategoryFilter={false} />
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
                  <li key={item}><Link to={path} className={`font-semibold transition-colors pb-1 border-b-2 ${isActive ? 'text-blue-600 border-blue-500' : 'text-gray-700 border-transparent hover:text-blue-600 hover:border-blue-500'}`}>{item}</Link></li>
                );
              })}
            </ul>
          </nav>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} onCardClick={() => setSelectedProduct(product)} onAddToCart={handleAddToCart} isInWishlist={isInWishlist(product.id)} />
            ))}
          </div>
        </main >
      </div>
      <ProductDetailModal product={selectedProduct} onClose={() => setSelectedProduct(null)} onAddToCart={handleAddToCart} />
    </div>
  );
};

export default MensTshirts;