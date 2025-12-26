/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';
import ProductCard from './ProductCard';
import ShopMensSideNavbar from './ShopMensSideNavbar';
import ProductDetailModal from './ProductDetailModal';
import Notification from './Notification';
import { FunnelIcon } from '@heroicons/react/24/solid';
import Navbar from './Navbar';
import { useCart } from './CartContext';
import { useLocation, Link } from 'react-router-dom';
import { useWishlist } from './WishlistContext';


// --- ASSET IMPORTS for Nike Jackets (assuming these assets exist in src/assets/jackets/) ---
import jacket1 from '../assets/jackets/nike-jacket1.avif';
import jacket2 from '../assets/jackets/nike-jacket2.avif';
import jacket3 from '../assets/jackets/nike-jacket3.avif';
import jacket4 from '../assets/jackets/nike-jacket4.avif';
import jacket5 from '../assets/jackets/nike-jacket5.avif';
import jacket6 from '../assets/jackets/nike-jacket6.avif';
import jacket7 from '../assets/jackets/nike-jacket7.avif';
import jacket8 from '../assets/jackets/nike-jacket8.avif';
import jacket9 from '../assets/jackets/nike-jacket9.avif';
import jacket10 from '../assets/jackets/nike-jacket10.avif';
import jacket11 from '../assets/jackets/nike-jacket11.avif';
import jacket12 from '../assets/jackets/nike-jacket12.avif';
import jacket13 from '../assets/jackets/nike-jacket13.avif';
import jacket14 from '../assets/jackets/nike-jacket14.avif';
import jacket15 from '../assets/jackets/nike-jacket15.avif';
import jacket16 from '../assets/jackets/nike-jacket16.avif';
import jacket17 from '../assets/jackets/nike-jacket17.avif';
import jacket18 from '../assets/jackets/nike-jacket18.avif';
import jacket19 from '../assets/jackets/nike-jacket19.avif';
import jacket20 from '../assets/jackets/nike-jacket20.avif';
import jacket21 from '../assets/jackets/nike-jacket21.avif';
import jacket22 from '../assets/jackets/nike-jacket22.avif';
import jacket23 from '../assets/jackets/nike-jacket23.avif';
import jacket24 from '../assets/jackets/nike-jacket24.avif';
import jacket25 from '../assets/jackets/nike-jacket25.avif';
import jacket26 from '../assets/jackets/nike-jacket26.avif';
import jacket27 from '../assets/jackets/nike-jacket27.avif';
import jacket28 from '../assets/jackets/nike-jacket28.avif';
import jacket29 from '../assets/jackets/nike-jacket29.avif';
import jacket30 from '../assets/jackets/nike-jacket30.avif';
import jacket31 from '../assets/jackets/nike-jacket31.avif';
import jacket32 from '../assets/jackets/nike-jacket32.avif';

