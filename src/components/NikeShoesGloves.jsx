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


// --- ASSET IMPORTS for Nike Footballer Shoes ---
import ftshoe1 from '../assets/shoes-gloves/nike-ftshoe1.avif';
import ftshoe2 from '../assets/shoes-gloves/nike-ftshoe2.avif';
import ftshoe3 from '../assets/shoes-gloves/nike-ftshoe3.avif';
import ftshoe4 from '../assets/shoes-gloves/nike-ftshoe4.avif';
import ftshoe5 from '../assets/shoes-gloves/nike-ftshoe5.avif';
import ftshoe6 from '../assets/shoes-gloves/nike-ftshoe6.avif';
import ftshoe7 from '../assets/shoes-gloves/nike-ftshoe7.avif';
import ftshoe8 from '../assets/shoes-gloves/nike-ftshoe8.avif';
import ftshoe9 from '../assets/shoes-gloves/nike-ftshoe9.avif';
import ftshoe10 from '../assets/shoes-gloves/nike-ftshoe10.avif';
import ftshoe11 from '../assets/shoes-gloves/nike-ftshoe11.avif';
import ftshoe12 from '../assets/shoes-gloves/nike-ftshoe12.avif';
import ftshoe13 from '../assets/shoes-gloves/nike-ftshoe13.avif';
import ftshoe14 from '../assets/shoes-gloves/nike-ftshoe14.avif';
import ftshoe15 from '../assets/shoes-gloves/nike-ftshoe15.avif';
import ftshoe16 from '../assets/shoes-gloves/nike-ftshoe16.avif';
import ftshoe17 from '../assets/shoes-gloves/nike-ftshoe17.avif';
import ftshoe18 from '../assets/shoes-gloves/nike-ftshoe18.avif';
import ftshoe19 from '../assets/shoes-gloves/nike-ftshoe19.avif';
import ftshoe20 from '../assets/shoes-gloves/nike-ftshoe20.avif';
import ftshoe21 from '../assets/shoes-gloves/nike-ftshoe21.avif';
import ftshoe22 from '../assets/shoes-gloves/nike-ftshoe22.avif';
import ftshoe23 from '../assets/shoes-gloves/nike-ftshoe23.avif';
import ftshoe24 from '../assets/shoes-gloves/nike-ftshoe24.avif';
import ftshoe25 from '../assets/shoes-gloves/nike-ftshoe25.avif';
import ftshoe26 from '../assets/shoes-gloves/nike-ftshoe26.avif';
import ftshoe27 from '../assets/shoes-gloves/nike-ftshoe27.avif';

// --- ASSET IMPORTS for Nike Goalkeeper Gloves ---
import gloves1 from '../assets/shoes-gloves/nike-gloves1.avif';
import gloves2 from '../assets/shoes-gloves/nike-gloves2.avif';
import gloves3 from '../assets/shoes-gloves/nike-gloves3.avif';
import gloves4 from '../assets/shoes-gloves/nike-gloves4.avif';
import gloves5 from '../assets/shoes-gloves/nike-gloves5.webp';
import gloves6 from '../assets/shoes-gloves/nike-gloves6.webp';
import gloves7 from '../assets/shoes-gloves/nike-gloves7.webp';
import gloves8 from '../assets/shoes-gloves/nike-gloves8.webp';
import gloves9 from '../assets/shoes-gloves/nike-gloves9.webp';
// eslint-disable-next-line no-unused-vars
import gloves10 from '../assets/shoes-gloves/nike-gloves10.webp';

