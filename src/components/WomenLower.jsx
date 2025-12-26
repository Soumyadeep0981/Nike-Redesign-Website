import React, { useState, useMemo } from 'react';
import { useCart } from './CartContext';
import { useLocation } from 'react-router-dom';
import { FunnelIcon } from '@heroicons/react/24/solid';

import ProductCard from './ProductCard';
import ProductDetailModal from './ProductDetailModal';
import Notification from './Notification';
import Navbar from './Navbar';
import ShopMensSideNavbar from './ShopMensSideNavbar';
import WomenSubNav from './WomenSubNav';
import { useWishlist } from './WishlistContext';


// --- ASSET IMPORTS for Women's Lowers (assuming these assets exist in src/assets/women-lowers/) ---
import lower1 from '../assets/women-lowers/women-lower1.avif';
import lower2 from '../assets/women-lowers/women-lower2.avif';
import lower3 from '../assets/women-lowers/women-lower3.avif';
import lower4 from '../assets/women-lowers/women-lower4.avif';
import lower5 from '../assets/women-lowers/women-lower5.avif';
import lower6 from '../assets/women-lowers/women-lower6.avif';
import lower7 from '../assets/women-lowers/women-lower7.avif';
import lower8 from '../assets/women-lowers/women-lower8.avif';
import lower9 from '../assets/women-lowers/women-lower9.avif';
import lower10 from '../assets/women-lowers/women-lower10.avif';
import lower11 from '../assets/women-lowers/women-lower11.avif';
import lower12 from '../assets/women-lowers/women-lower12.avif';
import lower13 from '../assets/women-lowers/women-lower13.avif';
import lower14 from '../assets/women-lowers/women-lower14.avif';
import lower15 from '../assets/women-lowers/women-lower15.avif';
import lower16 from '../assets/women-lowers/women-lower16.avif';
import lower17 from '../assets/women-lowers/women-lower17.avif';
import lower18 from '../assets/women-lowers/women-lower18.avif';
import lower19 from '../assets/women-lowers/women-lower19.avif';
import lower20 from '../assets/women-lowers/women-lower20.avif';
import lower21 from '../assets/women-lowers/women-lower21.avif';
import lower22 from '../assets/women-lowers/women-lower22.avif';
import lower23 from '../assets/women-lowers/women-lower23.avif';
import lower24 from '../assets/women-lowers/women-lower24.avif';
import lower25 from '../assets/women-lowers/women-lower25.avif';
import lower26 from '../assets/women-lowers/women-lower26.avif';
import lower27 from '../assets/women-lowers/women-lower27.avif';
import lower28 from '../assets/women-lowers/women-lower28.avif';
import lower29 from '../assets/women-lowers/women-lower29.avif';
import lower30 from '../assets/women-lowers/women-lower30.avif';
import lower31 from '../assets/women-lowers/women-lower31.avif';
import lower32 from '../assets/women-lowers/women-lower32.avif';
import lower33 from '../assets/women-lowers/women-lower33.avif';
import lower34 from '../assets/women-lowers/women-lower34.avif';
import lower35 from '../assets/women-lowers/women-lower35.avif';
import lower36 from '../assets/women-lowers/women-lower36.avif';
import lower37 from '../assets/women-lowers/women-lower37.avif';
import lower38 from '../assets/women-lowers/women-lower38.avif';
import lower39 from '../assets/women-lowers/women-lower39.avif';
import lower40 from '../assets/women-lowers/women-lower40.avif';
import lower41 from '../assets/women-lowers/women-lower41.avif';

// --- MOCK DATA for Women's Lowers ---
// eslint-disable-next-line react-refresh/only-export-components
export const womenLowerProducts = [
  {
    id: 'wl1',
    name: 'Nike Sportswear Phoenix Fleece',
    description: 'High-waisted wide-leg sweatpants for a relaxed feel.',
    rating: 4.8,
    image_url: lower1,
    price: 70,
    discount: 0,
    category: 'Lowers',
    colorName: ['Black', 'Grey'],
    sizes: [{ size: 'XS', available: true }, { size: 'S', available: true }, { size: 'M', available: true }],
  },
  {
    id: 'wl2',
    name: 'Nike Dri-FIT One High-Waisted Leggings',
    description: 'Stretchy and supportive for workouts or everyday wear.',
    rating: 4.9,
    image_url: lower2,
    price: 85,
    discount: 10,
    category: 'Leggings',
    colorName: ['Blue', 'Black'],
    sizes: [{ size: 'S', available: true }, { size: 'M', available: true }, { size: 'L', available: false }],
  },
  {
    id: 'wl3',
    name: 'Nike Sportswear Club Fleece Joggers',
    description: 'A closet staple, these joggers are extra soft and comfy.',
    rating: 4.7,
    image_url: lower3,
    price: 60,
    discount: 0,
    category: 'Joggers',
    colorName: ['Grey', 'Black'],
    sizes: [{ size: 'XS', available: false }, { size: 'S', available: true }, { size: 'M', available: true }],
  },
  // Dynamically generated lowers from 4 to 41
  ...Array.from({ length: 38 }, (_, i) => {
    const lowerImages = [
      lower4, lower5, lower6, lower7, lower8, lower9, lower10,
      lower11, lower12, lower13, lower14, lower15, lower16,
      lower17, lower18, lower19, lower20, lower21, lower22,
      lower23, lower24, lower25, lower26, lower27, lower28,
      lower29, lower30, lower31, lower32, lower33, lower34,
      lower35, lower36, lower37, lower38, lower39, lower40,
      lower41
    ];
    const colorOptions = [['Black', 'White'], ['Pink', 'Grey'], ['Green', 'Black'], ['Red', 'White']];
    const categoryOptions = ['Running', 'Football', 'Lifestyle', 'Sports','Training','Casual Wear'];

    return {
      id: `wl${i + 4}`,
      name: `Nike Pro Training Tights ${i + 4}`,
      description: 'Comfortable and stylish for any activity.',
      rating: parseFloat((4.3 + (i % 6) / 10).toFixed(1)),
      image_url: lowerImages[i],
      price: 65 + (i * 4),
      discount: i % 5 === 0 ? 20 : 0,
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

const WomenLower = () => {
  const pageTitle = "Women's Lowers";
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

  const availableColors = useMemo(() => [...new Set(womenLowerProducts.flatMap(p => p.colorName || []))], []);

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
    return womenLowerProducts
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
      });;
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

export default WomenLower;