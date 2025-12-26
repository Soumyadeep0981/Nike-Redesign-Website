import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { FunnelIcon } from '@heroicons/react/24/solid';
import ProductDetailModel from './ProductDetailModel';
import ProductCard from './ProductCard';
import Notification from './Notification';
import { useCart } from './CartContext';
import { useWishlist } from './WishlistContext';
import ShopMensSideNavbar from './ShopMensSideNavbar';
import Navbar from './Navbar';
import WomenSubNav from './WomenSubNav';

// In a real app, you'd import these from your assets
import shoe1 from '../assets/women-shoes/women-shoe1.avif';
import shoe2 from '../assets/women-shoes/women-shoe2.avif';
import shoe3 from '../assets/women-shoes/women-shoe3.avif';
import shoe4 from '../assets/women-shoes/women-shoe4.avif';
import shoe5 from '../assets/women-shoes/women-shoe5.avif';
import shoe6 from '../assets/women-shoes/women-shoe6.avif';
import shoe7 from '../assets/women-shoes/women-shoe7.avif';
import shoe8 from '../assets/women-shoes/women-shoe8.avif';
import shoe9 from '../assets/women-shoes/women-shoe9.avif';
import shoe10 from '../assets/women-shoes/women-shoe10.avif';
import shoe11 from '../assets/women-shoes/women-shoe11.avif';
import shoe12 from '../assets/women-shoes/women-shoe12.avif';
import shoe13 from '../assets/women-shoes/women-shoe13.avif';
import shoe14 from '../assets/women-shoes/women-shoe14.avif';
import shoe15 from '../assets/women-shoes/women-shoe15.avif';
import shoe16 from '../assets/women-shoes/women-shoe16.avif';
import shoe17 from '../assets/women-shoes/women-shoe17.avif';
import shoe18 from '../assets/women-shoes/women-shoe18.avif';
import shoe19 from '../assets/women-shoes/women-shoe19.avif';
import shoe20 from '../assets/women-shoes/women-shoe20.avif';
import shoe21 from '../assets/women-shoes/women-shoe21.avif';
import shoe22 from '../assets/women-shoes/women-shoe22.avif';
import shoe23 from '../assets/women-shoes/women-shoe23.avif';
import shoe24 from '../assets/women-shoes/women-shoe24.avif';
import shoe25 from '../assets/women-shoes/women-shoe25.avif';
import shoe26 from '../assets/women-shoes/women-shoe26.avif';
import shoe27 from '../assets/women-shoes/women-shoe27.avif';

