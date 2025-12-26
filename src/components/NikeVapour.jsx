import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useLocation, Link } from 'react-router-dom';
import { useCart } from './CartContext';
import { useWishlist } from './WishlistContext';
import Navbar from './Navbar';
import ProductCard from './ProductCard';
import ProductDetailModal from './ProductDetailModal';
import Notification from './Notification';
import ShopMensSideNavbar from './ShopMensSideNavbar';
import { SlidersHorizontal, X, Filter } from 'lucide-react';

// --- ASSET IMPORTS for Nike Vapour Shoes ---
import shoe1 from '../assets/vapour/shoe1.avif';
import shoe2 from '../assets/vapour/shoe2.avif';
import shoe3 from '../assets/vapour/shoe3.avif';
import shoe4 from '../assets/vapour/shoe4.avif';
import shoe5 from '../assets/vapour/shoe5.avif';
import shoe6 from '../assets/vapour/shoe6.avif';
import shoe7 from '../assets/vapour/shoe7.avif';
import shoe8 from '../assets/vapour/shoe8.avif';
import shoe9 from '../assets/vapour/shoe9.avif';
import shoe10 from '../assets/vapour/shoe10.avif';
import shoe11 from '../assets/vapour/shoe11.avif';
import shoe12 from '../assets/vapour/shoe12.avif';

const vapourImages = [shoe1, shoe2, shoe3, shoe4, shoe5, shoe6, shoe7, shoe8, shoe9, shoe10, shoe11, shoe12];

const generateVapourProducts = () => {
  const products = [];
  const baseNames = ['Nike Vapour Edge Pro', 'Nike Vapour Untouchable', 'Nike Vapour Speed', 'Nike Vapour Elite'];
  const categories = ['Football Cleats', 'Training Shoes'];
  const colorOptions = [['Black', 'Red'], ['White', 'Blue'], ['Gray', 'Volt'], ['Green', 'Black']];

  for (let i = 0; i < 12; i++) {
    products.push({
      id: `vapour-${i + 1}`,
      name: `${baseNames[i % baseNames.length]} ${i + 1}`,
      price: 170 + (i * 10),
      discount: 50,
      image_url: vapourImages[i],
      description: 'Engineered for explosive speed and precision on the field. Lightweight design with superior traction.',
      rating: parseFloat((4.2 + (i % 8) / 10).toFixed(1)),
      category: categories[i % categories.length],
      colorName: colorOptions[i % colorOptions.length],
      sizes: [
        { size: 7, available: i % 2 === 0 }, { size: 8, available: true }, { size: 9, available: true },
        { size: 10, available: i % 3 !== 0 }, { size: 11, available: true }, { size: 12, available: i % 4 === 0 },
      ],
    });
  }
  return products;
};

const vapourProducts = generateVapourProducts();

