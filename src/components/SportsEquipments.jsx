import React, { useState, useMemo } from 'react';
import { FunnelIcon } from "@heroicons/react/24/solid";
import { motion } from 'framer-motion';
import { useLocation, Link } from 'react-router-dom';
import Navbar from './Navbar';
import { useWishlist } from './WishlistContext';
import ProductCard from './ProductCard';
import ShopMensSideNavbar from './ShopMensSideNavbar';
import ProductDetailModal from './ProductDetailModal';
import Notification from './Notification';
import { useCart } from './CartContext';

// --- ASSET IMPORTS for Guards ---
import guard1 from '../assets/guards/nike-guard1.avif';
import guard2 from '../assets/guards/nike-guard2.avif';
import guard3 from '../assets/guards/nike-guard3.avif';
import guard4 from '../assets/guards/nike-guard4.avif';
import guard5 from '../assets/guards/nike-guard5.avif';
import guard6 from '../assets/guards/nike-guard6.avif';
import guard7 from '../assets/guards/nike-guard7.avif';
import guard8 from '../assets/guards/nike-guard8.avif';
import guard9 from '../assets/guards/nike-guard9.avif';
import guard10 from '../assets/guards/nike-guard10.avif';
import guard11 from '../assets/guards/nike-guard11.avif';
import guard12 from '../assets/guards/nike-guard12.avif';
import guard13 from '../assets/guards/nike-guard13.avif';
import guard14 from '../assets/guards/nike-guard14.avif';
import guard15 from '../assets/guards/nike-guard15.avif';
import guard16 from '../assets/guards/nike-guard16.avif';
import guard17 from '../assets/guards/nike-guard17.avif';

// --- ASSET IMPORTS for glasses ---
import glasses1 from '../assets/glasses/glasses1.avif';
import glasses2 from '../assets/glasses/glasses2.avif';
import glasses3 from '../assets/glasses/glasses3.avif';
import glasses4 from '../assets/glasses/glasses4.avif';
import glasses5 from '../assets/glasses/glasses5.avif';
import glasses6 from '../assets/glasses/glasses6.avif';
import glasses7 from '../assets/glasses/glasses7.avif';
import glasses8 from '../assets/glasses/glasses8.avif';
import glasses9 from '../assets/glasses/glasses9.avif';
import glasses10 from '../assets/glasses/glasses10.avif';
import glasses11 from '../assets/glasses/glasses11.avif';
import glasses12 from '../assets/glasses/glasses12.avif';
import glasses13 from '../assets/glasses/glasses13.avif';
import glasses14 from '../assets/glasses/glasses14.avif';
import glasses15 from '../assets/glasses/glasses15.avif';
import glasses16 from '../assets/glasses/glasses16.avif';
import glasses17 from '../assets/glasses/glasses17.avif';
import glasses18 from '../assets/glasses/glasses18.avif';
import glasses19 from '../assets/glasses/glasses19.avif';
import glasses20 from '../assets/glasses/glasses20.avif';
import glasses21 from '../assets/glasses/glasses21.avif';
import glasses22 from '../assets/glasses/glasses22.avif';
import glasses23 from '../assets/glasses/glasses23.avif';
import glasses24 from '../assets/glasses/glasses24.avif';
import glasses25 from '../assets/glasses/glasses25.avif';
import glasses26 from '../assets/glasses/glasses26.avif';
import glasses27 from '../assets/glasses/glasses27.avif';

// --- ASSET IMPORTS for Goggles ---
import goggle1 from '../assets/goggles/goggle1.avif';
import goggle2 from '../assets/goggles/goggle2.avif';
import goggle3 from '../assets/goggles/goggle3.avif';
import goggle4 from '../assets/goggles/goggle4.avif';
import goggle5 from '../assets/goggles/goggle5.avif';
import goggle6 from '../assets/goggles/goggle6.avif';
import goggle7 from '../assets/goggles/goggle7.avif';