// Mock data for women's shoes. In a real app, this would come from an API.
const shoesData = [
  {
    id: 1,
    name: 'Nike Air Max 270',
    price: 150,
    image: shoe1,
    category: "Lifestyle",
    colorName: ['Black', 'Pink'],
    discount: 10,
    rating: 4.8,
    sizes: [{ size: 7, available: true }, { size: 8, available: true }, { size: 9, available: false }],
  },
  {
    id: 2,
    name: 'Nike React Infinity Run',
    price: 160,
    image: shoe2,
    category: "Running",
    colorName: ['White', 'Blue'],
    discount: 0,
    rating: 4.7,
    sizes: [{ size: 7, available: true }, { size: 8, available: true }, { size: 9, available: true }],
  },
  {
    id: 3,
    name: 'Nike Air Force 1 \'07',
    price: 90,
    image: shoe3,
    category: "Classic",
    colorName: ['White'],
    discount: 0,
    rating: 4.9,
    sizes: [{ size: 6, available: true }, { size: 7, available: true }, { size: 8, available: true }],
  },
  {
    id: 4,
    name: 'Nike Blazer Mid \'77',
    price: 100,
    image: shoe4,
    category: "Retro",
    colorName: ['White', 'Black'],
    discount: 15,
    rating: 4.6,
    sizes: [{ size: 7, available: false }, { size: 8, available: true }, { size: 9, available: true }],
  },
  {
    id: 5,
    name: 'Nike Zoom Fly 5',
    price: 170,
    image: shoe5,
    category: "Running",
    colorName: ['Pink', 'Orange'],
    discount: 0,
    rating: 4.7,
    sizes: [{ size: 8, available: true }, { size: 9, available: true }, { size: 10, available: true }],
  },
  {
    id: 6,
    name: 'Nike Pegasus Trail',
    price: 140,
    image: shoe6,
    category: "Trail Running",
    colorName: ['Green', 'Brown'],
    discount: 0,
    rating: 4.5,
    sizes: [{ size: 7, available: true }, { size: 8, available: true }, { size: 9, available: true }],
  },
  {
    id: 7,
    name: 'Nike Free Metcon 5',
    price: 120,
    image: shoe7,
    category: "Training",
    colorName: ['Black', 'White'],
    discount: 20,
    rating: 4.8,
    sizes: [{ size: 6, available: true }, { size: 7, available: true }, { size: 8, available: false }],
  },
  {
    id: 8,
    name: 'Nike Waffle Debut',
    price: 75,
    image: shoe8,
    category: "Lifestyle",
    colorName: ['White', 'Sail'],
    discount: 0,
    rating: 4.4,
    sizes: [{ size: 7, available: true }, { size: 8, available: true }, { size: 9, available: true }],
  },
  {
    id: 9,
    name: 'Nike Air Max 90 Futura',
    price: 150,
    image: shoe9,
    category: "Classic",
    colorName: ['Grey', 'Pink'],
    discount: 0,
    rating: 4.6,
    sizes: [{ size: 8, available: true }, { size: 9, available: true }, { size: 10, available: true }],
  },
  {
    id: 10,
    name: 'Nike Invincible 3',
    price: 180,
    image: shoe10,
    category: "Running",
    colorName: ['White', 'Blue'],
    discount: 0,
    rating: 4.9,
    sizes: [{ size: 7, available: true }, { size: 8, available: true }, { size: 9, available: true }],
  },
  {
    id: 11,
    name: 'Nike Dunk Low',
    price: 110,
    image: shoe11,
    category: "Skateboarding",
    colorName: ['Pink', 'White'],
    discount: 0,
    rating: 4.7,
    sizes: [{ size: 6, available: true }, { size: 7, available: true }, { size: 8, available: true }],
  },
  {
    id: 12,
    name: 'Nike Air Huarache',
    price: 125,
    image: shoe12,
    category: "Retro",
    colorName: ['White', 'Purple'],
    discount: 25,
    rating: 4.5,
    sizes: [{ size: 7, available: true }, { size: 8, available: true }, { size: 9, available: false }],
  },
  {
    id: 13,
    name: 'Nike Pegasus 40',
    price: 130,
    image: shoe13,
    category: "Running",
    colorName: ['Black', 'White'],
    discount: 0,
    rating: 4.8,
    sizes: [{ size: 8, available: true }, { size: 9, available: true }, { size: 10, available: true }],
  },
  {
    id: 14,
    name: 'Nike Court Vision Alta',
    price: 80,
    image: shoe14,
    category: "Lifestyle",
    colorName: ['White', 'Pink'],
    discount: 0,
    rating: 4.3,
    sizes: [{ size: 7, available: true }, { size: 8, available: true }, { size: 9, available: true }],
  },
  {
    id: 15,
    name: 'Nike Air Max Plus',
    price: 175,
    image: shoe15,
    category: "Lifestyle",
    colorName: ['White', 'Gold'],
    discount: 0,
    rating: 4.8,
    sizes: [{ size: 6, available: true }, { size: 7, available: true }, { size: 8, available: true }],
  },
  {
    id: 16,
    name: 'Nike Metcon 8',
    price: 130,
    image: shoe16,
    category: "Training",
    colorName: ['Black', 'Pink'],
    discount: 0,
    rating: 4.7,
    sizes: [{ size: 7, available: true }, { size: 8, available: true }, { size: 9, available: true }],
  },
  {
    id: 17,
    name: 'Nike Go FlyEase',
    price: 120,
    image: shoe17,
    category: "Easy On/Off",
    colorName: ['White', 'Multi'],
    discount: 0,
    rating: 4.9,
    sizes: [{ size: 8, available: true }, { size: 9, available: true }, { size: 10, available: true }],
  },
  {
    id: 18,
    name: 'Nike Air Max Dawn',
    price: 115,
    image: shoe18,
    category: "Lifestyle",
    colorName: ['White', 'Silver'],
    discount: 10,
    rating: 4.5,
    sizes: [{ size: 7, available: true }, { size: 8, available: true }, { size: 9, available: true }],
  },
  {
    id: 19,
    name: 'Nike Zoom Bella 6',
    price: 90,
    image: shoe19,
    category: "Training",
    colorName: ['Pink', 'White'],
    discount: 0,
    rating: 4.6,
    sizes: [{ size: 6, available: true }, { size: 7, available: true }, { size: 8, available: true }],
  },
  {
    id: 20,
    name: 'Nike Air Jordan 1 Mid',
    price: 125,
    image: shoe20,
    category: "Basketball",
    colorName: ['White', 'Red'],
    discount: 0,
    rating: 4.8,
    sizes: [{ size: 7, available: true }, { size: 8, available: true }, { size: 9, available: true }],
  },
  {
    id: 21,
    name: 'Nike Gamma Force',
    price: 90,
    image: shoe21,
    category: "Lifestyle",
    colorName: ['White', 'Green'],
    discount: 0,
    rating: 4.4,
    sizes: [{ size: 8, available: true }, { size: 9, available: true }, { size: 10, available: true }],
  },
  {
    id: 22,
    name: 'Nike Vomero 16',
    price: 150,
    image: shoe22,
    category: "Running",
    colorName: ['Pink', 'Black'],
    discount: 30,
    rating: 4.7,
    sizes: [{ size: 7, available: true }, { size: 8, available: true }, { size: 9, available: true }],
  },
  {
    id: 23,
    name: 'Nike Air Max SYSTM',
    price: 100,
    image: shoe23,
    category: "Retro",
    colorName: ['White', 'Silver'],
    discount: 0,
    rating: 4.5,
    sizes: [{ size: 7, available: true }, { size: 8, available: true }, { size: 9, available: true }],
  },
  {
    id: 24,
    name: 'Nike Court Legacy Lift',
    price: 90,
    image: shoe24,
    category: "Platform",
    colorName: ['White', 'Black'],
    discount: 0,
    rating: 4.6,
    sizes: [{ size: 8, available: true }, { size: 9, available: true }, { size: 10, available: true }],
  },
  {
    id: 25,
    name: 'Nike Wildhorse 8',
    price: 130,
    image: shoe25,
    category: "Trail Running",
    colorName: ['Green', 'Orange'],
    discount: 0,
    rating: 4.7,
    sizes: [{ size: 7, available: true }, { size: 8, available: true }, { size: 9, available: true }],
  },
  {
    id: 26,
    name: 'Nike Air Force 1 Shadow',
    price: 130,
    image: shoe26,
    category: "Classic",
    colorName: ['White', 'Multi'],
    discount: 0,
    rating: 4.8,
    sizes: [{ size: 6, available: true }, { size: 7, available: true }, { size: 8, available: true }],
  },
  {
    id: 27,
    name: 'Nike Juniper Trail 2',
    price: 85,
    image: shoe27,
    category: "Trail Running",
    colorName: ['Blue', 'Pink'],
    discount: 0,
    rating: 4.5,
    sizes: [{ size: 7, available: true }, { size: 8, available: true }, { size: 9, available: true }],
  },
  // You can add more shoe objects here
];

const WomenShoes = () => {
  const { addToCart } = useCart();
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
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

  const availableColors = useMemo(() => [...new Set(shoesData.flatMap(p => p.colorName || []))], []);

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
      if (filterType === 'discount' ) {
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
    return shoesData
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

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
  };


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
            <h1 className="text-2xl mt-11 sm:text-4xl font-extrabold text-gray-900 border-l-4 border-pink-500 pl-4">
              Women's Shoes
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
              <ProductCard key={product.id} product={{...product, image_url: product.image}} onCardClick={() => {setSelectedProduct(product); setIsModalOpen(true);}} onAddToCart={handleAddToCart} isInWishlist={isInWishlist(product.id)} />
            ))}
          </div>
        </main>
      </div>
      <ProductDetailModel product={selectedProduct} isOpen={isModalOpen} onClose={handleCloseModal} onAddToCart={handleAddToCart} />
    </div>
  );
};

export default WomenShoes;