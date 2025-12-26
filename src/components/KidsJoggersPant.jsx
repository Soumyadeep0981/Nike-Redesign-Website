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

// Import images for boys' lower pants (joggers)
import pant1 from '../assets/boys-lowerpant/pant1.avif';
import pant2 from '../assets/boys-lowerpant/pant2.avif';
import pant3 from '../assets/boys-lowerpant/pant3.avif';
import pant4 from '../assets/boys-lowerpant/pant4.avif';
import pant5 from '../assets/boys-lowerpant/pant5.avif';
import pant6 from '../assets/boys-lowerpant/pant6.avif';
import pant7 from '../assets/boys-lowerpant/pant7.avif';
import pant8 from '../assets/boys-lowerpant/pant8.avif';
import pant9 from '../assets/boys-lowerpant/pant9.avif';
import pant10 from '../assets/boys-lowerpant/pant10.avif';

// Import images for girls' lower pants (joggers)
import girlPant1 from '../assets/girls-lowerpant/pant1.avif';
import girlPant2 from '../assets/girls-lowerpant/pant2.avif';
import girlPant3 from '../assets/girls-lowerpant/pant3.avif';
import girlPant4 from '../assets/girls-lowerpant/pant4.avif';
import girlPant5 from '../assets/girls-lowerpant/pant5.avif';
import girlPant6 from '../assets/girls-lowerpant/pant6.avif';
import girlPant7 from '../assets/girls-lowerpant/pant7.avif';
import girlPant8 from '../assets/girls-lowerpant/pant8.avif';
import girlPant9 from '../assets/girls-lowerpant/pant9.avif';
import girlPant10 from '../assets/girls-lowerpant/pant10.avif';
import girlPant11 from '../assets/girls-lowerpant/pant11.avif';
import girlPant12 from '../assets/girls-lowerpant/pant12.avif';
import girlPant13 from '../assets/girls-lowerpant/pant13.avif';
import girlPant14 from '../assets/girls-lowerpant/pant14.avif';
import girlPant15 from '../assets/girls-lowerpant/pant15.avif';
import girlPant16 from '../assets/girls-lowerpant/pant16.avif';
import girlPant17 from '../assets/girls-lowerpant/pant17.avif';
import girlPant18 from '../assets/girls-lowerpant/pant18.avif';
import girlPant19 from '../assets/girls-lowerpant/pant19.avif';