// --- ASSET IMPORTS for Yoga Mats ---
import yogaMat1 from '../assets/nike-mats/yoga-mat1.avif';
import yogaMat2 from '../assets/nike-mats/yoga-mat2.avif';
import yogaMat3 from '../assets/nike-mats/yoga-mat3.avif';

// --- ASSET IMPORTS for Wallets ---
import wallet1 from '../assets/wallets/wallet1.avif';
import wallet2 from '../assets/wallets/wallet2.avif';
import wallet3 from '../assets/wallets/wallet3.avif';
import wallet4 from '../assets/wallets/wallet4.avif';
import wallet5 from '../assets/wallets/wallet5.avif';
import wallet6 from '../assets/wallets/wallet6.avif';
import wallet7 from '../assets/wallets/wallet7.avif';
import wallet8 from '../assets/wallets/wallet8.avif';
import wallet9 from '../assets/wallets/wallet9.avif';
import wallet10 from '../assets/wallets/wallet10.avif';

// --- ASSET IMPORTS for Balls ---
import nikeBall1 from '../assets/nike-balls/nike-ball1.avif';
import nikeBall2 from '../assets/nike-balls/nike-ball2.avif';
import nikeBall3 from '../assets/nike-balls/nike-ball3.avif';
import nikeBall4 from '../assets/nike-balls/nike-ball4.avif';
import nikeBall5 from '../assets/nike-balls/nike-ball5.avif';
import nikeBall6 from '../assets/nike-balls/nike-ball6.avif';
import nikeBall7 from '../assets/nike-balls/nike-ball7.avif';
import nikeBall8 from '../assets/nike-balls/nike-ball8.avif';
import nikeBall9 from '../assets/nike-balls/nike-ball9.avif';
import nikeBall10 from '../assets/nike-balls/nike-ball10.avif';
import nikeBall11 from '../assets/nike-balls/nike-ball11.avif';
import nikeBall12 from '../assets/nike-balls/nike-ball12.avif';
import nikeBall13 from '../assets/nike-balls/nike-ball13.avif';

// --- ASSET IMPORTS for Belts ---
import belt1 from '../assets/nike-belts/belt1.avif';
import belt2 from '../assets/nike-belts/belt2.avif';
import belt3 from '../assets/nike-belts/belt3.avif';
import belt4 from '../assets/nike-belts/belt4.avif';
import belt5 from '../assets/nike-belts/belt5.avif';
import belt6 from '../assets/nike-belts/belt6.avif';
import belt7 from '../assets/nike-belts/belt7.avif';
import belt8 from '../assets/nike-belts/belt8.avif';
import belt9 from '../assets/nike-belts/belt9.avif';
import belt10 from '../assets/nike-belts/belt10.avif';
import belt11 from '../assets/nike-belts/belt11.avif';
import belt12 from '../assets/nike-belts/belt12.avif';
import belt13 from '../assets/nike-belts/belt13.avif';
import belt14 from '../assets/nike-belts/belt14.avif';
import belt15 from '../assets/nike-belts/belt15.avif';
import belt16 from '../assets/nike-belts/belt16.avif';

const guardProducts = Array.from({ length: 17 }, (_, i) => {
    const guardImages = [
        guard1, guard2, guard3, guard4, guard5, guard6, guard7, guard8, guard9,
        guard10, guard11, guard12, guard13, guard14, guard15, guard16, guard17
    ];
    const guardTypes = ['Shin Guards', 'Elbow Guards', 'Knee Guards', 'Ankle Guards'];
    const colorOptions = [
        ['Black', 'White'], ['Volt', 'Black'], ['Blue', 'White'], ['Red', 'Black'],
        ['All Black']
    ];
    const sizeOptions = [
        [{ size: 'S', available: true }, { size: 'M', available: true }, { size: 'L', available: false }],
        [{ size: 'M', available: true }, { size: 'L', available: true }],
        [{ size: 'One Size', available: true }],
        [{ size: 'S', available: false }, { size: 'M', available: true }, { size: 'L', available: true }]
    ];

    return {
        id: `guard${i + 1}`,
        name: `Nike Guard ${i + 1}`,
        description: 'Durable protection for intense gameplay.',
        rating: parseFloat((4.4 + (i % 6) / 10).toFixed(1)),
        image_url: guardImages[i],
        price: 30 + (i * 2),
        discount: i % 5 === 0 ? 10 : 0,
        category: guardTypes[i % guardTypes.length],
        colorName: colorOptions[i % colorOptions.length],
        sizes: sizeOptions[i % sizeOptions.length],
    };
});

