import React, { useState } from 'react';
import Navbar from './Navbar';
import ProductDetailModal from './ProductDetailModal';
import Notification from './Notification';
import { useCart } from './CartContext';
import { useWishlist } from './WishlistContext';
import { useLocation, Link } from 'react-router-dom';
import { FunnelIcon } from "@heroicons/react/24/solid";
import SideNavbar from './SideNavbar';
import ProductCard from './ProductCard';

// Import some shoe images to use for mock data
import shoe1 from '../assets/kids-shoes/shoe1.avif';
import shoe2 from '../assets/kids-shoes/shoe2.avif';
import shoe3 from '../assets/kids-shoes/shoe3.avif';
import shoe4 from '../assets/kids-shoes/shoe4.avif';
import shoe5 from '../assets/kids-shoes/shoe5.avif';
import shoe6 from '../assets/kids-shoes/shoe6.avif';
import shoe7 from '../assets/kids-shoes/shoe7.avif';

export const kidsRunningProducts = [
  { id: 'kr1', name: 'Nike Revolution 6', image_url: shoe5, price: 65, category: 'Running', colour: 'Pink', gender: 'Girls', discount: 10 },
  { id: 'kr2', name: 'Nike Flex Runner 2', image_url: shoe7, price: 55, category: 'Running', colour: 'Red', gender: 'Boys' },
  { id: 'kr3', name: 'Nike Star Runner 3', image_url: shoe4, price: 60, category: 'Running', colour: 'Blue', gender: 'Unisex', discount: 20 },
  { id: 'kr4', name: 'Nike Free Run 5.0', image_url: shoe6, price: 100, category: 'Running', colour: 'Grey', gender: 'Boys' },
  { id: 'kr5', name: 'Nike Air Zoom Pegasus 39', image_url: shoe7, price: 120, category: 'Running', colour: 'Green', gender: 'Girls' },
  { id: 'kr6', name: 'Nike Downshifter 12', image_url: shoe1, price: 70, category: 'Running', colour: 'Black', gender: 'Boys' },
  { id: 'kr7', name: 'Nike Run Flow', image_url: shoe2, price: 68, category: 'Running', colour: 'White', gender: 'Girls', discount: 5 },
  { id: 'kr8', name: 'Nike Air Max 270', image_url: shoe1, price: 130, category: 'Running', colour: 'Black', gender: 'Boys' },
  { id: 'kr9', name: 'Jordan Zion 2', image_url: shoe2, price: 120, category: 'Running', colour: 'White', gender: 'Girls' },
  { id: 'kr10', name: 'Nike Blazer Mid \'77', image_url: shoe3, price: 85, category: 'Running', colour: 'White', gender: 'Unisex' },
  { id: 'kr11', name: 'Nike Star Runner 3', image_url: shoe4, price: 60, category: 'Running', colour: 'Blue', gender: 'Boys' },
  { id: 'kr12', name: 'Nike Waffle One', image_url: shoe5, price: 95, category: 'Running', colour: 'Yellow', gender: 'Girls' },
  { id: 'kr13', name: 'Nike Free Run 5.0', image_url: shoe6, price: 100, category: 'Running', colour: 'Grey', gender: 'Unisex' },
  { id: 'kr14', name: 'Nike Air Zoom Pegasus 39', image_url: shoe7, price: 120, category: 'Running', colour: 'Green', gender: 'Boys' },
  { id: 'kr15', name: 'Nike Air Max 90', image_url: shoe1, price: 110, category: 'Running', colour: 'Red', gender: 'Boys', discount: 15 },
  { id: 'kr16', name: 'Nike React Infinity Run', image_url: shoe2, price: 160, category: 'Running', colour: 'Black', gender: 'Girls' },
  { id: 'kr17', name: 'Nike ZoomX Invincible Run', image_url: shoe3, price: 180, category: 'Running', colour: 'White', gender: 'Unisex' },
  { id: 'kr18', name: 'Nike Pegasus Trail 3', image_url: shoe4, price: 130, category: 'Running', colour: 'Green', gender: 'Boys' },
  { id: 'kr19', name: 'Nike Wildhorse 7', image_url: shoe5, price: 130, category: 'Running', colour: 'Yellow', gender: 'Girls', discount: 20 },
  { id: 'kr20', name: 'Nike Terra Kiger 7', image_url: shoe6, price: 140, category: 'Running', colour: 'Orange', gender: 'Unisex' },
  { id: 'kr21', name: 'Nike Quest 4', image_url: shoe7, price: 75, category: 'Running', colour: 'Blue', gender: 'Boys' },
  { id: 'kr22', name: 'Nike Winflo 8', image_url: shoe1, price: 90, category: 'Running', colour: 'Grey', gender: 'Girls' },
  { id: 'kr23', name: 'Nike Renew Run 2', image_url: shoe2, price: 85, category: 'Running', colour: 'Black', gender: 'Unisex', discount: 10 },
  { id: 'kr24', name: 'Nike Juniper Trail', image_url: shoe3, price: 80, category: 'Running', colour: 'Green', gender: 'Boys' },
  { id: 'kr25', name: 'Nike Revolution 5', image_url: shoe4, price: 65, category: 'Running', colour: 'Red', gender: 'Girls' },
  { id: 'kr26', name: 'Nike Downshifter 11', image_url: shoe5, price: 60, category: 'Running', colour: 'Blue', gender: 'Unisex' },
  { id: 'kr27', name: 'Nike Air Max Excee', image_url: shoe6, price: 90, category: 'Running', colour: 'White', gender: 'Boys' },
  { id: 'kr28', name: 'Nike Court Vision Low', image_url: shoe7, price: 70, category: 'Running', colour: 'Black', gender: 'Girls', discount: 5 },
  { id: 'kr29', name: 'Nike Air Monarch IV', image_url: shoe1, price: 75, category: 'Running', colour: 'White', gender: 'Unisex' },
  { id: 'kr30', name: 'Nike Tanjun', image_url: shoe2, price: 65, category: 'Running', colour: 'Black', gender: 'Boys' },
  { id: 'kr31', name: 'Nike Roshe One', image_url: shoe3, price: 75, category: 'Running', colour: 'Grey', gender: 'Girls' },
  { id: 'kr32', name: 'Nike MD Valiant', image_url: shoe4, price: 55, category: 'Running', colour: 'Pink', gender: 'Unisex', discount: 25 }
];