export const kidsJoggersPantProducts = [
  { id: 'kjp1', name: 'Nike Tech Fleece Joggers', image_url: pant1, price: 55, category: 'Lifestyle', colour: 'Black', gender: 'Boys' },
  { id: 'kjp2', name: 'Nike Sportswear Club Fleece Joggers', image_url: pant2, price: 50, category: 'Lifestyle', colour: 'Grey', gender: 'Boys', discount: 10 },
  { id: 'kjp3', name: 'Jordan Jumpman Fleece Pants', image_url: pant3, price: 60, category: 'Basketball', colour: 'Red', gender: 'Boys' },
  { id: 'kjp4', name: 'Nike Dri-FIT Academy Pants', image_url: pant4, price: 45, category: 'Training', colour: 'Blue', gender: 'Boys' },
  { id: 'kjp5', name: 'Nike Sportswear Repeat Fleece Joggers', image_url: pant5, price: 58, category: 'Lifestyle', colour: 'Black', gender: 'Boys' },
  { id: 'kjp6', name: 'Nike Pro Dri-FIT Tights', image_url: pant6, price: 40, category: 'Training', colour: 'Black', gender: 'Boys', discount: 15 },
  { id: 'kjp7', name: 'Nike Sportswear Tech Fleece Pants', image_url: pant7, price: 65, category: 'Lifestyle', colour: 'Green', gender: 'Boys' },
  { id: 'kjp8', name: 'Nike Therma-FIT Pants', image_url: pant8, price: 52, category: 'Training', colour: 'Navy', gender: 'Boys' },
  { id: 'kjp9', name: 'Nike Sportswear Club Cargo Pants', image_url: pant9, price: 55, category: 'Lifestyle', colour: 'Khaki', gender: 'Boys' },
  { id: 'kjp10', name: 'Nike Dri-FIT Tapered Training Pants', image_url: pant10, price: 48, category: 'Training', colour: 'Black', gender: 'Boys' },

  // Girls' Joggers and Pants
  { id: 'gjp1', name: 'Nike Sportswear Essential Fleece Pants', image_url: girlPant1, price: 50, category: 'Lifestyle', colour: 'Pink', gender: 'Girls' },
  { id: 'gjp2', name: 'Nike Dri-FIT One Leggings', image_url: girlPant2, price: 45, category: 'Training', colour: 'Black', gender: 'Girls', discount: 10 },
  { id: 'gjp3', name: 'Nike Sportswear Club Fleece Pants', image_url: girlPant3, price: 52, category: 'Lifestyle', colour: 'Grey', gender: 'Girls' },
  { id: 'gjp4', name: 'Jordan Essentials Fleece Pants', image_url: girlPant4, price: 58, category: 'Basketball', colour: 'Black', gender: 'Girls' },
  { id: 'gjp5', name: 'Nike Sportswear Trend Fleece Pants', image_url: girlPant5, price: 60, category: 'Lifestyle', colour: 'Purple', gender: 'Girls' },
  { id: 'gjp6', name: 'Nike Yoga Dri-FIT Pants', image_url: girlPant6, price: 55, category: 'Training', colour: 'Black', gender: 'Girls', discount: 20 },
  { id: 'gjp7', name: 'Nike Sportswear Tech Fleece Joggers', image_url: girlPant7, price: 65, category: 'Lifestyle', colour: 'Pink', gender: 'Girls' },
  { id: 'gjp8', name: 'Nike Pro Warm Tights', image_url: girlPant8, price: 50, category: 'Training', colour: 'Black', gender: 'Girls' },
  { id: 'gjp9', name: 'Nike Sportswear Air Pants', image_url: girlPant9, price: 55, category: 'Lifestyle', colour: 'White', gender: 'Girls' },
  { id: 'gjp10', name: 'Nike Dri-FIT Academy Soccer Pants', image_url: girlPant10, price: 48, category: 'Training', colour: 'Blue', gender: 'Girls' },
  { id: 'gjp11', name: 'Nike Sportswear Icon Fleece Joggers', image_url: girlPant11, price: 54, category: 'Lifestyle', colour: 'Green', gender: 'Girls' },
  { id: 'gjp12', name: 'Nike One Luxe Leggings', image_url: girlPant12, price: 60, category: 'Training', colour: 'Black', gender: 'Girls' },
  { id: 'gjp13', name: 'Nike Sportswear Jersey Pants', image_url: girlPant13, price: 45, category: 'Lifestyle', colour: 'Grey', gender: 'Girls', discount: 25 },
  { id: 'gjp14', name: 'Nike Dri-FIT Trophy Training Tights', image_url: girlPant14, price: 40, category: 'Training', colour: 'Black', gender: 'Girls' },
  { id: 'gjp15', name: 'Nike Sportswear Woven Pants', image_url: girlPant15, price: 58, category: 'Lifestyle', colour: 'Khaki', gender: 'Girls' },
  { id: 'gjp16', name: 'Jordan Brooklyn Fleece Pants', image_url: girlPant16, price: 62, category: 'Basketball', colour: 'Red', gender: 'Girls' },
  { id: 'gjp17', name: 'Nike Go for Gold Leggings', image_url: girlPant17, price: 45, category: 'Training', colour: 'Black', gender: 'Girls' },
  { id: 'gjp18', name: 'Nike Sportswear Favorites Leggings', image_url: girlPant18, price: 38, category: 'Lifestyle', colour: 'Black', gender: 'Girls' },
  { id: 'gjp19', name: 'Nike Dri-FIT Epic Fast Running Tights', image_url: girlPant19, price: 55, category: 'Training', colour: 'Black', gender: 'Girls' },
];

const KidsJoggersPant = () => {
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
    gender: [], // Default to Boys as these are boys' lower pants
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
    setFilters({ discount: null, gender: [], category: [], colour: [] }); // Reset gender to Boys
  };

  const filteredAndSortedProducts = kidsJoggersPantProducts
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
              <h2 className="text-2xl mt-11 sm:text-4xl font-extrabold text-gray-900 border-l-4 border-green-500 pl-4">
                Kids' Joggers & Pants Collection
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
                    if (itemName === 'Kids\' T-Shirts') return '/kids-tshirts';
                    if (itemName === 'Kids\' Joggers & Pants') return '/kids-joggers-pant';
                    return '#';
                  };
                  const path = getPath(item);
                  const isActive = location.pathname === path;

                  return (
                    <li key={item}>
                      <Link
                        to={path}
                        className={`font-semibold transition-colors pb-1 border-b-2 ${isActive ? 'text-green-600 border-green-500' : 'text-gray-700 border-transparent hover:text-green-600 hover:border-green-500'}`}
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
                  className="w-full sm:w-auto flex-grow px-4 py-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500"
                />
              <div className="flex items-center gap-4 w-full sm:w-auto">
                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="px-4 py-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500">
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
      <ProductDetailModal product={modalProduct} onClose={() => setModalProduct(null)} onAddToCart={handleAddToCart} isInWishlist={modalProduct ? isInWishlist(modalProduct.id) : false} />
    </div>
  );
};

export default KidsJoggersPant;