const glassesProducts = Array.from({ length: 27 }, (_, i) => {
    const glassesImages = [
        glasses1, glasses2, glasses3, glasses4, glasses5, glasses6, glasses7, glasses8, glasses9,
        glasses10, glasses11, glasses12, glasses13, glasses14, glasses15, glasses16, glasses17,
        glasses18, glasses19, glasses20, glasses21, glasses22, glasses23, glasses24, glasses25,
        glasses26, glasses27
    ];
    const colorOptions = [
        ['Smoke Grey', 'Silver'], ['Blue', 'White'], ['Pink', 'Silver'], ['Black', 'Black'],
        ['Clear', 'White']
    ];
    const sizeOptions = [
        [{ size: 'One Size', available: true }],
        [{ size: 'Youth', available: true }, { size: 'Adult', available: true }],
    ];

    return {
        id: `glasses${i + 1}`,
        name: `Nike glasses ${i + 1}`,
        description: 'Clear vision for every lap.',
        rating: parseFloat((4.3 + (i % 7) / 10).toFixed(1)),
        image_url: glassesImages[i],
        price: 25 + (i * 1.5),
        discount: i % 6 === 0 ? 15 : 0,
        category: 'glasses',
        colorName: colorOptions[i % colorOptions.length],
        sizes: sizeOptions[i % sizeOptions.length],
    };
});

const yogaMatsProducts = Array.from({ length: 3 }, (_, i) => {
    const yogaMatImages = [yogaMat1, yogaMat2, yogaMat3];
    const colorOptions = [['Cosmic Fuchsia'], ['Black'], ['Light Smoke Grey']];

    return {
        id: `yoga-mat${i + 1}`,
        name: `Nike Mastery Yoga Mat ${i + 1}`,
        description: '5mm yoga mat designed for grip and comfort.',
        rating: parseFloat((4.7 + (i % 3) / 10).toFixed(1)),
        image_url: yogaMatImages[i],
        price: 80 + (i * 5),
        discount: i % 2 === 0 ? 10 : 0,
        category: 'Yoga Mats',
        colorName: colorOptions[i % colorOptions.length],
        sizes: [{ size: 'One Size', available: true }],
    };
});

const walletsProducts = Array.from({ length: 10 }, (_, i) => {
    const walletImages = [
        wallet1, wallet2, wallet3, wallet4, wallet5,
        wallet6, wallet7, wallet8, wallet9, wallet10
    ];
    const colorOptions = [
        ['Black'], ['Dark Grey'], ['Camo'], ['Red/Black'],
        ['White/Black'], ['Blue']
    ];

    return {
        id: `wallet${i + 1}`,
        name: `Nike Tech Wallet ${i + 1}`,
        description: 'Secure and stylish for your essentials.',
        rating: parseFloat((4.5 + (i % 5) / 10).toFixed(1)),
        image_url: walletImages[i],
        price: 20 + (i * 2.5),
        discount: i % 4 === 0 ? 15 : 0,
        category: 'Wallets',
        colorName: colorOptions[i % colorOptions.length],
        sizes: [{ size: 'One Size', available: true }],
    };
});