const KidsRunning = () => {
  const [modalProduct, setModalProduct] = useState(null);
  const [notification, setNotification] = useState({ show: false, message: '' });
  const { addToCart } = useCart();
  const { isInWishlist } = useWishlist();
  const location = useLocation();

  // States for filtering and sorting
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('default');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [filters, setFilters] = useState({
    discount: null,
    gender: [],
    category: [],
    colour: [],
  });

  const showNotification = (message, type = 'success') => {
    setNotification({ show: true, message, type: type });
    setTimeout(() => setNotification({ show: false, message: '', type: 'success' }), 4000);
  };

  const handleAddToCart = (product, quantity, size) => {
    const ok = addToCart(product, quantity, size, location.pathname);
    showNotification(ok ? `${product.name} added to cart!` : 'Please select a size first.', ok ? 'success' : 'warning');
    setModalProduct(null);
  };

  const handleFilterChange = (filterType, value) => {
    setFilters(prevFilters => {
      if (filterType === 'discount') {
        return { ...prevFilters, discount: prevFilters.discount === value ? null : value };
      }
      const newValues = prevFilters[filterType].includes(value)
        ? prevFilters[filterType].filter(v => v !== value)
        : [...prevFilters[filterType], value];
      return { ...prevFilters, [filterType]: newValues };
    });
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setSortBy('default');
    setFilters({ discount: null, gender: [], category: [], colour: [] });
  };

  const filteredAndSortedProducts = kidsRunningProducts
    .filter(product => product.name.toLowerCase().includes(searchQuery.toLowerCase()))
    .filter(product => {
      const { discount, gender, category, colour } = filters;
      if (discount && (!product.discount || product.discount < discount)) return false;
      if (gender.length > 0 && !gender.includes(product.gender)) return false;
      if (category.length > 0 && !category.includes(product.category)) return false;
      if (colour.length > 0 && !colour.includes(product.colour)) return false;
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
    });

  return (
    <div className="bg-gray-100 font-sans">
      <div className="fixed top-0 left-0 w-full z-50 bg-gray-800/80 backdrop-blur-md shadow-lg">
        <div className="w-full mx-auto bg-gray-800 px-4 sm:px-6 lg:px-8">
          <Navbar searchQuery={searchQuery} setSearchQuery={setSearchQuery} isSearchOpen={isSearchOpen} setIsSearchOpen={setIsSearchOpen} />
        </div>
      </div>

      <div className={isSearchOpen ? 'pt-0' : 'pt-16'}>
        <div className="flex">
          {isSidebarOpen && (
            <div
              className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
              onClick={() => setIsSidebarOpen(false)}
            ></div>
          )}
          <aside className={`fixed top-0 left-0 h-full w-72 bg-white z-40 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)] lg:overflow-y-auto lg:translate-x-0 lg:w-72 lg:flex-shrink-0 lg:bg-transparent scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100 text-base`}>
            <SideNavbar filters={filters} onFilterChange={handleFilterChange} onClose={() => setIsSidebarOpen(false)} genderOptions={['Boys', 'Girls', 'Unisex']} />
          </aside>

          <main className="flex-1 p-4 sm:p-6 md:p-10 bg-gray-100">
            <div className="flex justify-between items-center mb-6 md:mb-10">
              <h2 className="text-2xl mt-11 sm:text-4xl font-extrabold text-gray-900 border-l-4 border-blue-500 pl-4">
                Kids' Running Shoes
              </h2>
              <button
                onClick={() => setIsSidebarOpen(true)}
                className="lg:hidden fixed bottom-6 right-6 z-40 flex items-center gap-2 text-white px-4 py-3 rounded-full shadow-lg transition-all duration-300 hover:scale-105 bg-gray-800 hover:bg-gray-700"
              >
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
                <button onClick={handleClearFilters} className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors w-full sm:w-auto">
                  Clear
                </button>
              </div>
            </div>

            {filteredAndSortedProducts.length === 0 ? (
              <div className="text-center py-16">
                <h3 className="text-2xl font-semibold text-gray-700">No products found</h3>
                <p className="text-gray-500 mt-2">Try adjusting your filters to find what you're looking for.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
                {filteredAndSortedProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onCardClick={() => setModalProduct(product)}
                    onAddToCart={handleAddToCart}
                    isInWishlist={isInWishlist(product.id)} />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
      <Notification message={notification.message} show={notification.show} type={notification.type} />
      <ProductDetailModal product={modalProduct} onClose={() => setModalProduct(null)} onAddToCart={handleAddToCart} isInWishlist={isInWishlist} />
    </div>
  );
};

export default KidsRunning;