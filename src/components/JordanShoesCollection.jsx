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

// --- ASSET IMPORTS for Jordan Shoes ---
// You would replace these with actual paths to your Jordan shoe images
import jordanShoe1 from '../assets/jordan-shoes/jordan-shoe1.avif';
import jordanShoe2 from '../assets/jordan-shoes/jordan-shoe2.avif';
import jordanShoe3 from '../assets/jordan-shoes/jordan-shoe3.avif';
import jordanShoe4 from '../assets/jordan-shoes/jordan-shoe4.avif';
import jordanShoe5 from '../assets/jordan-shoes/jordan-shoe5.avif';
import jordanShoe6 from '../assets/jordan-shoes/jordan-shoe6.avif';
import jordanShoe7 from '../assets/jordan-shoes/jordan-shoe7.avif';
import jordanShoe8 from '../assets/jordan-shoes/jordan-shoe8.avif';
import jordanShoe9 from '../assets/jordan-shoes/jordan-shoe9.avif';
import jordanShoe10 from '../assets/jordan-shoes/jordan-shoe10.avif';
import jordanShoe11 from '../assets/jordan-shoes/jordan-shoe11.avif';
import jordanShoe12 from '../assets/jordan-shoes/jordan-shoe12.avif';
import jordanShoe13 from '../assets/jordan-shoes/jordan-shoe13.avif';
import jordanShoe14 from '../assets/jordan-shoes/jordan-shoe14.avif';
import jordanShoe15 from '../assets/jordan-shoes/jordan-shoe15.avif';
import jordanShoe16 from '../assets/jordan-shoes/jordan-shoe16.avif';
import jordanShoe17 from '../assets/jordan-shoes/jordan-shoe17.avif';
import jordanShoe18 from '../assets/jordan-shoes/jordan-shoe18.avif';
import jordanShoe19 from '../assets/jordan-shoes/jordan-shoe19.avif';
import jordanShoe20 from '../assets/jordan-shoes/jordan-shoe20.avif';
import jordanShoe21 from '../assets/jordan-shoes/jordan-shoe21.avif';
import jordanShoe22 from '../assets/jordan-shoes/jordan-shoe22.avif';
import jordanShoe23 from '../assets/jordan-shoes/jordan-shoe23.avif';
import jordanShoe24 from '../assets/jordan-shoes/jordan-shoe24.avif';
import jordanShoe25 from '../assets/jordan-shoes/jordan-shoe25.avif';
import jordanShoe26 from '../assets/jordan-shoes/jordan-shoe26.avif';
import jordanShoe27 from '../assets/jordan-shoes/jordan-shoe27.avif';
import jordanShoe28 from '../assets/jordan-shoes/jordan-shoe28.avif';
import jordanShoe29 from '../assets/jordan-shoes/jordan-shoe29.avif';
import jordanShoe30 from '../assets/jordan-shoes/jordan-shoe30.avif';
import jordanShoe31 from '../assets/jordan-shoes/jordan-shoe31.avif';
import jordanShoe32 from '../assets/jordan-shoes/jordan-shoe32.avif';
import jordanShoe33 from '../assets/jordan-shoes/jordan-shoe33.avif';
import jordanShoe34 from '../assets/jordan-shoes/jordan-shoe34.avif';
import jordanShoe35 from '../assets/jordan-shoes/jordan-shoe35.avif';
import jordanShoe36 from '../assets/jordan-shoes/jordan-shoe36.avif';
import jordanShoe37 from '../assets/jordan-shoes/jordan-shoe37.avif';
import jordanShoe38 from '../assets/jordan-shoes/jordan-shoe38.avif';
import jordanShoe39 from '../assets/jordan-shoes/jordan-shoe39.avif';
import jordanShoe40 from '../assets/jordan-shoes/jordan-shoe40.avif';
import jordanShoe41 from '../assets/jordan-shoes/jordan-shoe41.avif';

