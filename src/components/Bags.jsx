import React, { useState, useMemo } from 'react';
import { useCart } from './CartContext';
import { useLocation, Link } from 'react-router-dom';
import { FunnelIcon } from '@heroicons/react/24/solid';

import ProductCard from './ProductCard';
import ProductDetailModal from './ProductDetailModal';
import Notification from './Notification';
import Navbar from './Navbar';
import ShopMensSideNavbar from './ShopMensSideNavbar';
import { useWishlist } from './WishlistContext';



// --- ASSET IMPORTS for Bags ---
import bag1 from '../assets/bags/nike-bag1.webp';
import bag2 from '../assets/bags/nike-bag2.webp';
import bag3 from '../assets/bags/nike-bag3.webp';
import bag4 from '../assets/bags/nike-bag4.webp';
import bag5 from '../assets/bags/nike-bag5.webp';
import bag6 from '../assets/bags/nike-bag6.webp';
import bag7 from '../assets/bags/nike-bag7.webp';
import bag8 from '../assets/bags/nike-bag8.webp';
import bag9 from '../assets/bags/nike-bag9.webp';
import bag10 from '../assets/bags/nike-bag10.webp';
import bag11 from '../assets/bags/nike-bag11.webp';
import bag12 from '../assets/bags/nike-bag12.webp';
import bag13 from '../assets/bags/nike-bag13.webp';
import bag14 from '../assets/bags/nike-bag14.webp';
import bag15 from '../assets/bags/nike-bag15.webp';
import bag16 from '../assets/bags/nike-bag16.webp';
import bag17 from '../assets/bags/nike-bag17.webp';
import bag18 from '../assets/bags/nike-bag18.webp';
import bag19 from '../assets/bags/nike-bag19.webp';
import bag20 from '../assets/bags/nike-bag20.webp';
import bag21 from '../assets/bags/nike-bag21.webp';
import bag22 from '../assets/bags/nike-bag22.webp';
import bag23 from '../assets/bags/nike-bag23.webp';
import bag24 from '../assets/bags/nike-bag24.webp';
import bag25 from '../assets/bags/nike-bag25.webp';
import bag26 from '../assets/bags/nike-bag26.webp';
import bag27 from '../assets/bags/nike-bag27.webp';
import bag28 from '../assets/bags/nike-bag28.webp';
import bag29 from '../assets/bags/nike-bag29.webp';
import bag30 from '../assets/bags/nike-bag30.webp';
import bag31 from '../assets/bags/nike-bag31.webp';
import bag32 from '../assets/bags/nike-bag32.webp';
import bag33 from '../assets/bags/nike-bag33.webp';
import bag34 from '../assets/bags/nike-bag34.webp';
import bag35 from '../assets/bags/nike-bag35.webp';
import bag36 from '../assets/bags/nike-bag36.webp';
import bag37 from '../assets/bags/nike-bag37.webp';
import bag38 from '../assets/bags/nike-bag38.webp';
import bag39 from '../assets/bags/nike-bag39.webp';
import bag40 from '../assets/bags/nike-bag40.webp';
import bag41 from '../assets/bags/nike-bag41.webp';