// --- MOCK DATA for Nike Jackets ---
export const jacketProducts = [
  {
    id: 'jacket1',
    name: 'Nike Sportswear Windrunner',
    description: 'A classic running-inspired jacket with a modern look.',
    rating: 4.8,
    image_url: jacket1,
    price: 100,
    discount: 10,
    category: 'Lifestyle',
    colorName: ['Black', 'White'],
    sizes: [{ size: 'S', available: true }, { size: 'M', available: true }, { size: 'L', available: false }],
  },
  {
    id: 'jacket2',
    name: 'Nike ACG "Storm-FIT" Cascade Rains',
    description: 'Waterproof and breathable for any adventure.',
    rating: 4.9,
    image_url: jacket2,
    price: 180,
    discount: 0,
    category: 'Running',
    colorName: ['Green', 'Black'],
    sizes: [{ size: 'M', available: true }, { size: 'L', available: true }, { size: 'XL', available: true }],
  },
  {
    id: 'jacket3',
    name: 'Nike Sportswear Tech Fleece',
    description: 'Lightweight warmth and a premium feel.',
    rating: 4.7,
    image_url: jacket3,
    price: 130,
    discount: 0,
    category: 'Training',
    colorName: ['Grey', 'Black'],
    sizes: [{ size: 'S', available: false }, { size: 'M', available: true }, { size: 'L', available: true }],
  },
  {
    id: 'jacket4',
    name: 'Nike Bomber Jacket',
    description: 'A timeless style with a comfortable fit.',
    rating: 4.6,
    image_url: jacket4,
    price: 150,
    discount: 20,
    category: 'Casual Wear',
    colorName: ['Olive', 'Black'],
    sizes: [{ size: 'M', available: true }, { size: 'L', available: true }, { size: 'XL', available: false }],
  },
  // Dynamically generated jackets from 5 to 32
  ...Array.from({ length: 28 }, (_, i) => {
    const jacketImages = [
      jacket5, jacket6, jacket7, jacket8, jacket9, jacket10,
      jacket11, jacket12, jacket13, jacket14, jacket15, jacket16,
      jacket17, jacket18, jacket19, jacket20, jacket21, jacket22,
      jacket23, jacket24, jacket25, jacket26, jacket27, jacket28,
      jacket29, jacket30, jacket31, jacket32
    ];
    const colorOptions = [['Blue', 'White'], ['Black', 'Grey'], ['Red', 'Black'], ['Green', 'Yellow']];
    const categoryOptions = ['Sports', 'Lifestyle', 'Running', 'Football', 'Training', 'Casual Wear'];

    return {
      id: `jacket${i + 5}`,
      name: `Nike Running Jacket ${i + 5}`,
      description: 'Stylish and comfortable for all seasons.',
      rating: parseFloat((4.2 + (i % 7) / 10).toFixed(1)),
      image_url: jacketImages[i],
      price: 110 + (i * 5),
      discount: i % 5 === 0 ? 15 : 0,
      category: categoryOptions[i % categoryOptions.length],
      colorName: colorOptions[i % colorOptions.length],
      sizes: [
        { size: 'S', available: i % 3 !== 0 },
        { size: 'M', available: true },
        { size: 'L', available: true },
        { size: 'XL', available: i % 2 === 0 },
      ],
    };
  }),
];

const NikeJacket = () => {
  const { addToCart } = useCart();
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [notification, setNotification] = useState({ show: false, message: '' });
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const location = useLocation();
  const { isInWishlist } = useWishlist();
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('default');
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const [filters, setFilters] = useState({
    discount: null,
    category: [],
    colour: [],
    priceRange: null,
  });

  const isFilterActive = filters.discount || filters.category.length > 0 || filters.colour.length > 0 || filters.priceRange;

  const availableColors = [...new Set(jacketProducts.flatMap(p => p.colorName))];

   const showNotification = (message) => {
    setNotification({ show: true, message });
    setTimeout(() => {
      setNotification({ show: false, message: '' });
    }, 3000);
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

  const filteredProducts = jacketProducts
    .filter(product => {
      return product.name.toLowerCase().includes(searchQuery.toLowerCase());
    })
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

  return (
    <>
      <Notification message={notification.message} show={notification.show} />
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

      <div className={`flex ${isSearchOpen ? 'pt-0' : 'pt-16'}`}>
        {isFilterOpen && (
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
            onClick={() => setIsFilterOpen(false)}
          ></div>
        )}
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
            <h1 className="text-2xl mt-11 sm:text-4xl font-extrabold text-gray-900 border-l-4 border-blue-500 pl-4">
              Nike Jackets
            </h1>
            <button
              onClick={() => setIsFilterOpen(true)}
              className={`lg:hidden fixed bottom-6 right-6 z-40 flex items-center gap-2 text-white px-4 py-3 rounded-full shadow-lg transition-all duration-300 hover:scale-105 ${isFilterActive ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-800 hover:bg-gray-700'}`}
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
    </>
  );
};

export default NikeJacket;