import React, { useState } from 'react';
import Navbar from './Navbar'; // For the navigation bar
import ProductDetailModal from './ProductDetailModal'; // For the product popup
import Notification from './Notification'; // For user feedback
import { useCart } from './CartContext'; // To add items to cart
import { useWishlist } from './WishlistContext'; // To manage wishlist
import { useLocation } from 'react-router-dom'; // To get current path
import { Link } from 'react-router-dom';
import { FunnelIcon } from "@heroicons/react/24/solid"; // Icon from ShopMens
import SideNavbar from './SideNavbar'; 
import ProductCard from './ProductCard'; 

// Import all 32 shoe images from the kids-shoes folder
import shoe1 from '../assets/kids-shoes/shoe1.avif';
import shoe2 from '../assets/kids-shoes/shoe2.avif';
import shoe3 from '../assets/kids-shoes/shoe3.avif';
import shoe4 from '../assets/kids-shoes/shoe4.avif';
import shoe5 from '../assets/kids-shoes/shoe5.avif';
import shoe6 from '../assets/kids-shoes/shoe6.avif';
import shoe7 from '../assets/kids-shoes/shoe7.avif';
import shoe8 from '../assets/kids-shoes/shoe8.avif';
import shoe9 from '../assets/kids-shoes/shoe9.avif';
import shoe10 from '../assets/kids-shoes/shoe10.avif';
import shoe11 from '../assets/kids-shoes/shoe11.avif';
import shoe12 from '../assets/kids-shoes/shoe12.avif';
import shoe13 from '../assets/kids-shoes/shoe13.avif';
import shoe14 from '../assets/kids-shoes/shoe14.avif';
import shoe15 from '../assets/kids-shoes/shoe15.avif';
import shoe16 from '../assets/kids-shoes/shoe16.avif';
import shoe17 from '../assets/kids-shoes/shoe17.avif';
import shoe18 from '../assets/kids-shoes/shoe18.avif';
import shoe19 from '../assets/kids-shoes/shoe19.avif';
import shoe20 from '../assets/kids-shoes/shoe20.avif';
import shoe21 from '../assets/kids-shoes/shoe21.avif';
import shoe22 from '../assets/kids-shoes/shoe22.avif';
import shoe23 from '../assets/kids-shoes/shoe23.avif';
import shoe24 from '../assets/kids-shoes/shoe24.avif';
import shoe25 from '../assets/kids-shoes/shoe25.avif';
import shoe26 from '../assets/kids-shoes/shoe26.avif';
import shoe27 from '../assets/kids-shoes/shoe27.avif';
import shoe28 from '../assets/kids-shoes/shoe28.avif';
import shoe29 from '../assets/kids-shoes/shoe29.avif';
import shoe30 from '../assets/kids-shoes/shoe30.avif';
import shoe31 from '../assets/kids-shoes/shoe31.avif';
import shoe32 from '../assets/kids-shoes/shoe32.avif';