// --- MOCK DATA for Bags ---
const bagProducts = [
  {
    id: 'bag1',
    name: 'Nike Brasilia Training Backpack',
    description: 'Durable design with plenty of space for your gear.',
    rating: 4.5,
    image_url: bag1,
    price: 40,
    discount: 10,
    category: 'Sports Bag',
    colorName: ['Black', 'Gray'],
    sizes: [], // Bags typically don't have sizes
  },
  {
    id: 'bag2',
    name: 'Nike Heritage Duffel Bag',
    description: 'Classic duffel bag for gym or travel.',
    rating: 4.2,
    image_url: bag2,
    price: 55,
    discount: 0,
    category: 'Sports Bag',
    colorName: ['Navy', 'White'],
    sizes: [],
  },
  {
    id: 'bag3',
    name: 'Nike Sportswear Essentials Hip Pack',
    description: 'Convenient storage for your essentials on the go.',
    rating: 4.8,
    image_url: bag3,
    price: 30,
    discount: 5,
    category: 'Casual Bag',
    colorName: ['Black'],
    sizes: [],
  },
  {
    id: 'bag4',
    name: 'Jordan Backpack',
    description: 'Stylish and functional backpack with Jordan branding.',
    rating: 4.6,
    image_url: bag4,
    price: 70,
    discount: 15,
    category: 'Casual Bag',
    colorName: ['Red', 'Black'],
    sizes: [],
  },
  {
    id: 'bag5',
    name: 'Nike Utility Power Training Backpack',
    description: 'Secure storage and comfortable carrying for your training gear.',
    rating: 4.9,
    image_url: bag5,
    price: 85,
    discount: 0,
    category: 'Sports Bag',
    colorName: ['Green', 'Gray'],
    sizes: [],
  },
  {
    id: 'bag6',
    name: 'Nike Academy Team Backpack',
    description: 'Durable backpack designed for soccer players.',
    rating: 4.7,
    image_url: bag6,
    price: 50,
    discount: 0,
    category: 'Sports Bag',
    colorName: ['Blue', 'Black'],
    sizes: [],
  },
  {
    id: 'bag7',
    name: 'Nike Radiate Training Tote Bag',
    description: 'Spacious tote bag for carrying your workout essentials.',
    rating: 4.4,
    image_url: bag7,
    price: 60,
    discount: 10,
    category: 'Office Bag',
    colorName: ['Purple', 'Gray'],
    sizes: [],
  },
  { id: 'bag8', name: 'Nike Elemental Backpack', description: 'A durable backpack for everyday use.', rating: 4.6, image_url: bag8, price: 45, discount: 0, category: 'Casual Bag', colorName: ['Pink', 'Black'], sizes: [] },
  { id: 'bag9', name: 'Nike Tech Hip Pack', description: 'Store your small essentials in style.', rating: 4.7, image_url: bag9, price: 35, discount: 0, category: 'Casual Bag', colorName: ['Black'], sizes: [] },
  { id: 'bag10', name: 'Jordan Jumpman Backpack', description: 'Iconic style meets everyday functionality.', rating: 4.8, image_url: bag10, price: 75, discount: 10, category: 'Casual Bag', colorName: ['Black', 'Red'], sizes: [] },
  { id: 'bag11', name: 'Nike Brasilia JDI Mini Backpack', description: 'Small but spacious for your daily adventures.', rating: 4.5, image_url: bag11, price: 30, discount: 0, category: 'Casual Bag', colorName: ['Rainbow'], sizes: [] },
  { id: 'bag12', name: 'Nike Hoops Elite Pro Backpack', description: 'Designed for basketball players, with ample storage.', rating: 4.9, image_url: bag12, price: 90, discount: 0, category: 'Sports Bag', colorName: ['Gray', 'Blue'], sizes: [] },
  { id: 'bag13', name: 'Nike Heritage Eugene Backpack', description: 'A retro-inspired bag with modern features.', rating: 4.7, image_url: bag13, price: 65, discount: 15, category: 'Casual Bag', colorName: ['Green', 'Yellow'], sizes: [] },
  { id: 'bag14', name: 'Nike One Training Backpack', description: 'The one bag for all your training needs.', rating: 4.8, image_url: bag14, price: 70, discount: 0, category: 'Sports Bag', colorName: ['Beige'], sizes: [] },
  { id: 'bag15', name: 'Nike RPM Utility Bag', description: 'A versatile bag for carrying your essentials.', rating: 4.6, image_url: bag15, price: 55, discount: 0, category: 'Casual Bag', colorName: ['Black'], sizes: [] },
  { id: 'bag16', name: 'Jordan Air Patrol Backpack', description: 'A spacious backpack with iconic Jordan style.', rating: 4.7, image_url: bag16, price: 80, discount: 0, category: 'Casual Bag', colorName: ['Camo'], sizes: [] },
  { id: 'bag17', name: 'Nike Sportswear RPM Duffel Bag', description: 'A durable duffel for weekend trips or the gym.', rating: 4.8, image_url: bag17, price: 100, discount: 20, category: 'Sports Bag', colorName: ['Black'], sizes: [] },
  { id: 'bag18', name: 'Nike Kids\' Brasilia Backpack', description: 'A smaller backpack for the young athlete.', rating: 4.5, image_url: bag18, price: 35, discount: 0, category: 'Casual Bag', colorName: ['Blue', 'Pink'], sizes: [] },
  { id: 'bag19', name: 'Nike Training Duffel Bag (Medium)', description: 'A medium-sized duffel for all your gear.', rating: 4.7, image_url: bag19, price: 50, discount: 10, category: 'Sports Bag', colorName: ['Gray'], sizes: [] },
  { id: 'bag20', name: 'Nike Heritage Swoosh Backpack', description: 'A classic backpack with a large Swoosh logo.', rating: 4.6, image_url: bag20, price: 40, discount: 0, category: 'Casual Bag', colorName: ['Red', 'White'], sizes: [] },
  { id: 'bag21', name: 'Nike Utility Heat Backpack', description: 'Designed to keep your gear cool and organized.', rating: 4.9, image_url: bag21, price: 80, discount: 0, category: 'Sports Bag', colorName: ['Black'], sizes: [] },
  { id: 'bag22', name: 'Nike One Luxe Training Tote', description: 'A versatile and stylish tote for all your needs.', rating: 4.8, image_url: bag22, price: 120, discount: 0, category: 'Office Bag', colorName: ['Black'], sizes: [] },
  { id: 'bag23', name: 'Nike Stash Duffel Bag', description: 'Packable and lightweight for convenient storage.', rating: 4.6, image_url: bag23, price: 45, discount: 5, category: 'Sports Bag', colorName: ['Orange', 'Black'], sizes: [] },
  { id: 'bag24', name: 'Nike Hayward Backpack', description: 'A classic backpack with a large main compartment.', rating: 4.7, image_url: bag24, price: 60, discount: 0, category: 'Casual Bag', colorName: ['Blue', 'White'], sizes: [] },
  { id: 'bag25', name: 'Jordan Monogram Duffel', description: 'Premium duffel with an all-over Jordan print.', rating: 4.9, image_url: bag25, price: 150, discount: 0, category: 'Casual Bag', colorName: ['Brown'], sizes: [] },
  { id: 'bag26', name: 'Nike Utility Speed Backpack', description: 'Keeps your gear close, secure and organized.', rating: 4.8, image_url: bag26, price: 75, discount: 10, category: 'Sports Bag', colorName: ['Gray', 'Black'], sizes: [] },
  { id: 'bag27', name: 'Nike Brasilia 9.5 Training Duffel', description: 'A durable duffel for all your training gear.', rating: 4.7, image_url: bag27, price: 45, discount: 0, category: 'Sports Bag', colorName: ['Black'], sizes: [] },
  { id: 'bag28', name: 'Nike Sportswear Futura 365 Crossbody', description: 'A small but mighty bag for your essentials.', rating: 4.6, image_url: bag28, price: 25, discount: 0, category: 'Casual Bag', colorName: ['Pink', 'White'], sizes: [] },
  { id: 'bag29', name: 'Nike Elite Pro Basketball Backpack', description: 'Designed for the serious basketball player.', rating: 4.9, image_url: bag29, price: 95, discount: 20, category: 'Sports Bag', colorName: ['Black', 'Gold'], sizes: [] },
  { id: 'bag30', name: 'Nike Gym Club Training Duffel', description: 'A lightweight and packable duffel for the gym.', rating: 4.5, image_url: bag30, price: 40, discount: 0, category: 'Sports Bag', colorName: ['Purple'], sizes: [] },
  { id: 'bag31', name: 'Nike Heritage Crossbody Bag', description: 'A classic design for everyday use.', rating: 4.7, image_url: bag31, price: 30, discount: 0, category: 'Casual Bag', colorName: ['Beige', 'Black'], sizes: [] },
  { id: 'bag32', name: 'Nike ACG Karst Backpack', description: 'Rugged and ready for your next outdoor adventure.', rating: 4.8, image_url: bag32, price: 100, discount: 0, category: 'Trekking Bag', colorName: ['Green', 'Orange'], sizes: [] },
  { id: 'bag33', name: 'Nike Shoe Box Bag', description: 'A clever way to store and transport your sneakers.', rating: 4.9, image_url: bag33, price: 35, discount: 10, category: 'Sports Bag', colorName: ['Orange'], sizes: [] },
  { id: 'bag34', name: 'Jordan Airborne Backpack', description: 'Classic Jordan style with everyday functionality.', rating: 4.6, image_url: bag34, price: 65, discount: 0, category: 'Casual Bag', colorName: ['Gray'], sizes: [] },
  { id: 'bag35', name: 'Nike Training Shoe Bag', description: 'Keep your shoes separate from your other gear.', rating: 4.7, image_url: bag35, price: 20, discount: 0, category: 'Sports Bag', colorName: ['Black'], sizes: [] },
  { id: 'bag36', 'name': 'Nike Elemental Premium Crossbody', 'description': 'Sleek and modern design for your essentials.', 'rating': 4.5, 'image_url': bag36, 'price': 35, 'discount': 0, 'category': 'Casual Bag', 'colorName': ['Olive'], 'sizes': [] },
  { id: 'bag37', name: 'Nike Utility Elite Backpack', description: 'Pro-level storage for the dedicated athlete.', rating: 4.9, image_url: bag37, price: 110, discount: 15, category: 'Sports Bag', colorName: ['Black'], sizes: [] },
  { id: 'bag38', name: 'Nike Heritage Waistpack', description: 'A retro-inspired fanny pack for hands-free storage.', rating: 4.6, image_url: bag38, price: 28, discount: 0, category: 'Casual Bag', colorName: ['Multi-Color'], sizes: [] },
  { id: 'bag39', name: 'Nike Run Race Day Backpack', description: 'Lightweight and streamlined for race day.', rating: 4.8, image_url: bag39, price: 90, discount: 0, category: 'Trekking Bag', colorName: ['Volt', 'Black'], sizes: [] },
  { id: 'bag40', name: 'Nike Brasilia Training Gym Sack', description: 'A simple, lightweight bag for quick trips.', rating: 4.5, image_url: bag40, price: 18, discount: 0, category: 'Sports Bag', colorName: ['Red', 'Black'], sizes: [] },
  { id: 'bag41', name: 'Nike Sportswear RPM Backpack', description: 'A durable, multi-purpose backpack for all your needs.', rating: 4.8, image_url: bag41, price: 90, discount: 20, category: 'Trekking Bag', colorName: ['Camo', 'Black'], sizes: [] },
];

