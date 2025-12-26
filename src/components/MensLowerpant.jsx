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


// --- ASSET IMPORTS for Men's Lower Pants ---
import lowerpant1 from '../assets/mens-lower/mens-lower1.webp';
import lowerpant2 from '../assets/mens-lower/mens-lower2.webp';
import lowerpant3 from '../assets/mens-lower/mens-lower3.webp';
import lowerpant4 from '../assets/mens-lower/mens-lower4.webp';
import lowerpant5 from '../assets/mens-lower/mens-lower5.webp';
import lowerpant6 from '../assets/mens-lower/mens-lower6.webp';
import lowerpant7 from '../assets/mens-lower/mens-lower7.webp';
import lowerpant8 from '../assets/mens-lower/mens-lower8.webp';
import lowerpant9 from '../assets/mens-lower/mens-lower9.webp';
import lowerpant10 from '../assets/mens-lower/mens-lower10.webp';
import lowerpant11 from '../assets/mens-lower/mens-lower11.webp';
import lowerpant12 from '../assets/mens-lower/mens-lower12.webp';
import lowerpant13 from '../assets/mens-lower/mens-lower13.webp';
import lowerpant14 from '../assets/mens-lower/mens-lower14.webp';
import lowerpant15 from '../assets/mens-lower/mens-lower15.webp';
import lowerpant16 from '../assets/mens-lower/mens-lower16.webp';
import lowerpant17 from '../assets/mens-lower/mens-lower17.webp';
import lowerpant18 from '../assets/mens-lower/mens-lower18.webp';
import lowerpant19 from '../assets/mens-lower/mens-lower19.webp';
import lowerpant20 from '../assets/mens-lower/mens-lower20.webp';
import lowerpant21 from '../assets/mens-lower/mens-lower21.webp';