const ballsProducts = Array.from({ length: 13 }, (_, i) => {
    const ballImages = [
        nikeBall1, nikeBall2, nikeBall3, nikeBall4, nikeBall5, nikeBall6, nikeBall7,
        nikeBall8, nikeBall9, nikeBall10, nikeBall11, nikeBall12, nikeBall13
    ];
    const colorOptions = [
        ['White', 'Black', 'Red'], ['Yellow', 'Purple'], ['Blue', 'White'],
        ['Orange', 'Black']
    ];
    const sizeOptions = [
        [{ size: '5', available: true }],
        [{ size: '4', available: true }, { size: '5', available: true }],
    ];

    return {
        id: `ball${i + 1}`,
        name: `Nike Pitch Football ${i + 1}`,
        description: 'Designed for a consistent feel and flight.',
        rating: parseFloat((4.6 + (i % 4) / 10).toFixed(1)),
        image_url: ballImages[i],
        price: 28 + (i * 3),
        discount: i % 5 === 0 ? 12 : 0,
        category: 'Balls',
        colorName: colorOptions[i % colorOptions.length],
        sizes: sizeOptions[i % sizeOptions.length],
    };
});

const beltsProducts = Array.from({ length: 16 }, (_, i) => {
    const beltImages = [
        belt1, belt2, belt3, belt4, belt5, belt6, belt7, belt8,
        belt9, belt10, belt11, belt12, belt13, belt14, belt15, belt16
    ];
    const colorOptions = [
        ['Black'], ['White'], ['Dark Grey'], ['Khaki']
    ];
    const sizeOptions = [
        [{ size: 'S', available: true }, { size: 'M', available: true }, { size: 'L', available: true }],
        [{ size: 'One Size', available: true }],
    ];

    return {
        id: `belt${i + 1}`,
        name: `Nike Stretch Woven Belt ${i + 1}`,
        description: 'A comfortable and stylish belt for any occasion.',
        rating: parseFloat((4.4 + (i % 6) / 10).toFixed(1)),
        image_url: beltImages[i],
        price: 45 + (i * 2),
        discount: i % 6 === 0 ? 18 : 0,
        category: 'Belts',
        colorName: colorOptions[i % colorOptions.length],
        sizes: sizeOptions[i % sizeOptions.length],
    };
});

const gogglesProducts = Array.from({ length: 7 }, (_, i) => {
    const goggleImages = [
        goggle1, goggle2, goggle3, goggle4, goggle5, goggle6, goggle7
    ];
    const colorOptions = [
        ['Black', 'Red'], ['Blue', 'Yellow'], ['White', 'Black'], ['Green', 'Silver'],
        ['Orange', 'Blue'], ['Purple', 'Pink'], ['All Black']
    ];
    const sizeOptions = [
        [{ size: 'One Size', available: true }],
        [{ size: 'Adjustable', available: true }],
    ];

    return {
        id: `goggle${i + 1}`,
        name: `Nike Vapor Goggle ${i + 1}`,
        description: 'Performance goggles for competitive swimming.',
        rating: parseFloat((4.5 + (i % 5) / 10).toFixed(1)),
        image_url: goggleImages[i],
        price: 35 + (i * 2),
        discount: i % 3 === 0 ? 10 : 0,
        category: 'Swimming Goggles',
        colorName: colorOptions[i % colorOptions.length],
        sizes: sizeOptions[i % sizeOptions.length],
    };
});

// Combine all equipment products
const sportsEquipmentProducts = [
    ...guardProducts, 
    ...glassesProducts,
    ...yogaMatsProducts,
    ...walletsProducts,
    ...ballsProducts,
    ...beltsProducts,
    ...gogglesProducts
];