// --- MOCK DATA for Nike Footballer Shoes and Gloves ---
export const shoeGloveProducts = [
  // Football Shoes
  {
    id: 'footballshoe1',
    name: 'Nike Mercurial Superfly 9 Elite FG',
    description: 'Explosive speed for the pitch.',
    rating: 4.9,
    image_url: ftshoe1,
    price: 275,
    discount: 0,
    category: 'Football Shoes',
    colorName: ['Red', 'Black'],
    sizes: [{ size: 8, available: true }, { size: 9, available: true }, { size: 10, available: true }],
  },
  {
    id: 'footballshoe2',
    name: 'Nike Phantom GX Elite FG',
    description: 'Precision and control for creative playmakers.',
    rating: 4.8,
    image_url: ftshoe2,
    price: 250,
    discount: 10,
    category: 'Football Shoes',
    colorName: ['Blue', 'White'],
    sizes: [{ size: 7, available: true }, { size: 8, available: true }, { size: 9, available: false }],
  },
  {
    id: 'footballshoe3',
    name: 'Nike Tiempo Legend 10 Elite FG',
    description: 'Soft touch and legendary comfort.',
    rating: 4.7,
    image_url: ftshoe3,
    price: 220,
    discount: 5,
    category: 'Football Shoes',
    colorName: ['White', 'Gold'],
    sizes: [{ size: 9, available: true }, { size: 10, available: true }, { size: 11, available: true }],
  },
  // Add more shoes from ftshoe4 to ftshoe27
  ...Array.from({ length: 24 }, (_, i) => ({
    id: `footballshoe${i + 4}`,
    name: `Nike Football Shoe ${i + 4}`,
    description: 'High-performance football footwear.',
    rating: 4.5 + (i % 5) / 10, // Randomize rating slightly
    image_url: [ftshoe4, ftshoe5, ftshoe6, ftshoe7, ftshoe8, ftshoe9, ftshoe10, ftshoe11, ftshoe12, ftshoe13, ftshoe14, ftshoe15, ftshoe16, ftshoe17, ftshoe18, ftshoe19, ftshoe20, ftshoe21, ftshoe22, ftshoe23, ftshoe24, ftshoe25, ftshoe26, ftshoe27][i],
    price: 180 + (i * 5),
    discount: i % 4 === 0 ? 10 : 0, // Add discount to every 4th item
    category: 'Football Shoes',
    colorName: [['Black', 'Volt'], ['Green', 'White'], ['Orange', 'Blue']][i % 3],
    sizes: [
      { size: 8, available: i % 2 === 0 },
      { size: 9, available: true },
      { size: 10, available: i % 3 === 0 },
      { size: 11, available: true },
    ],
  })),

  // Goalkeeper Gloves
  {
    id: 'footballglove1',
    name: 'Nike Goalkeeper Vapor Grip3',
    description: 'Advanced grip and impact absorption.',
    rating: 4.7,
    image_url: gloves1,
    price: 120,
    discount: 0,
    category: 'Goalkeeper Gloves',
    colorName: ['Black', 'Volt'],
    sizes: [{ size: 8, available: true }, { size: 9, available: true }, { size: 10, available: true }],
  },
  {
    id: 'footballglove2',
    name: 'Nike GK Phantom Elite',
    description: 'Dynamic fit and superior grip.',
    rating: 4.8,
    image_url: gloves2,
    price: 150,
    discount: 15,
    category: 'Goalkeeper Gloves',
    colorName: ['White', 'Chrome'],
    sizes: [{ size: 8, available: true }, { size: 9, available: false }, { size: 10, available: true }],
  },
  {
    id: 'footballglove3',
    name: 'Nike GK Mercurial Touch',
    description: 'Lightweight feel for maximum control.',
    rating: 4.6,
    image_url: gloves3,
    price: 130,
    discount: 0,
    category: 'Goalkeeper Gloves',
    colorName: ['Bright Crimson', 'Black'],
    sizes: [{ size: 9, available: true }, { size: 10, available: true }, { size: 11, available: true }],
  },
  {
    id: 'footballglove4',
    name: 'Nike GK Match',
    description: 'Smooth foam for grip in varied conditions.',
    rating: 4.4,
    image_url: gloves4,
    price: 40,
    discount: 0,
    category: 'Goalkeeper Gloves',
    colorName: ['White', 'Black'],
    sizes: [{ size: 7, available: true }, { size: 8, available: true }, { size: 9, available: true }],
  },
  {
    id: 'footballglove5',
    name: 'Nike GK Grip 3',
    description: 'Ready for all conditions with Grip3 technology.',
    rating: 4.5,
    image_url: gloves5,
    price: 75,
    discount: 5,
    category: 'Goalkeeper Gloves',
    colorName: ['Red', 'White'],
    sizes: [{ size: 8, available: true }, { size: 9, available: true }, { size: 10, available: false }],
  },
  {
    id: 'footballglove6',
    name: 'Nike Spyne Pro',
    description: 'Fingersave technology for extra support and protection.',
    rating: 4.6,
    image_url: gloves6,
    price: 90,
    discount: 0,
    category: 'Goalkeeper Gloves',
    colorName: ['Blue', 'Black'],
    sizes: [{ size: 9, available: true }, { size: 10, available: true }, { size: 11, available: true }],
  },
  {
    id: 'footballglove7',
    name: 'Nike GK Premier SGT',
    description: 'Bio-align technology for a snug, secure fit.',
    rating: 4.8,
    image_url: gloves7,
    price: 140,
    discount: 10,
    category: 'Goalkeeper Gloves',
    colorName: ['Volt', 'Black'],
    sizes: [{ size: 9, available: true }, { size: 10, available: true }, { size: 11, available: false }],
  },
  {
    id: 'footballglove8',
    name: 'Nike GK Junior Match',
    description: 'Perfect for young goalkeepers learning the game.',
    rating: 4.3,
    image_url: gloves8,
    price: 30,
    discount: 0,
    category: 'Goalkeeper Gloves',
    colorName: ['Orange', 'White'],
    sizes: [{ size: 5, available: true }, { size: 6, available: true }, { size: 7, available: true }],
  },
  {
    id: 'footballglove9',
    name: 'Nike Phantom Shadow',
    description: 'Negative cut for a close feel on the ball.',
    rating: 4.7,
    image_url: gloves9,
    price: 110,
    discount: 0,
    category: 'Goalkeeper Gloves',
    colorName: ['Black', 'Metallic Gold'],
    sizes: [{ size: 8, available: true }, { size: 9, available: true }, { size: 10, available: true }],
  },
  {
    id: 'footballglove10',
    name: 'Nike White Shadow ',
    description: 'Perfect Material for a close feel on the ball.',
    rating: 4.7,
    image_url: gloves9,
    price: 110,
    discount: 0,
    category: 'Goalkeeper Gloves',
    colorName: ['White', 'White Leather'],
    sizes: [{ size: 8, available: true }, { size: 9, available: true }, { size: 10, available: true }],
  },
];

const NikeShoesGloves = () => {
  const pageTitle = "Shoes And Gloves";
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

  const availableColors = useMemo(() => [...new Set(shoeGloveProducts.flatMap(p => p.colorName || []))], []);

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
    return shoeGloveProducts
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
        </main>
      </div>
      <ProductDetailModal product={selectedProduct} onClose={() => setSelectedProduct(null)} onAddToCart={handleAddToCart} />
    </div>
  );
};

export default NikeShoesGloves;