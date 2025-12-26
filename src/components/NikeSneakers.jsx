import React, { useState, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { Filter } from 'lucide-react';
import Navbar from './Navbar';
import ProductCard from './ProductCard';
import ProductDetailModal from './ProductDetailModal';
import Notification from './Notification';
import { useCart } from './CartContext';
import { useWishlist } from './WishlistContext';
import ShopMensSideNavbar from './ShopMensSideNavbar';

// Import all 41 sneaker images
import shoe1 from '../assets/nike-sneakers/shoe1.avif';
import shoe2 from '../assets/nike-sneakers/shoe2.avif';
import shoe3 from '../assets/nike-sneakers/shoe3.avif';
import shoe4 from '../assets/nike-sneakers/shoe4.avif';
import shoe5 from '../assets/nike-sneakers/shoe5.avif';
import shoe6 from '../assets/nike-sneakers/shoe6.avif';
import shoe7 from '../assets/nike-sneakers/shoe7.avif';
import shoe8 from '../assets/nike-sneakers/shoe8.avif';
import shoe9 from '../assets/nike-sneakers/shoe9.avif';
import shoe10 from '../assets/nike-sneakers/shoe10.avif';
import shoe11 from '../assets/nike-sneakers/shoe11.avif';
import shoe12 from '../assets/nike-sneakers/shoe12.avif';
import shoe13 from '../assets/nike-sneakers/shoe13.avif';
import shoe14 from '../assets/nike-sneakers/shoe14.avif';
import shoe15 from '../assets/nike-sneakers/shoe15.avif';
import shoe16 from '../assets/nike-sneakers/shoe16.avif';
import shoe17 from '../assets/nike-sneakers/shoe17.avif';
import shoe18 from '../assets/nike-sneakers/shoe18.avif';
import shoe19 from '../assets/nike-sneakers/shoe19.avif';
import shoe20 from '../assets/nike-sneakers/shoe20.avif';
import shoe21 from '../assets/nike-sneakers/shoe21.avif';
import shoe22 from '../assets/nike-sneakers/shoe22.avif';
import shoe23 from '../assets/nike-sneakers/shoe23.avif';
import shoe24 from '../assets/nike-sneakers/shoe24.avif';
import shoe25 from '../assets/nike-sneakers/shoe25.avif';
import shoe26 from '../assets/nike-sneakers/shoe26.avif';
import shoe27 from '../assets/nike-sneakers/shoe27.avif';
import shoe28 from '../assets/nike-sneakers/shoe28.avif';
import shoe29 from '../assets/nike-sneakers/shoe29.avif';
import shoe30 from '../assets/nike-sneakers/shoe30.avif';
import shoe31 from '../assets/nike-sneakers/shoe31.avif';
import shoe32 from '../assets/nike-sneakers/shoe32.avif';
import shoe33 from '../assets/nike-sneakers/shoe33.avif';
import shoe34 from '../assets/nike-sneakers/shoe34.avif';
import shoe35 from '../assets/nike-sneakers/shoe35.avif';
import shoe36 from '../assets/nike-sneakers/shoe36.avif';
import shoe37 from '../assets/nike-sneakers/shoe37.avif';
import shoe38 from '../assets/nike-sneakers/shoe38.avif';
import shoe39 from '../assets/nike-sneakers/shoe39.avif';
import shoe40 from '../assets/nike-sneakers/shoe40.avif';
import shoe41 from '../assets/nike-sneakers/shoe41.avif';

// Helper function to generate product data
const generateProducts = () => {
  const products = [];
  const baseNames = ['Nike Air Max', 'Nike Air Force', 'Nike Dunk Low', 'Nike Blazer', 'Nike React', 'Nike Zoom', 'Nike Pegasus', 'Nike Waffle', 'Nike Court Vision', 'Nike Air Huarache'];
  const categories = ['Lifestyle', 'Running', 'Basketball', 'Training'];
  const colorOptions = [['Black', 'White'], ['Red', 'White'], ['Blue', 'Gray'], ['Green', 'Black'], ['White', 'Silver']];
  const images = [
    shoe1, shoe2, shoe3, shoe4, shoe5, shoe6, shoe7, shoe8, shoe9, shoe10, shoe11, shoe12, shoe13, shoe14, shoe15, shoe16, shoe17, shoe18, shoe19, shoe20, shoe21, shoe22, shoe23, shoe24, shoe25, shoe26, shoe27, shoe28, shoe29, shoe30, shoe31, shoe32, shoe33, shoe34, shoe35, shoe36, shoe37, shoe38, shoe39, shoe40, shoe41
  ];

  for (let i = 0; i < 41; i++) {
    products.push({
      id: `sneaker${i + 1}`,
      name: `${baseNames[i % baseNames.length]} '${22 + (i % 4)}`,
      price: 110 + (i * 5),
      discount: 50,
      image_url: images[i],
      description: 'A modern classic with premium comfort and style, perfect for everyday wear.',
      rating: parseFloat((4.2 + (i % 8) / 10).toFixed(1)),
      category: categories[i % categories.length],
      colorName: colorOptions[i % colorOptions.length],
      sizes: [
        { size: 7, available: i % 2 === 0 },
        { size: 8, available: true },
        { size: 9, available: true },
        { size: 10, available: i % 3 !== 0 },
        { size: 11, available: true },
        { size: 12, available: i % 4 === 0 },
      ],
    });
  }
  return products;
};

const sneakerProducts = generateProducts();

const NikeSneakers = () => {
  const pageTitle = "Nike Sneakers";
  const { addToCart } = useCart();
  const { isInWishlist } = useWishlist();
  const location = useLocation();

  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [notification, setNotification] = useState({ show: false, message: '' });
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sortOption, setSortOption] = useState('default');

  const [filters, setFilters] = useState({
    size: [],
    category: [],
    colour: [],
    priceRange: null,
    discount: null,
  });

  const isFilterActive = useMemo(() => Object.values(filters).some(v => (Array.isArray(v) ? v.length > 0 : v !== null)), [filters]);

  const availableSizes = useMemo(() => Array.from(new Set(sneakerProducts.flatMap(p => p.sizes.map(s => s.size)))).sort((a, b) => a - b), []);
  const availableCategories = useMemo(() => Array.from(new Set(sneakerProducts.map(p => p.category))).sort(), []);
  const availableColors = useMemo(() => Array.from(new Set(sneakerProducts.flatMap(p => p.colorName || []))).sort(), []);

  const showNotification = (message, type = 'success') => {
    setNotification({ show: true, message, type });
    setTimeout(() => setNotification({ show: false, message: '', type: 'success' }), 3000);
  };

  const handleAddToCart = (product, quantity, size) => {
    if (!size) {
      showNotification('Please select a size.', 'warning');
      return;
    }
    addToCart(product, quantity, size, location.pathname);
    showNotification(`${product.name} added to cart!`);
    setSelectedProduct(null);
  };

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => {
      if (['priceRange', 'discount'].includes(filterType)) {
        return { ...prev, [filterType]: prev[filterType]?.min === value.min || prev[filterType] === value ? null : value };
      }
      const currentValues = prev[filterType] || [];
      const newValues = currentValues.includes(value) ? currentValues.filter(v => v !== value) : [...currentValues, value];
      return { ...prev, [filterType]: newValues };
    });
  };

  const clearFilters = () => {
    setFilters({ size: [], category: [], colour: [], priceRange: null, discount: null });
    setSortOption('default');
    setSearchQuery('');
  };

  const filteredAndSortedProducts = useMemo(() => {
    let products = sneakerProducts.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));

    products = products.filter(p => {
      if (filters.size.length > 0 && !filters.size.some(size => p.sizes.find(s => s.size === size && s.available))) return false;
      if (filters.category.length > 0 && !filters.category.includes(p.category)) return false;
      if (filters.colour.length > 0 && !p.colorName.some(c => filters.colour.includes(c))) return false;
      if (filters.discount && (!p.discount || p.discount < filters.discount)) return false;
      if (filters.priceRange) {
        const price = p.price * (1 - (p.discount || 0) / 100);
        if (price < filters.priceRange.min || price > filters.priceRange.max) return false;
      }
      return true;
    });

    return [...products].sort((a, b) => {
      const priceA = a.price * (1 - a.discount / 100);
      const priceB = b.price * (1 - b.discount / 100);
      if (sortOption === 'price-asc') return priceA - priceB;
      if (sortOption === 'price-desc') return priceB - priceA;
      if (sortOption === 'name-asc') return a.name.localeCompare(b.name);
      if (sortOption === 'name-desc') return b.name.localeCompare(a.name);
      return 0;
    });
  }, [searchQuery, filters, sortOption]);

  return (
    <div className="bg-gray-100 min-h-screen">
      <Notification message={notification.message} show={notification.show} type={notification.type} />
      <div className="fixed top-0 left-0 w-full z-50 bg-gray-800/80 backdrop-blur-md shadow-lg">
        <div className="w-full mx-auto bg-gray-800 px-4 sm:px-6 lg:px-8">
          <Navbar searchQuery={searchQuery} setSearchQuery={setSearchQuery} isSearchOpen={isSearchOpen} setIsSearchOpen={setIsSearchOpen} />
        </div>
      </div>

      <div className={`flex ${isSearchOpen ? 'pt-0' : 'pt-16'}`}>
        {sidebarOpen && <div className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden" onClick={() => setSidebarOpen(false)}></div>}
        
        <aside className={`fixed top-0 left-0 h-full w-72 bg-white z-40 transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)] lg:overflow-y-auto lg:translate-x-0 lg:w-72 lg:flex-shrink-0 lg:bg-transparent text-base`}>
          <ShopMensSideNavbar
            filters={filters}
            onFilterChange={handleFilterChange}
            onClearFilters={clearFilters}
            availableColors={availableColors}
            availableSizes={availableSizes}
            showCategoryFilter={true}
            showDiscountFilter={false}
            shoeCategories={availableCategories}
            onSidebarClose={() => setSidebarOpen(false)}
          />
        </aside>

        <main className="flex-1 p-4 sm:p-6 md:p-10 bg-gray-100">
          <div className="flex justify-between items-center mb-6 md:mb-10">
            <h1 className="text-2xl mt-11 sm:text-4xl font-extrabold text-gray-900 border-l-4 border-blue-500 pl-4">
              {pageTitle}
            </h1>
            <button onClick={() => setSidebarOpen(true)} className={`lg:hidden fixed bottom-6 right-6 z-40 flex items-center gap-2 text-white px-4 py-3 rounded-full shadow-lg transition-all duration-300 hover:scale-105 ${isFilterActive ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-800 hover:bg-gray-700'}`}>
              <Filter size={20} />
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
              <select value={sortOption} onChange={(e) => setSortOption(e.target.value)} className="px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500">
                <option value="default">Sort By</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name-asc">Name: A-Z</option>
                <option value="name-desc">Name: Z-A</option>
              </select>
              <button onClick={clearFilters} className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors w-full sm:w-auto">Clear</button>
            </div>
          </div>

          <p className="text-gray-600 mb-4">{filteredAndSortedProducts.length} Results</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredAndSortedProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onCardClick={() => setSelectedProduct(product)}
                onAddToCart={handleAddToCart}
                isInWishlist={isInWishlist(product.id)}
              />
            ))}
          </div>
        </main>
      </div>

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />
    </div>
  );
};

export default NikeSneakers;