const NikeVapour = () => {
  const pageTitle = "Nike Vapour Collection";
  const { addToCart } = useCart();
  const { isInWishlist } = useWishlist();
  const location = useLocation();

  // State for filters and sorting
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false); // Renamed from isSidebarOpen for consistency
  const [filters, setFilters] = useState({
    size: [],
    category: [],
    priceRange: null,
    colour: [],
  });
  const [sortOption, setSortOption] = useState('default');
  const [notification, setNotification] = useState({ show: false, message: '', type: 'success' });

  const showNotification = (message, type = 'success') => {
    setNotification({ show: true, message, type: type });
    setTimeout(() => {
      setNotification({ show: false, message: '' });
    }, 3000); // Reset after 3 seconds
  };

  const handleAddToCart = (product, quantity, size) => {
    const success = addToCart(product, quantity, size, location.pathname);
    if (success) {
      showNotification(`${product.name} added to cart!`);
      setSelectedProduct(null); // Close modal on successful add
    } else {
      showNotification('Please select a size first.', 'warning');
    }
  };

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => {
      if (['priceRange'].includes(filterType)) {
        // Toggle logic for single-select filters
        return { ...prev, [filterType]: prev[filterType]?.min === value.min ? null : value };
      }
      // Toggle logic for multi-select filters (category, colour, size)
      const currentValues = prev[filterType] || [];
      const newValues = currentValues.includes(value) ? currentValues.filter(v => v !== value) : [...currentValues, value];
      return { ...prev, [filterType]: newValues };
    });
  };

  const clearFilters = () => { // Renamed for consistency
    setFilters({ size: [], category: [], priceRange: null, colour: [] });
    setSortOption('default');
    setSearchQuery('');
  };

  const filteredAndSortedProducts = useMemo(() => {
    let products = vapourProducts.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));

    products = products.filter(p => {
      // Size filter
      if (filters.size.length > 0 && !filters.size.some(size => p.sizes.find(s => s.size === size && s.available))) return false;
      // Category filter
      if (filters.category.length > 0 && !filters.category.includes(p.category)) return false;
      // Color filter
      if (filters.colour.length > 0 && !p.colorName.some(c => filters.colour.includes(c))) return false;
      // Price range filter
      if (filters.priceRange) {
        const price = p.price * (1 - (p.discount || 0) / 100);
        if (price < filters.priceRange.min || price > filters.priceRange.max) return false;
      }
      return true;
    });
    
    return [...products].sort((a, b) => {
      const priceA = a.price * (1 - (a.discount || 0) / 100);
      const priceB = b.price * (1 - (b.discount || 0) / 100);
      if (sortOption === 'price-asc') return priceA - priceB;
      if (sortOption === 'price-desc') return priceB - priceA;
      if (sortOption === 'name-asc') return a.name.localeCompare(b.name);
      if (sortOption === 'name-desc') return b.name.localeCompare(a.name);
      if (sortOption === 'rating-desc') return b.rating - a.rating;
      return 0; // Default or 'featured'
    });
  }, [searchQuery, filters, sortOption]);

  const uniqueCategories = useMemo(() => [...new Set(vapourProducts.map(p => p.category))], []);
  const availableColors = useMemo(() => [...new Set(vapourProducts.flatMap(p => p.colorName || []))], []);
  const availableSizes = useMemo(() => Array.from(new Set(vapourProducts.flatMap(p => p.sizes.map(s => s.size)))).sort((a, b) => a - b), []);

  const isFilterActive = useMemo(() => Object.values(filters).some(v => (Array.isArray(v) ? v.length > 0 : v !== null)), [filters]);

  const breadcrumbs = (
    <nav className="text-sm text-gray-500 mb-4">
      <Link to="/" className="hover:text-black">Home</Link>
      <span className="mx-2">/</span>
      <span>{pageTitle}</span>
    </nav>
  );

  const NoResults = () => (
    <div className="text-center py-20 col-span-full">
        <h2 className="text-2xl font-semibold text-gray-700 mb-2">No Products Found</h2>
        <p className="text-gray-500">Try adjusting your filters or <button onClick={clearFilters} className="text-blue-600 hover:underline">clearing them</button> to see all products.</p>
    </div>
  );

  return (
    <div className="bg-gray-100 min-h-screen">
      <Notification message={notification.message} show={notification.show} type={notification.type} />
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

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && <div className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden" onClick={() => setSidebarOpen(false)}></div>}
      {/* Mobile Sidebar */}
      <aside className={`fixed top-0 left-0 h-full w-72 bg-white z-40 shadow-xl transform transition-transform duration-300 ease-in-out lg:hidden ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <ShopMensSideNavbar
          filters={filters}
          onFilterChange={handleFilterChange}
          onClearFilters={clearFilters}
          shoeCategories={uniqueCategories}
          availableColors={availableColors}
          availableSizes={availableSizes}
          onSidebarClose={() => setSidebarOpen(false)}
          showDiscountFilter={false}
        />
        <button onClick={() => setSidebarOpen(false)} className="absolute top-4 right-4 text-gray-500 hover:text-black">
          <X size={24} />
        </button>
      </aside>

      <div className={`flex ${isSearchOpen ? 'pt-0' : 'pt-16'}`}>
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-72 flex-shrink-0 pr-8 text-base">
          <div className="sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none']">
            {breadcrumbs}
            <ShopMensSideNavbar
              filters={filters}
              onFilterChange={handleFilterChange}
              onClearFilters={clearFilters}
              shoeCategories={uniqueCategories}
              availableColors={availableColors}
              availableSizes={availableSizes}
              showDiscountFilter={false}
            />
          </div>
        </aside>

        <main className="flex-1 p-4 sm:p-6 md:p-10 bg-gray-100">
          <div className="flex justify-between items-center mb-6 md:mb-10">
            <h1 className="text-2xl mt-11 sm:text-4xl font-extrabold text-gray-900 border-l-4 border-blue-500 pl-4">
              {pageTitle}
            </h1>
            <button onClick={() => setSidebarOpen(true)} className={`lg:hidden fixed bottom-6 right-6 z-40 flex items-center gap-2 text-white px-4 py-3 rounded-full shadow-lg transition-all duration-300 hover:scale-105 ${isFilterActive ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-800 hover:bg-gray-700'}`}>
                <SlidersHorizontal size={16} />
                <span>FILTERS</span>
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
              <select value={sortOption} onChange={(e) => setSortOption(e.target.value)} className="px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500">
                  <option value="default">Sort By</option>
                  <option value="newest">Newest</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating-desc">Highest Rated</option>
                </select>
              <button onClick={clearFilters} className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors w-full sm:w-auto">Clear</button>
            </div>
          </div>

          <p className="text-gray-600 mb-4">{filteredAndSortedProducts.length} Results</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredAndSortedProducts.length > 0 ? (
                filteredAndSortedProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onCardClick={() => setSelectedProduct(product)}
                  onAddToCart={handleAddToCart}
                  isInWishlist={isInWishlist(product.id)}
                />
              ))
              ) : (
                <NoResults />
              )}
          </div>
        </main>
      </div>
      <ProductDetailModal product={selectedProduct} onClose={() => setSelectedProduct(null)} onAddToCart={handleAddToCart} />
    </div>
  );
};

export default NikeVapour;
       