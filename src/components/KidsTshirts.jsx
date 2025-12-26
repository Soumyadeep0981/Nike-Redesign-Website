import React, { useState } from 'react';
import Navbar from './Navbar'; // For the navigation bar
import ProductDetailModal from './ProductDetailModal'; // For the product popup
import Notification from './Notification'; // For user feedback
import { useCart } from './CartContext'; // To add items to cart
import { useWishlist } from './WishlistContext'; // To manage wishlist
import { useLocation } from 'react-router-dom'; // To get current path
import { Link } from 'react-router-dom';
import { FunnelIcon } from "@heroicons/react/24/solid";
import SideNavbar from './SideNavbar';
import ProductCard from './ProductCard';

// Import all 18 t-shirt images from the kids-tshirts folder
import tshirt1 from '../assets/boys-tshirts/tshirt1.avif';
import tshirt2 from '../assets/boys-tshirts/tshirt2.avif';
import tshirt3 from '../assets/boys-tshirts/tshirt3.avif';
import tshirt4 from '../assets/boys-tshirts/tshirt4.avif';
import tshirt5 from '../assets/boys-tshirts/tshirt5.avif';
import tshirt6 from '../assets/boys-tshirts/tshirt6.avif';
import tshirt7 from '../assets/boys-tshirts/tshirt7.avif';
import tshirt8 from '../assets/boys-tshirts/tshirt8.avif';
import tshirt9 from '../assets/boys-tshirts/tshirt9.avif';
import tshirt10 from '../assets/boys-tshirts/tshirt10.avif';
import tshirt11 from '../assets/boys-tshirts/tshirt11.avif';
import tshirt12 from '../assets/boys-tshirts/tshirt12.avif';
import tshirt13 from '../assets/boys-tshirts/tshirt13.avif';
import tshirt14 from '../assets/boys-tshirts/tshirt14.avif';
import tshirt15 from '../assets/boys-tshirts/tshirt15.avif';
import tshirt16 from '../assets/boys-tshirts/tshirt16.avif';
import tshirt17 from '../assets/boys-tshirts/tshirt17.avif';
import tshirt18 from '../assets/boys-tshirts/tshirt18.avif';

// Import all 18 t-shirt images from the girls-tshirts folder
import girlTshirt1 from '../assets/girls-tshirts/tshirt1.avif';
import girlTshirt2 from '../assets/girls-tshirts/tshirt2.avif';
import girlTshirt3 from '../assets/girls-tshirts/tshirt3.avif';
import girlTshirt4 from '../assets/girls-tshirts/tshirt4.avif';
import girlTshirt5 from '../assets/girls-tshirts/tshirt5.avif';
import girlTshirt6 from '../assets/girls-tshirts/tshirt6.avif';
import girlTshirt7 from '../assets/girls-tshirts/tshirt7.avif';
import girlTshirt8 from '../assets/girls-tshirts/tshirt8.avif';
import girlTshirt9 from '../assets/girls-tshirts/tshirt9.avif';
import girlTshirt10 from '../assets/girls-tshirts/tshirt10.avif';
import girlTshirt11 from '../assets/girls-tshirts/tshirt11.avif';
import girlTshirt12 from '../assets/girls-tshirts/tshirt12.avif';
import girlTshirt13 from '../assets/girls-tshirts/tshirt13.avif';
import girlTshirt14 from '../assets/girls-tshirts/tshirt14.avif';
import girlTshirt15 from '../assets/girls-tshirts/tshirt15.avif';
import girlTshirt16 from '../assets/girls-tshirts/tshirt16.avif';
import girlTshirt17 from '../assets/girls-tshirts/tshirt17.avif';
import girlTshirt18 from '../assets/girls-tshirts/tshirt18.avif';