// --- PRODUCT DATA for Jordan Shoes ---
export const jordanShoesProducts = [
  { id: 'js1', name: 'Air Jordan 1 Retro High OG', price: 180, image_url: jordanShoe1, category: 'Basketball', colorName: ['Black', 'Red'], description: 'Iconic design, premium comfort.', rating: 4.9, discount: 0, sizes: [] },
  { id: 'js2', name: 'Jordan 4 Retro', price: 200, image_url: jordanShoe2, category: 'Basketball', colorName: ['White', 'Blue'], description: 'Classic style with modern appeal.', rating: 4.8, discount: 0, sizes: [] },
  { id: 'js3', name: 'Jordan 11 Retro', price: 225, image_url: jordanShoe3, category: 'Basketball', colorName: ['Black', 'White'], description: 'Elegance and performance combined.', rating: 5.0, discount: 0, sizes: [] },
  { id: 'js4', name: 'Jordan Zion 2', price: 120, image_url: jordanShoe4, category: 'Basketball', colorName: ['Green', 'Black'], description: 'Designed for power and speed.', rating: 4.7, discount: 10, sizes: [] },
  { id: 'js5', name: 'Jordan Luka 1', price: 110, image_url: jordanShoe5, category: 'Basketball', colorName: ['White', 'Gold'], description: 'Precision and agility for the court.', rating: 4.6, discount: 0, sizes: [] },
  { id: 'js6', name: 'Jordan Tatum 1', price: 120, image_url: jordanShoe6, category: 'Basketball', colorName: ['Pink', 'Blue'], description: 'Lightweight and responsive.', rating: 4.8, discount: 5, sizes: [] },
  ...Array.from({ length: 35 }, (_, i) => {
    const shoeImages = [
        jordanShoe7, jordanShoe8, jordanShoe9, jordanShoe10, jordanShoe11, jordanShoe12, jordanShoe13, jordanShoe14, jordanShoe15,
        jordanShoe16, jordanShoe17, jordanShoe18, jordanShoe19, jordanShoe20, jordanShoe21, jordanShoe22, jordanShoe23, jordanShoe24,
        jordanShoe25, jordanShoe26, jordanShoe27, jordanShoe28, jordanShoe29, jordanShoe30, jordanShoe31, jordanShoe32, jordanShoe33,
        jordanShoe34, jordanShoe35, jordanShoe36, jordanShoe37, jordanShoe38, jordanShoe39, jordanShoe40, jordanShoe41
    ];
    const shoeNames = ['Air Jordan 3', 'Jordan Spizike Low', 'Air Jordan 5', 'Jordan Dub Zero', 'Air Jordan 1 Low', 'Jordan Max Aura', 'Tatum 2 "Vortex"', 'Air Jordan 6 Retro', 'Jordan One Take 5', 'Luka 3 "Midnight Racer"', 'Air Jordan 13', 'Jordan Stadium 90', 'Air Jordan 2', 'Jordan Legacy 312'];
    const colorOptions = [['White', 'Cement Grey'], ['Red', 'Black'], ['Blue', 'Yellow'], ['Green', 'White'], ['Purple', 'Gold'], ['Orange', 'Black']];
    const categoryOptions = ['Gym and Training', 'Casual Wear', 'Running', 'Sports', 'Basketball', 'Lifestyle'];

    return {
        id: `js${i + 7}`,
        name: `${shoeNames[i % shoeNames.length]}`,
        description: 'A new addition to the iconic Jordan lineup, blending style and performance.',
        rating: parseFloat((4.5 + (i % 5) / 10).toFixed(1)),
        image_url: shoeImages[i],
        price: 140 + (i * 5),
        discount: i % 6 === 0 ? 15 : 0,
        category: categoryOptions[i % categoryOptions.length],
        colorName: colorOptions[i % colorOptions.length],
        sizes: [],
    };
  }),
];

const JordanShoesCollection = () => {
  const pageTitle = "Jordan Shoes";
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

  const availableColors = useMemo(() => [...new Set(jordanShoesProducts.flatMap(p => p.colorName || []))], []);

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
    return jordanShoesProducts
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

export default JordanShoesCollection;