const Bags = () => {
  const pageTitle = "Bags";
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

  const availableColors = useMemo(() => [...new Set(bagProducts.flatMap(p => p.colorName || []))], []);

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
    return bagProducts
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
          <Navbar products={bagProducts} searchQuery={searchQuery} setSearchQuery={setSearchQuery} isSearchOpen={isSearchOpen} setIsSearchOpen={setIsSearchOpen} />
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
          <nav className="mb-8 bg-white p-4 rounded-lg shadow">
            <ul className="flex flex-wrap justify-center gap-4 md:gap-6 ">
              {['Men\'s T-Shirts', 'Men\'s Lowerpant', 'Bags', 'Nike Waterbottle', 'Shoes & Gloves', 'Nike Jacket'].map((item) => {
                const getPath = (itemName) => {
                  if (itemName === 'Men\'s T-Shirts') return '/mens-tshirts';
                  if (itemName === 'Men\'s Lowerpant') return '/mens-lowerpant';
                  if (itemName === 'Bags') return '/bags';
                  if (itemName === 'Nike Waterbottle') return '/nike-waterbottle';
                  if (itemName === 'Shoes & Gloves') return '/nike-footballer-shoes-gloves';
                  if (itemName === 'Nike Jacket') return '/nike-jackets';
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

export default Bags;