export const kidsTshirtsProducts = [
  // Mix of Boys' and Girls' T-shirts
  { id: 'kt1', name: 'Nike Sportswear', image_url: tshirt1, price: 25, category: 'Lifestyle', colour: 'Black', gender: 'Boys' },
  { id: 'gt1', name: 'Nike Sportswear Essential', image_url: girlTshirt1, price: 25, category: 'Lifestyle', colour: 'White', gender: 'Girls' },
  { id: 'kt2', name: 'Jordan Flight', image_url: tshirt2, price: 30, category: 'Basketball', colour: 'White', gender: 'Boys', discount: 10 },
  { id: 'gt2', name: 'Nike Dri-FIT One', image_url: girlTshirt2, price: 28, category: 'Training', colour: 'Pink', gender: 'Girls', discount: 15 },
  { id: 'kt3', name: 'Nike Dri-FIT Tee', image_url: tshirt3, price: 28, category: 'Training', colour: 'Blue', gender: 'Boys' },
  { id: 'gt3', name: 'Nike Graphic Crop Top', image_url: girlTshirt3, price: 30, category: 'Lifestyle', colour: 'Black', gender: 'Girls' },
  { id: 'kt4', name: 'Nike Graphic Tee', image_url: tshirt4, price: 22, category: 'Lifestyle', colour: 'Red', gender: 'Boys' },
  { id: 'gt4', name: 'Jordan "Air" T-Shirt', image_url: girlTshirt4, price: 26, category: 'Basketball', colour: 'Red', gender: 'Girls' },
  { id: 'kt5', name: 'Nike Pro', image_url: tshirt5, price: 35, category: 'Training', colour: 'Grey', gender: 'Boys' },
  { id: 'gt5', name: 'Nike Yoga Dri-FIT', image_url: girlTshirt5, price: 32, category: 'Training', colour: 'Purple', gender: 'Girls' },
  { id: 'kt6', name: 'Nike "Just Do It."', image_url: tshirt6, price: 25, category: 'Lifestyle', colour: 'Black', gender: 'Boys', discount: 20 },
  { id: 'gt6', name: 'Nike Sportswear "Futura"', image_url: girlTshirt6, price: 24, category: 'Lifestyle', colour: 'Yellow', gender: 'Girls', discount: 25 },
  { id: 'kt7', name: 'Nike Academy', image_url: tshirt7, price: 32, category: 'Training', colour: 'Green', gender: 'Boys' },
  { id: 'gt7', name: 'Nike Dri-FIT Legend Tee', image_url: girlTshirt7, price: 28, category: 'Training', colour: 'Blue', gender: 'Girls' },
  { id: 'kt8', name: 'Nike Long Sleeve', image_url: tshirt8, price: 35, category: 'Lifestyle', colour: 'White', gender: 'Boys' },
  { id: 'gt8', name: 'Nike Long-Sleeve Graphic', image_url: girlTshirt8, price: 35, category: 'Lifestyle', colour: 'White', gender: 'Girls' },
  { id: 'kt9', name: 'Nike Icon Futura', image_url: tshirt9, price: 24, category: 'Lifestyle', colour: 'Black', gender: 'Boys' },
  { id: 'gt9', name: 'Nike Sportswear Club Fleece', image_url: girlTshirt9, price: 27, category: 'Lifestyle', colour: 'Grey', gender: 'Girls' },
  { id: 'kt10', name: 'Nike Sportswear Club', image_url: tshirt10, price: 28, category: 'Lifestyle', colour: 'Pink', gender: 'Boys' },
  { id: 'gt10', name: 'Nike "Just Do It." Boxy Tee', image_url: girlTshirt10, price: 25, category: 'Lifestyle', colour: 'Black', gender: 'Girls' },
  { id: 'kt11', name: 'Nike Dri-FIT One', image_url: tshirt11, price: 26, category: 'Training', colour: 'Purple', gender: 'Boys', discount: 30 },
  { id: 'gt11', name: 'Nike Dri-FIT Trophy', image_url: girlTshirt11, price: 26, category: 'Training', colour: 'Green', gender: 'Girls', discount: 35 },
  { id: 'kt12', name: 'Nike Graphic Print', image_url: tshirt12, price: 25, category: 'Lifestyle', colour: 'White', gender: 'Boys' },
  { id: 'gt12', name: 'Nike Sportswear Daisy', image_url: girlTshirt12, price: 25, category: 'Lifestyle', colour: 'White', gender: 'Girls' },
  { id: 'kt13', name: 'Jordan Essentials Tee', image_url: tshirt13, price: 30, category: 'Basketball', colour: 'Black', gender: 'Boys' },
  { id: 'gt13', name: 'Jordan Flight Essentials', image_url: girlTshirt13, price: 30, category: 'Basketball', colour: 'Black', gender: 'Girls' },
  { id: 'kt14', name: 'Nike Boxy Tee', image_url: tshirt14, price: 28, category: 'Lifestyle', colour: 'Yellow', gender: 'Boys' },
  { id: 'gt14', name: 'Nike Sportswear Boxy', image_url: girlTshirt14, price: 28, category: 'Lifestyle', colour: 'Pink', gender: 'Girls' },
  { id: 'kt15', name: 'Nike Trophy', image_url: tshirt15, price: 25, category: 'Training', colour: 'Blue', gender: 'Boys' },
  { id: 'gt15', name: 'Nike Dri-FIT Graphic', image_url: girlTshirt15, price: 25, category: 'Training', colour: 'Blue', gender: 'Girls' },
  { id: 'kt16', name: 'Nike Sport Daisy', image_url: tshirt16, price: 27, category: 'Lifestyle', colour: 'White', gender: 'Boys', discount: 40 },
  { id: 'gt16', name: 'Nike Sportswear "Heart"', image_url: girlTshirt16, price: 27, category: 'Lifestyle', colour: 'White', gender: 'Girls', discount: 45 },
  { id: 'kt17', name: 'Nike "Heart" Tee', image_url: tshirt17, price: 24, category: 'Lifestyle', colour: 'Pink', gender: 'Boys' },
  { id: 'gt17', name: 'Nike Icon Clash', image_url: girlTshirt17, price: 24, category: 'Lifestyle', colour: 'Pink', gender: 'Girls' },
  { id: 'kt18', name: 'Nike Dri-FIT Legend', image_url: tshirt18, price: 30, category: 'Training', colour: 'Black', gender: 'Boys' },
  { id: 'gt18', name: 'Nike Dri-FIT Legend', image_url: girlTshirt18, price: 30, category: 'Training', colour: 'Black', gender: 'Girls' },
];

const KidsTshirts = () => {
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

  const filteredAndSortedProducts = kidsTshirtsProducts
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
                Kids' T-Shirt Collection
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
                {['Kids\' Shoes', 'Kids\' T-Shirts', 'Kids\' Joggers & Pants',].map((item) => {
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

export default KidsTshirts;