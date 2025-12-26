import React, { useState, useMemo } from 'react';
import { useCart } from './CartContext';
import { useLocation, Link } from 'react-router-dom';
import { FunnelIcon } from '@heroicons/react/24/solid';

import ProductCard from './ProductCard';
import ProductDetailModal from './ProductDetailModal';
import Notification from './Notification';
import Navbar from './Navbar';
import ShopMensSideNavbar from './ShopMensSideNavbar';
import WomenSubNav from './WomenSubNav';
import { useWishlist } from './WishlistContext';


// --- ASSET IMPORTS for Women's T-Shirts ---
import womenTshirt1 from '../assets/women-tshirts/women-tshirt1.avif';
import womenTshirt2 from '../assets/women-tshirts/women-tshirt2.avif';
import womenTshirt3 from '../assets/women-tshirts/women-tshirt3.avif';
import womenTshirt4 from '../assets/women-tshirts/women-tshirt4.avif';
import womenTshirt5 from '../assets/women-tshirts/women-tshirt5.avif';
import womenTshirt6 from '../assets/women-tshirts/women-tshirt6.avif';
import womenTshirt7 from '../assets/women-tshirts/women-tshirt7.avif';
import womenTshirt8 from '../assets/women-tshirts/women-tshirt8.avif';
import womenTshirt9 from '../assets/women-tshirts/women-tshirt9.avif';
import womenTshirt10 from '../assets/women-tshirts/women-tshirt10.avif';
import womenTshirt11 from '../assets/women-tshirts/women-tshirt11.avif';
import womenTshirt12 from '../assets/women-tshirts/women-tshirt12.avif';
import womenTshirt13 from '../assets/women-tshirts/women-tshirt13.avif';
import womenTshirt14 from '../assets/women-tshirts/women-tshirt14.avif';
import womenTshirt15 from '../assets/women-tshirts/women-tshirt15.avif';
import womenTshirt16 from '../assets/women-tshirts/women-tshirt16.avif';
import womenTshirt17 from '../assets/women-tshirts/women-tshirt17.avif';
import womenTshirt18 from '../assets/women-tshirts/women-tshirt18.avif';
import womenTshirt19 from '../assets/women-tshirts/women-tshirt19.avif';
import womenTshirt20 from '../assets/women-tshirts/women-tshirt20.avif';
import womenTshirt21 from '../assets/women-tshirts/women-tshirt21.avif';
import womenTshirt22 from '../assets/women-tshirts/women-tshirt22.avif';
import womenTshirt23 from '../assets/women-tshirts/women-tshirt23.avif';
import womenTshirt24 from '../assets/women-tshirts/women-tshirt24.avif';
import womenTshirt25 from '../assets/women-tshirts/women-tshirt25.avif';
import womenTshirt26 from '../assets/women-tshirts/women-tshirt26.avif';
import womenTshirt27 from '../assets/women-tshirts/women-tshirt27.avif';
import womenTshirt28 from '../assets/women-tshirts/women-tshirt28.avif';
import womenTshirt29 from '../assets/women-tshirts/women-tshirt29.avif';
import womenTshirt30 from '../assets/women-tshirts/women-tshirt30.avif';

// --- MOCK DATA for Women's T-Shirts ---
export const womenTshirtProducts = [
  {
    id: 'wt1',
    name: 'Nike Sportswear Essential Tee',
    description: 'A classic tee with a soft cotton feel.',
    rating: 4.7,
    image_url: womenTshirt1,
    price: 45,
    discount: 0,
    category: 'T-Shirts',
    colorName: [ 'White'],
    sizes: [{ size: 'XS', available: true }, { size: 'S', available: true }, { size: 'M', available: true }],
  },
  {
    id: 'wt2',
    name: 'Nike Dri-FIT One Luxe Tee',
    description: 'Versatile and comfortable for any workout.',
    rating: 4.8,
    image_url: womenTshirt2,
    price: 60,
    discount: 10,
    category: 'T-Shirts',
    colorName: ['Black', 'Grey'],
    sizes: [{ size: 'S', available: true }, { size: 'M', available: true }, { size: 'L', available: false }],
  },
  {
    id: 'wt3',
    name: 'Jordan Brooklyn Fleece Crew',
    description: 'Heavyweight fleece for a premium feel.',
    rating: 4.9,
    image_url: womenTshirt3,
    price: 75,
    discount: 0,
    category: 'T-Shirts',
    colorName: ['White', 'Black'],
    sizes: [{ size: 'XS', available: true }, { size: 'S', available: true }, { size: 'M', available: true }],
  },
  // Dynamically generated T-shirts from 4 to 30
  ...Array.from({ length: 27 }, (_, i) => {
    const tshirtImages = [
      womenTshirt4, womenTshirt5, womenTshirt6, womenTshirt7, womenTshirt8, womenTshirt9, womenTshirt10,
      womenTshirt11, womenTshirt12, womenTshirt13, womenTshirt14, womenTshirt15, womenTshirt16,
      womenTshirt17, womenTshirt18, womenTshirt19, womenTshirt20, womenTshirt21, womenTshirt22,
      womenTshirt23, womenTshirt24, womenTshirt25, womenTshirt26, womenTshirt27, womenTshirt28,
      womenTshirt29, womenTshirt30
    ];
    const colorOptions = [['Blue', 'White'], ['Green', 'Black'], ['Grey', 'White'],['Pink','Purple'],];
    const categoryOptions = ['T-Shirts', 'Sportswear', 'Casual Wear'];

    return {
      id: `wt${i + 4}`,
      name: `Nike Graphic Training Tee ${i + 4}`,
      description: 'A stylish and functional tee for any activity.',
      rating: parseFloat((4.2 + (i % 7) / 10).toFixed(1)),
      image_url: tshirtImages[i],
      price: 40 + (i * 3),
      discount: i % 4 === 0 ? 15 : 0,
      category: categoryOptions[i % categoryOptions.length],
      colorName: colorOptions[i % colorOptions.length],
      sizes: [
        { size: 'XS', available: true },
        { size: 'S', available: i % 2 === 0 },
        { size: 'M', available: true },
        { size: 'L', available: i % 3 !== 0 },
      ],
    };
  }),
];

const WomenTshirt = () => {
  const pageTitle = "Women's T-Shirts";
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

  const availableColors = useMemo(() => [...new Set(womenTshirtProducts.flatMap(p => p.colorName || []))], []);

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
    return womenTshirtProducts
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
  }, [searchQuery, filters, sortBy]);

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
            availableColors={availableColors}
            showCategoryFilter={false} // T-shirts page doesn't need category filter
          />
        </div>
        <main className="flex-1 p-4 sm:p-6 md:p-10 bg-gray-100">
          <div className="flex justify-between items-center mb-6 md:mb-10">
            <h1 className="text-2xl mt-11 sm:text-4xl font-extrabold text-gray-900 border-l-4 border-pink-500 pl-4">
              {pageTitle}
            </h1>
            <button onClick={() => setIsFilterOpen(true)} className={`lg:hidden fixed bottom-6 right-6 z-40 flex items-center gap-2 text-white px-4 py-3 rounded-full shadow-lg transition-all duration-300 hover:scale-105 ${isFilterActive ? 'bg-pink-600 hover:bg-pink-700' : 'bg-gray-800 hover:bg-gray-700'}`}>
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
          <WomenSubNav />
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

export default WomenTshirt;