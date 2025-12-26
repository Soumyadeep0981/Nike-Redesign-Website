import React, { useState, useMemo } from 'react';
import { useCart } from './CartContext';
import { useLocation } from 'react-router-dom';
import { FunnelIcon } from "@heroicons/react/24/solid";


import ProductCard from './ProductCard';
import ProductDetailModal from './ProductDetailModal';
import Notification from './Notification';
import Navbar from './Navbar';
import ShopMensSideNavbar from './ShopMensSideNavbar';
import WomenSubNav from './WomenSubNav';
import { useWishlist } from './WishlistContext';

// --- ASSET IMPORTS for Women's Bags (assuming these assets exist) ---
import bag1 from '../assets/women-bags/women-bag1.avif';
import bag2 from '../assets/women-bags/women-bag2.avif';
import bag3 from '../assets/women-bags/women-bag3.avif';
import bag4 from '../assets/women-bags/women-bag4.avif';
import bag5 from '../assets/women-bags/women-bag5.avif';
import bag6 from '../assets/women-bags/women-bag6.avif';
import bag7 from '../assets/women-bags/women-bag7.avif';
import bag8 from '../assets/women-bags/women-bag8.avif';
import bag9 from '../assets/women-bags/women-bag9.avif';
import bag10 from '../assets/women-bags/women-bag10.avif';
import bag11 from '../assets/women-bags/women-bag11.avif';
import bag12 from '../assets/women-bags/women-bag12.avif';
import bag13 from '../assets/women-bags/women-bag13.avif';
import bag14 from '../assets/women-bags/women-bag14.avif';
import bag15 from '../assets/women-bags/women-bag15.avif';
import bag16 from '../assets/women-bags/women-bag16.avif';
import bag17 from '../assets/women-bags/women-bag17.avif';
import bag18 from '../assets/women-bags/women-bag18.avif';
import bag19 from '../assets/women-bags/women-bag19.avif';
import bag20 from '../assets/women-bags/women-bag20.avif';
import bag21 from '../assets/women-bags/women-bag21.avif';
import bag22 from '../assets/women-bags/women-bag22.avif';
import bag23 from '../assets/women-bags/women-bag23.avif';
import bag24 from '../assets/women-bags/women-bag24.avif';
import bag25 from '../assets/women-bags/women-bag25.avif';
import bag26 from '../assets/women-bags/women-bag26.avif';
import bag27 from '../assets/women-bags/women-bag27.avif';
import bag28 from '../assets/women-bags/women-bag28.avif';
import bag29 from '../assets/women-bags/women-bag29.avif';
import bag30 from '../assets/women-bags/women-bag30.avif';
import bag31 from '../assets/women-bags/women-bag31.avif';
import bag32 from '../assets/women-bags/women-bag32.avif';

// --- MOCK DATA for Women's Bags ---
export const womenBagProducts = [
  {
    id: 'wb1',
    name: 'Nike Sportswear Futura Luxe Tote',
    description: 'A sophisticated and spacious tote for your essentials.',
    rating: 4.8,
    image_url: bag1,
    price: 95,
    discount: 10,
    category: 'Tote Bag',
    colorName: ['Black', 'Pink'],
    sizes: [],
  },
  {
    id: 'wb2',
    name: 'Nike One Luxe Training Bag',
    description: 'The one bag for all your workout needs.',
    rating: 4.9,
    image_url: bag2,
    price: 120,
    discount: 0,
    category: 'Duffel Bag',
    colorName: ['Beige', 'Grey'],
    sizes: [],
  },
  {
    id: 'wb3',
    name: 'Nike Sportswear Essentials Crossbody',
    description: 'Compact and convenient for on-the-go storage.',
    rating: 4.7,
    image_url: bag3,
    price: 40,
    discount: 0,
    category: 'Crossbody',
    colorName: ['Black', 'White'],
    sizes: [],
  },
  // Dynamically generated bags from 4 to 32
  ...Array.from({ length: 29 }, (_, i) => {
    const bagImages = [
      bag4, bag5, bag6, bag7, bag8, bag9, bag10, bag11, bag12,
      bag13, bag14, bag15, bag16, bag17, bag18, bag19, bag20,
      bag21, bag22, bag23, bag24, bag25, bag26, bag27, bag28,
      bag29, bag30, bag31, bag32
    ];
    const colorOptions = [['Purple', 'White'], ['Green', 'Black'], ['Yellow', 'Grey'], ['Blue', 'White']];
    const categoryOptions = ['Backpack', 'Tote Bag', 'Crossbody', 'Duffel Bag'];

    return {
      id: `wb${i + 4}`,
      name: `Nike Everyday Essentials Bag ${i + 4}`,
      description: 'A stylish and functional bag for any occasion.',
      rating: parseFloat((4.2 + (i % 7) / 10).toFixed(1)),
      image_url: bagImages[i],
      price: 50 + (i * 5),
      discount: i % 3 === 0 ? 20 : 0,
      category: categoryOptions[i % categoryOptions.length],
      colorName: colorOptions[i % colorOptions.length],
      sizes: [],
    };
  }),
];

const WomenBags = () => {
  const pageTitle = "Women's Bags";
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

  const availableColors = useMemo(() => [...new Set(womenBagProducts.flatMap(p => p.colorName || []))], []);
  const availableCategories = useMemo(() => [...new Set(womenBagProducts.map(p => p.category))], []);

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
    return womenBagProducts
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
            shoeCategories={availableCategories}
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

export default WomenBags;