const kidsProducts = [
  { id: 'ks1', name: 'Nike Air Max', image_url: shoe1, price: 75, category: 'Lifestyle', colour: 'Black', gender: 'Boys' },
  { id: 'ks2', name: 'Nike Revolution', image_url: shoe2, price: 60, category: 'Running', colour: 'White', gender: 'Boys', discount: 10 },
  { id: 'ks3', name: 'Nike Flex Runner', image_url: shoe3, price: 55, category: 'Running', colour: 'Blue', gender: 'Boys' },
  { id: 'ks4', name: 'Nike Star Runner', image_url: shoe4, price: 65, category: 'Running', colour: 'Red', gender: 'Boys' },
  { id: 'ks5', name: 'Jordan 1 Mid', image_url: shoe5, price: 85, category: 'Basketball', colour: 'White', gender: 'Boys' },
  { id: 'ks6', name: 'Nike Court Borough', image_url: shoe6, price: 70, category: 'Lifestyle', colour: 'White', gender: 'Boys', discount: 20 },
  { id: 'ks7', name: 'Nike Pico 5', image_url: shoe7, price: 50, category: 'Lifestyle', colour: 'White', gender: 'Boys' },
  { id: 'ks8', name: 'Nike Downshifter', image_url: shoe8, price: 62, category: 'Running', colour: 'Black', gender: 'Boys' },
  { id: 'ks9', name: 'Nike Free Run', image_url: shoe9, price: 80, category: 'Running', colour: 'Black', gender: 'Boys' },
  { id: 'ks10', name: 'Nike Team Hustle', image_url: shoe10, price: 72, category: 'Basketball', colour: 'Black', gender: 'Boys' },
  { id: 'ks11', name: 'Nike Kawa Slide', image_url: shoe11, price: 35, category: 'Lifestyle', colour: 'Black', gender: 'Boys', discount: 30 },
  { id: 'ks12', name: 'Nike Air Force 1', image_url: shoe12, price: 90, category: 'Lifestyle', colour: 'White', gender: 'Boys' },
  { id: 'ks13', name: 'Nike Renew', image_url: shoe13, price: 68, category: 'Training', colour: 'Grey', gender: 'Boys' },
  { id: 'ks14', name: 'Nike Blazer Mid', image_url: shoe14, price: 88, category: 'Lifestyle', colour: 'White', gender: 'Boys' },
  { id: 'ks15', name: 'Nike Quest', image_url: shoe15, price: 58, category: 'Running', colour: 'Black', gender: 'Boys' },
  { id: 'ks16', name: 'Nike Pegasus', image_url: shoe16, price: 95, category: 'Running', colour: 'Blue', gender: 'Boys' },
  { id: 'ks17', name: 'Nike Zoom Freak', image_url: shoe17, price: 100, category: 'Basketball', colour: 'Green', gender: 'Girls' },
  { id: 'ks18', name: 'Nike MD Valiant', image_url: shoe18, price: 63, category: 'Lifestyle', colour: 'Blue', gender: 'Girls' },
  { id: 'ks19', name: 'Nike Manoa', image_url: shoe19, price: 82, category: 'Lifestyle', colour: 'Brown', gender: 'Girls' },
  { id: 'ks20', name: 'Nike Flex Plus', image_url: shoe20, price: 59, category: 'Running', colour: 'Black', gender: 'Girls' },
  { id: 'ks21', name: 'Nike Air Zoom', image_url: shoe21, price: 92, category: 'Running', colour: 'White', gender: 'Girls' },
  { id: 'ks22', name: 'Nike React Live', image_url: shoe22, price: 85, category: 'Training', colour: 'Black', gender: 'Girls' },
  { id: 'ks23', name: 'Nike Waffle One', image_url: shoe23, price: 78, category: 'Lifestyle', colour: 'White', gender: 'Girls' },
  { id: 'ks24', name: 'Nike Air More Uptempo', image_url: shoe24, price: 110, category: 'Basketball', colour: 'Black', gender: 'Girls' },
  { id: 'ks25', name: 'Nike Dynamo Go', image_url: shoe25, price: 60, category: 'Lifestyle', colour: 'Purple', gender: 'Girls', discount: 40 },
  { id: 'ks26', name: 'Nike Huarache Run', image_url: shoe26, price: 98, category: 'Lifestyle', colour: 'White', gender: 'Girls' },
  { id: 'ks27', name: 'Nike Presto', image_url: shoe27, price: 88, category: 'Lifestyle', colour: 'Black', gender: 'Girls' },
  { id: 'ks28', name: 'Nike Kyrie Flytrap', image_url: shoe28, price: 105, category: 'Basketball', colour: 'Black', gender: 'Girls' },
  { id: 'ks29', name: 'Nike LeBron Witness', image_url: shoe29, price: 115, category: 'Basketball', colour: 'White', gender: 'Girls' },
  { id: 'ks30', name: 'Nike Giannis Immortality', image_url: shoe30, price: 95, category: 'Basketball', colour: 'Grey', gender: 'Girls' },
  { id: 'ks31', name: 'Nike Crater Impact', image_url: shoe31, price: 75, category: 'Lifestyle', colour: 'Grey', gender: 'Girls' },
  { id: 'ks32', name: 'Nike Air Max SC', image_url: shoe32, price: 80, category: 'Lifestyle', colour: 'White', gender: 'Girls' },
];

const KidsShoes = () => {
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
    setModalProduct(null); // Close modal after adding to cart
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

  const filteredAndSortedProducts = kidsProducts
    .filter(product => {
      return product.name.toLowerCase().includes(searchQuery.toLowerCase());
    })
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
          {/* Sidebar for Filters */}
          {isSidebarOpen && (
            <div 
              className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
              onClick={() => setIsSidebarOpen(false)}
            ></div>
          )}
          <aside className={`fixed top-0 left-0 h-full w-72 bg-white z-40 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)] lg:overflow-y-auto lg:translate-x-0 lg:w-72 lg:flex-shrink-0 lg:bg-transparent scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100 text-base`}>
            <SideNavbar filters={filters} onFilterChange={handleFilterChange} onClose={() => setIsSidebarOpen(false)} genderOptions={['Boys', 'Girls']} />
          </aside>

          {/* Main Content - Product Grid */}
          <main className="flex-1 p-4 sm:p-6 md:p-10 bg-gray-100">
            <div className="flex justify-between items-center mb-6 md:mb-10">
              <h2 className="text-2xl mt-11 sm:text-4xl font-extrabold text-gray-900 border-l-4 border-blue-500 pl-4">
                Kids' Shoe Collection
              </h2>
              <button
                onClick={() => setIsSidebarOpen(true)}
                className="lg:hidden fixed bottom-6 right-6 z-40 flex items-center gap-2 text-white px-4 py-3 rounded-full shadow-lg transition-all duration-300 hover:scale-105 bg-gray-800 hover:bg-gray-700"
              >
                <FunnelIcon className="h-5 w-5" />
                Filters
              </button>
            </div>

            <nav className="mb-8 bg-white p-4 rounded-lg shadow">
              <ul className="flex flex-wrap justify-center gap-4 md:gap-6 ">
                {['Kids\' Shoes', 'Kids\' T-Shirts', 'Kids\' Joggers & Pants'].map((item) => {
                  const getPath = (itemName) => {
                    if (itemName === 'Kids\' Shoes') return '/kids-shoes';
                    if (itemName === 'Kids\' T-Shirts') return '/kids-tshirts'; // Example path
                    if (itemName === 'Kids\' Joggers & Pants') return '/kids-joggers-pant';
                    return '#';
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

export default KidsShoes;
         