const SportsEquipments = () => {
  const { addToCart } = useCart();
  const [searchQuery, setSearchQuery] = useState('');
  const { isInWishlist } = useWishlist();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [notification, setNotification] = useState({ show: false, message: '' });
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [sortBy, setSortBy] = useState('default');
  const location = useLocation();
  const [filters, setFilters] = useState({
    discount: null,
    category: [],
    priceRange: null,
  });

  const isFilterActive = filters.discount || filters.category.length > 0 || filters.priceRange;

  const availableCategories = useMemo(() => [
    'glasses',
    'Guards',
    'Swimming Goggles',
    'Yoga Mats',
    'Balls and Belts',
    'Wallets'
  ], []);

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
    setFilters({ discount: null, category: [], priceRange: null });
    setSortBy('default');
  };

  const filteredProducts = useMemo(() => sportsEquipmentProducts
    .filter(product => product.name.toLowerCase().includes(searchQuery.toLowerCase()))
    .filter(product => {

      if (filters.discount && (!product.discount || product.discount < filters.discount)) return false;

      if (filters.category.length > 0) {
        const productCategory = product.category;
        const selectedCategories = filters.category;

        const guardTypes = ['Shin Guards', 'Elbow Guards', 'Knee Guards', 'Ankle Guards'];
        const ballsAndBeltsTypes = ['Balls', 'Belts'];

        const isGuardMatch = selectedCategories.includes('Guards') && guardTypes.includes(productCategory);
        const isBallsAndBeltsMatch = selectedCategories.includes('Balls and Belts') && ballsAndBeltsTypes.includes(productCategory);
        const isDirectMatch = selectedCategories.includes(productCategory);

        if (!isGuardMatch && !isBallsAndBeltsMatch && !isDirectMatch) return false;
      }

      if (filters.priceRange) {
        return false;
      }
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
      }), [searchQuery, filters, sortBy]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
    >
      <Notification message={notification.message} show={notification.show} />
      <div className="relative min-h-screen bg-gray-100 font-sans">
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
        <div className={isSearchOpen ? 'pt-0' : 'pt-16'}>
          <div className="relative w-full h-[50vh] md:h-[60vh] overflow-hidden">
            {/* The banner image was removed, you can add a new one here */}
            <div className="absolute inset-0 bg-gray-700"></div>
            <div className="absolute inset-0 bg-black/30"></div>
            <div className="absolute inset-0 flex flex-col justify-center items-center text-center text-white p-4">
              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight drop-shadow-lg">
                Nike Sports Equipment
              </h1>
              <p className="mt-4 text-lg md:text-xl max-w-2xl drop-shadow-md">
                Gear up for greatness.
              </p>
            </div>
          </div>
          <div className="flex">
            {isFilterOpen && (
              <div
                className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
                onClick={() => setIsFilterOpen(false)}
              ></div>
            )}
            <div className={`fixed top-0 left-0 h-full w-72 bg-white z-40 transform ${isFilterOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)] lg:overflow-y-auto lg:translate-x-0 lg:w-72 lg:flex-shrink-0 lg:bg-transparent scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100 text-base`}>
              <ShopMensSideNavbar
                filters={filters}
                onFilterChange={handleFilterChange}
                onClearFilters={clearFilters}
                shoeCategories={availableCategories}
              />
            </div>
            <main className="flex-1 p-4 sm:p-6 md:p-10 bg-gray-100">
              <div className="flex justify-between items-center mb-6 md:mb-10">
                <h1 className="text-2xl mt-11 sm:text-4xl font-extrabold text-gray-900 border-l-4 border-blue-500 pl-4">
                  Sports Equipment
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
                  {['Sports Bands', 'Smart Watches', 'Sports Equipments'].map((item) => {
                    const getPath = (itemName) => {
                      if (itemName === 'Sports Bands') return '/sports-bands';
                      if (itemName === 'Smart Watches') return '/smart-watches';
                      if (itemName === 'Sports Equipments') return '/sports-equipments';
                      return '/';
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
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} onCardClick={() => setSelectedProduct(product)} onAddToCart={handleAddToCart} isInWishlist={isInWishlist(product.id)} />
                ))}
              </div>
            </main>
          </div>
        </div>
      </div>
      <ProductDetailModal product={selectedProduct} onClose={() => setSelectedProduct(null)} onAddToCart={handleAddToCart} />
    </motion.div>
  );
};

export default SportsEquipments;