// --- MOCK DATA for Men's Lower Pants ---
export const lowerpantProducts = [
  {
    id: 'lp1',
    name: 'Nike Tech Fleece Jogger',
    description: 'Premium, lightweight warmth in a modern, tapered silhouette.',
    rating: 4.8,
    image_url: lowerpant1,
    price: 110,
    discount: 0,
    category: 'Lower Pants',
    colorName: ['Black', 'Gray'],
    sizes: [{ size: 'S', available: true }, { size: 'M', available: true }, { size: 'L', available: false }],
  },
  {
    id: 'lp2',
    name: 'Nike Sportswear Club Fleece',
    description: 'A closet staple, these joggers combine classic style with the soft comfort of fleece.',
    rating: 4.6,
    image_url: lowerpant2,
    price: 55,
    discount: 10,
    category: 'Lower Pants',
    colorName: ['Charcoal', 'Navy'],
    sizes: [{ size: 'S', available: true }, { size: 'M', available: true }, { size: 'L', available: true }],
  },
  {
    id: 'lp3',
    name: 'Nike Dri-FIT Challenger',
    description: 'Light and breathable, these woven pants are perfect for running or training.',
    rating: 4.7,
    image_url: lowerpant3,
    price: 75,
    discount: 0,
    category: 'Lower Pants',
    colorName: ['Black'],
    sizes: [{ size: 'M', available: true }, { size: 'L', available: true }, { size: 'XL', available: true }],
  },
  {
    id: 'lp4',
    name: 'Jordan Dri-FIT Sport Woven Pant',
    description: 'Versatile and comfortable, these pants move with you from the court to the street.',
    rating: 4.5,
    image_url: lowerpant4,
    price: 90,
    discount: 20,
    category: 'Lower Pants',
    colorName: ['Red', 'Black'],
    sizes: [{ size: 'S', available: false }, { size: 'M', available: true }, { size: 'L', available: true }],
  },
  {
    id: 'lp5',
    name: 'Nike ACG "Smith Summit"',
    description: 'Rugged, convertible cargo pants made for exploring the outdoors in any weather.',
    rating: 4.9,
    image_url: lowerpant5,
    price: 180,
    discount: 0,
    category: 'Lower Pants',
    colorName: ['Khaki', 'Brown'],
    sizes: [{ size: 'S', available: true }, { size: 'M', available: true }, { size: 'L', available: true }],
  },
  {
    id: 'lp6',
    name: 'Nike Yoga Dri-FIT Pants',
    description: 'Soft, stretchy fabric for full freedom of movement during your practice.',
    rating: 4.7,
    image_url: lowerpant6,
    price: 85,
    discount: 5,
    category: 'Lower Pants',
    colorName: ['Gray', 'Black'],
    sizes: [{ size: 'S', available: true }, { size: 'M', available: true }, { size: 'L', available: true }],
  },
  {
    id: 'lp7',
    name: 'Nike SB Kearny Cargo Pants',
    description: 'Durable, skate-ready cargo pants with plenty of storage.',
    rating: 4.6,
    image_url: lowerpant7,
    price: 95,
    discount: 0,
    category: 'Lower Pants',
    colorName: ['Green', 'Khaki'],
    sizes: [{ size: 'M', available: true }, { size: 'L', available: true }, { size: 'XL', available: false }],
  },
  {
    id: 'lp8',
    name: 'Nike Pro Dri-FIT Tights',
    description: 'A supportive base layer for high-intensity training and competition.',
    rating: 4.8,
    image_url: lowerpant8,
    price: 50,
    discount: 0,
    category: 'Lower Pants',
    colorName: ['Black', 'White'],
    sizes: [{ size: 'S', available: true }, { size: 'M', available: true }, { size: 'L', available: true }],
  },
  {
    id: 'lp9',
    name: 'Nike Sportswear Woven Lined Pants',
    description: 'Crinkly woven fabric for a throwback look and feel.',
    rating: 4.4,
    image_url: lowerpant9,
    price: 80,
    discount: 10,
    category: 'Lower Pants',
    colorName: ['Blue', 'Black'],
    sizes: [{ size: 'S', available: true }, { size: 'M', available: false }, { size: 'L', available: true }],
  },
  {
    id: 'lp10',
    name: 'Nike Phenom Elite Running Pants',
    description: 'Lightweight knit fabric in a tapered fit for your fastest runs.',
    rating: 4.9,
    image_url: lowerpant10,
    price: 120,
    discount: 0,
    category: 'Lower Pants',
    colorName: ['Black'],
    sizes: [{ size: 'S', available: true }, { size: 'M', available: true }, { size: 'L', available: true }],
  },
  { id: 'lp11', name: 'Nike Tribute Joggers', description: 'Smooth poly-knit fabric for a classic warm-up style.', rating: 4.5, image_url: lowerpant11, price: 65, discount: 0, category: 'Lower Pants', colorName: ['Navy', 'Gray'], sizes: [{ size: 'M', available: true }, { size: 'L', available: true }] },
  { id: 'lp12', name: 'Nike Therma-FIT Pants', description: 'Insulating fabric to keep you warm during cool-weather workouts.', rating: 4.7, image_url: lowerpant12, price: 70, discount: 15, category: 'Lower Pants', colorName: ['Charcoal', 'Black'], sizes: [{ size: 'S', available: true }, { size: 'M', available: true }, { size: 'L', available: true }] },
  { id: 'lp13', name: 'Jordan Essentials Fleece Pants', description: 'Heavyweight fleece for a premium, comfortable feel.', rating: 4.8, image_url: lowerpant13, price: 75, discount: 0, category: 'Lower Pants', colorName: ['Red', 'Black'], sizes: [{ size: 'L', available: true }, { size: 'XL', available: true }] },
  { id: 'lp14', name: 'Nike Sportswear Tech Pack Pants', description: 'Innovative materials and a technical design for modern utility.', rating: 4.6, image_url: lowerpant14, price: 140, discount: 0, category: 'Lower Pants', colorName: ['Gray', 'Black'], sizes: [{ size: 'S', available: true }, { size: 'M', available: true }] },
  { id: 'lp15', name: 'Nike Dri-FIT Academy Soccer Pants', description: 'Sweat-wicking fabric with a streamlined fit for the pitch.', rating: 4.7, image_url: lowerpant15, price: 50, discount: 10, category: 'Lower Pants', colorName: ['Black', 'Blue'], sizes: [{ size: 'S', available: true }, { size: 'M', available: true }, { size: 'L', available: true }] },
  { id: 'lp16', name: 'Nike Sportswear Repeat PK Joggers', description: 'Repeating Swoosh logos down the sides for a sporty look.', rating: 4.5, image_url: lowerpant16, price: 60, discount: 0, category: 'Lower Pants', colorName: ['Black', 'White'], sizes: [{ size: 'M', available: true }, { size: 'L', available: true }] },
  { id: 'lp17', name: 'Nike Forward Pants', description: 'Made with an innovative material that reduces carbon footprint.', rating: 4.9, image_url: lowerpant17, price: 160, discount: 0, category: 'Lower Pants', colorName: ['Gray'], sizes: [{ size: 'S', available: true }, { size: 'M', available: true }, { size: 'L', available: false }] },
  { id: 'lp18', name: 'Nike ESC Woven Pants', description: 'Every Stitch Considered. Premium craftsmanship for a luxury feel.', rating: 4.8, image_url: lowerpant18, price: 250, discount: 0, category: 'Lower Pants', colorName: ['Khaki', 'Black'], sizes: [{ size: 'M', available: true }, { size: 'L', available: true }] },
  { id: 'lp19', name: 'Nike Dri-FIT Unlimited Woven Pants', description: 'A versatile pant designed for all the ways you move.', rating: 4.7, image_url: lowerpant19, price: 90, discount: 20, category: 'Lower Pants', colorName: ['Green', 'Black'], sizes: [{ size: 'S', available: true }, { size: 'M', available: true }, { size: 'L', available: true }] },
  { id: 'lp20', name: 'Nike Life Carpenter Pants', description: 'Durable canvas and a workwear-inspired design.', rating: 4.6, image_url: lowerpant20, price: 100, discount: 0, category: 'Lower Pants', colorName: ['Brown', 'Black'], sizes: [{ size: 'L', available: true }, { size: 'XL', available: true }] },
  { id: 'lp21', name: 'Nike Solo Swoosh Fleece Pants', description: 'Minimalist design with premium, brushed-back fleece.', rating: 4.8, image_url: lowerpant21, price: 85, discount: 0, category: 'Lower Pants', colorName: ['Purple', 'Gray'], sizes: [{ size: 'S', available: true }, { size: 'M', available: true }, { size: 'L', available: true }] },
];

const MensLowerpant = () => {
  const pageTitle = "Men's Lower Pants";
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

  const availableColors = useMemo(() => [...new Set(lowerpantProducts.flatMap(p => p.colorName || []))], []);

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
    return lowerpantProducts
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
      });
  }, [searchQuery, filters]).sort((a, b) => {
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
          <ShopMensSideNavbar filters={filters} onFilterChange={handleFilterChange} onClearFilters={clearFilters} availableColors={availableColors} showCategoryFilter={false} />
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
                  <li key={item}><Link to={path} className={`font-semibold transition-colors pb-1 border-b-2 ${isActive ? 'text-blue-600 border-blue-500' : 'text-gray-700 border-transparent hover:text-blue-600 hover:border-blue-500'}`}>{item}</Link></li>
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

export default MensLowerpant;