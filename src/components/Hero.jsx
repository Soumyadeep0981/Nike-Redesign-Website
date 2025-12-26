// Fixed Hero.jsx with centered main image, corrected layout behavior, and no UX design changes.
// Your diagonal white cut shape kept EXACTLY same (top-1/2). Only fixed height + overflow + centering.

import React from 'react';
import  { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Rocket, Flame, Zap } from 'lucide-react';
import '../index.css'
import ShopBy from './ShopBy';
import MensWear from './MensWear';
import { useLocation } from 'react-router-dom';
import NikeLogo from '../assets/nikelogo.png';
import Navbar from './Navbar';
import PopularProducts from './PopularProducts';
import ProductDetailModal from './ProductDetailModal';
import Notification from './Notification';
import { useWishlist } from './WishlistContext';
import { useCart } from './CartContext';
import JordanBanner from './JordanBanner';
import WomenBanner from './WomenBanner';
import { Accessories } from './Accessories';
import Footer from './Footer';

// --- ASSET IMPORTS ---
import nikeRedImg from '../assets/nike-red.png';
import nikeBlueImg from '../assets/nike-blue.png';
import nikeBlackImg from '../assets/nike-black.png';
import nikeYellowImg from '../assets/nike-jordan.png';
import nikeGreenImg from '../assets/nike-green.png';
import nikeSeaImg from '../assets/nike-seablue.png';
import nikeBlackredImg from '../assets/nike-blackred.png';
import nikeGreyImg from '../assets/nike-grey.png';
import nikePurpleImg from '../assets/nike-purple.png';
import nikeRedWhiteImg from '../assets/nike-RedWhite.png';
import nikeWhiteBlackImg from '../assets/nike-WhiteBlack.png';

// --- MOCK DATA ---
 export const popularProducts = [
  { id: 'red', name: 'Nike Adapt (Red)', description: 'Men\'s Running Shoes', rating: 4.2, color: 'text-red-500', image_url: nikeRedImg, gradient: 'from-red-500 to-orange-400', specs: { shape: 'Popsicle', construction: '7-Ply Maple', width: '8.25"' }, price: 150, sizes: [
    { size: 7, available: true }, { size: 8, available: false }, { size: 9, available: true }, { size: 10, available: true }
  ]},
  { id: 'blue', name: 'Nike Adapt (Blue)', description: 'Men\'s Running Shoes', rating: 4.5, color: 'text-blue-500', image_url: nikeBlueImg, gradient: 'from-blue-500 to-teal-400', specs: { shape: 'Hybrid', construction: 'Resin-7', width: '8.0"' }, price: 160, sizes: [
    { size: 8, available: true }, { size: 9, available: true }, { size: 10, available: false }, { size: 11, available: true }, { size: 12, available: true }
  ]},
  { id: 'black', name: 'Nike Adapt (Black)', description: 'Men\'s Running Shoes', rating: 4.8, color: 'text-gray-800', image_url: nikeBlackImg, gradient: 'from-gray-800 to-gray-600', specs: { shape: 'Twin Tail', construction: 'Carbon Fiber', width: '8.5"' }, price: 180, sizes: [
    { size: 9, available: true }, { size: 10, available: true }, { size: 11, available: false }, { size: 12, available: true }, { size: 13, available: true }
  ]},
  { id: 'yellow', name: 'Nike Adapt (yellow)', description: 'Men\'s Running Shoes', rating: 4.6, color: 'text-yellow-500', image_url: nikeYellowImg, gradient: 'from-yellow-500 to-yellow-400', specs: { shape: 'Cruiser', construction: 'Yellow Bamboo', width: '9.0"' }, price: 175, sizes: [
    { size: 8, available: true }, { size: 9, available: false }, { size: 10, available: true }
  ]},
  { id: 'green', name: 'Nike Adapt (Green)', description: 'Men\'s Running Shoes', rating: 4.7, color: 'text-green-500', image_url: nikeGreenImg, gradient: 'from-green-500 to-lime-400', specs: { shape: 'Cruiser', construction: 'Bamboo', width: '9.0"' }, price: 140, sizes: [
    { size: 7, available: true }, { size: 8, available: true }, { size: 9, available: true }, { size: 10, available: false }, { size: 11, available: true }
  ]},
  { id: 'sea', name: 'Nike Adapt (Sea)', description: 'Men\'s Running Shoes', rating: 4.4, color: 'text-cyan-500', image_url: nikeSeaImg, gradient: 'from-cyan-500 to-blue-400', specs: { shape: 'Popsicle', construction: '7-Ply Maple', width: '8.0"' }, price: 155, sizes: [
    { size: 9, available: true }, { size: 10, available: false }, { size: 11, available: true }
  ]},
  { id: 'blackred', name: 'Nike Adapt (Bred)', description: 'Men\'s Running Shoes', rating: 4.9, color: 'text-red-600', image_url: nikeBlackredImg, gradient: 'from-gray-900 via-red-900 to-black', specs: { shape: 'Twin Tail', construction: 'Carbon Fiber', width: '8.5"' }, price: 200, sizes: [
    { size: 10, available: true }, { size: 11, available: true }, { size: 12, available: true }, { size: 13, available: false }
  ]},
  { id: 'grey', name: 'Nike Adapt (Grey)', description: 'Men\'s Lifestyle Shoes', rating: 4.5, color: 'text-gray-500', image_url: nikeGreyImg, gradient: 'from-gray-500 to-gray-400', specs: { shape: 'Classic', construction: 'Mesh Upper', width: '8.5"' }, price: 130, sizes: [
    { size: 8, available: true }, { size: 9, available: true }, { size: 10, available: true }, { size: 11, available: false }
  ]},
  { id: 'purple', name: 'Nike Adapt (Purple)', description: 'Women\'s Training Shoes', rating: 4.7, color: 'text-purple-500', image_url: nikePurpleImg, gradient: 'from-purple-500 to-indigo-400', specs: { shape: 'Supportive', construction: 'Flyknit', width: '8.0"' }, price: 165, sizes: [
    { size: 6, available: true }, { size: 7, available: false }, { size: 8, available: true }, { size: 9, available: true }
  ]},
  { id: 'redwhite', name: 'Nike Adapt (Red/White)', description: 'Basketball Shoes', rating: 4.8, color: 'text-red-600', image_url: nikeRedWhiteImg, gradient: 'from-red-600 to-red-400', specs: { shape: 'High-Top', construction: 'Leather', width: '9.0"' }, price: 190, sizes: [
    { size: 9, available: true }, { size: 10, available: true }, { size: 11, available: true }, { size: 12, available: false }
  ]},
  { id: 'whiteblack', name: 'Nike Adapt (White/Black)', description: 'Classic Streetwear', rating: 4.9, color: 'text-black', image_url: nikeWhiteBlackImg, gradient: 'from-gray-300 to-gray-100', specs: { shape: 'Low-Top', construction: 'Canvas', width: '8.5"' }, price: 115, sizes: [
    { size: 7, available: true }, { size: 8, available: true }, { size: 9, available: true }, { size: 10, available: true }
  ]}
];

// Loader Component
const Loader = () => (
  <div className="h-screen w-screen flex flex-col justify-center items-center bg-gray-900 text-white">
    <div className="flex items-center animate-pulse">
     <img src={NikeLogo} alt="Nike Logo" className="h-10 w-auto mt-3 ml-5" />
      <span className="font-extrabold text-3xl tracking-widest uppercase">Nike</span>
    </div>
    <p className="text-sm text-gray-400 mt-4 tracking-widest">LOADING...</p>
  </div>
);

// Main Hero Component
const Hero = ({ searchQuery, setSearchQuery, isSearchOpen, setIsSearchOpen }) => {
  const [selectedProduct, setSelectedProduct] = React.useState(popularProducts[1]);
  const [previousProduct, setPreviousProduct] = React.useState(null);
  const [animationClass, setAnimationClass] = React.useState('animate-fade-in-up');
  const [parallaxOffset, setParallaxOffset] = React.useState({ x: 0, y: 0 });
  const [isLoading, setIsLoading] = React.useState(true);
  const [notification, setNotification] = React.useState({ show: false, message: '' });
  const [hasShownCartHint, setHasShownCartHint] = React.useState(false);
  const { cartItems, addToCart } = useCart();
  const { isInWishlist } = useWishlist();
  const [modalProduct, setModalProduct] = React.useState(null);
  const [scrolled, setScrolled] = React.useState(false);
  const [showNavbar, setShowNavbar] = React.useState(true);
  const lastScrollY = React.useRef(0);
  const location = useLocation();
  const womenBannerRef = useRef(null);

  useEffect(() => {
    if (location.state?.scrollTo === 'women-banner' && womenBannerRef.current) {
      // We use a timeout to ensure the page has rendered before scrolling
      setTimeout(() => {
        womenBannerRef.current.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }, 100);
    }
  }, [location.state]);

  // Placeholder images for the mini gallery on the right
  const miniGallery = [
    { icon: <Zap size={18} className="text-white" />, color: 'bg-sky-500' },
    { icon: <Flame size={18} className="text-white" />, color: 'bg-orange-500' },
    { icon: <Rocket size={18} className="text-white" />, color: 'bg-purple-500' },
  ];

  React.useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  React.useEffect(() => {
    const handleScroll = () => {
      const current = window.scrollY;
      setShowNavbar(!(current > lastScrollY.current && current > 100));
      lastScrollY.current = current;
      setScrolled(current > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const showNotification = (message, type = 'success') => {
    setNotification({ show: true, message, type });
    setTimeout(() => setNotification({ show: false, message: '', type: 'success' }), 4000);
  };

  const handleAddToCart = (product, quantity, size) => {
    const ok = addToCart(product, quantity, size, location.pathname);
    showNotification(ok ? `${product.name} added to cart!` : 'Please select sizes', ok ? 'success' : 'warning');
  };

  const handleShoeSelect = (product) => {
    if (!hasShownCartHint) {
      showNotification('tap to icon for add items in a cart');
      setHasShownCartHint(true);
    }
    setAnimationClass('animate-slide-out-left');
    setPreviousProduct(selectedProduct);
    setTimeout(() => {
      setSelectedProduct(product);
      setAnimationClass('animate-slide-in-right');
    }, 300);
  };

  const handleMouseMove = (e) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left - width / 2) / (width / 2)) * -15;
    const y = ((e.clientY - top - height / 2) / (height / 2)) * -15;
    setParallaxOffset({ x, y });
  };

  const handleProductSelectFromSearch = (product) => {
    handleShoeSelect(product);
    setIsSearchOpen(false); // Close search overlay after selection
    setSearchQuery(''); // Clear search query
    window.scrollTo({ top: 0, behavior: 'smooth' }); // Scroll to top to see the hero
  };

  if (isLoading) return <Loader />;

  return (
    <motion.div className="min-h-screen bg-white font-sans overflow-x-hidden antialiased" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>

      {/* NAVBAR */}
      <div className={`fixed top-0 left-0 w-full z-30 transition-all duration-500 ${!showNavbar ? '-translate-y-full' : 'translate-y-0'} ${scrolled ? 'bg-black/80 backdrop-blur-md shadow-lg' : 'bg-transparent'}`}> 
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Navbar searchQuery={searchQuery} setSearchQuery={setSearchQuery} isSearchOpen={isSearchOpen} setIsSearchOpen={setIsSearchOpen} onProductSelect={handleProductSelectFromSearch} />
        </div>
      </div>

      {/* HERO SECTION */}
      <div className="relative min-h-screen w-full z-0 overflow-visible flex flex-col pb-10 justify-center" onMouseMove={handleMouseMove} onMouseLeave={() => setParallaxOffset({ x: 0, y: 0 })}>

        {/* BACKGROUND */}
        {previousProduct && <div key={previousProduct.id} className={`absolute inset-0 bg-gradient-to-br ${previousProduct.gradient} opacity-0 transition-opacity duration-1000`} />}
        <div className={`absolute inset-0 bg-gradient-to-br ${selectedProduct.gradient} opacity-100 transition-opacity duration-1000`} />

        {/* DIAGONAL SHAPE (unchanged top-1/2) */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
          <div className="absolute top-1/2 left-0 w-[200%] h-full bg-white transform -rotate-6 origin-bottom-left z-10"></div>
        </div>

        {/* CONTENT */}
        <div className={`relative z-20 p-4 md:px-12 lg:px-20 max-w-7xl mx-auto w-full flex flex-col flex-grow ${isSearchOpen ? 'pt-0' : 'pt-16'}`}>

          <main className="flex-grow pt-10 mt-8 md:mt-12 flex flex-col lg:flex-row justify-center items-center">

            {/* LEFT SPECS */}
            <div className="lg:w-1/4 space-y-4 hidden md:block text-gray-800 [text-shadow:_0_1px_2px_rgb(255_255_255_/_50%)]">
                <div className="text-xs space-y-1 animate-fade-in-up" style={{ animationDelay: '1.3s' }}>
                  <div className="w-1 h-1 bg-white rounded-full"></div>
                  <p>Shape</p>
                  <p className="font-semibold">{selectedProduct.specs.shape}</p>
                </div>
                <div className="text-xs space-y-1 pt-4 animate-fade-in-up" style={{ animationDelay: '1.5s' }}>
                  <div className="w-1 h-1 bg-white rounded-full"></div>
                  <p>Deck Construction</p>
                  <p className="font-semibold">{selectedProduct.specs.construction}</p>
                </div>
                <div className="text-xs space-y-1 pt-4 animate-fade-in-up" style={{ animationDelay: '1.7s' }}>
                  <p>Width</p>
                  <p className="font-semibold">{selectedProduct.specs.width}</p>
                </div>
              </div>

            {/* CENTER MAIN IMAGE */}
            <div className="lg:w-3/4 flex flex-col items-center relative animate-fade-in-up">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-center text-white leading-none tracking-tight">
                Play With Electric<br /><span className="text-gray-900">Nike Shoes</span>
              </h1>

              {/* FIXED CENTERED IMAGE WRAPPER */}
              <div className="relative z-10 mt-10 w-full max-w-lg">
                <div className="w-full pt-[75%] relative">
                  <img
                    src={selectedProduct.image_url}
                    alt="Nike"
                    className={`absolute top-0 left-0 w-full h-full object-contain drop-shadow-2xl transition-transform duration-300 ${animationClass} animate-float mb-20 lg:mb-9`}
                    style={{ transform: `translate(${parallaxOffset.x}px, ${parallaxOffset.y}px) rotateZ(-10deg)` }}
                  />
                </div>
              </div>
            </div>

            {/* RIGHT MINI ICONS */}
            <div className="hidden lg:flex flex-col space-y-4">
                {miniGallery.map((item, i) => (
                  <div key={i} className="w-24 h-24 rounded-xl overflow-hidden shadow-xl border-4 border-white cursor-pointer hover:scale-[1.05] transition-transform duration-300 relative group animate-fade-in-up" style={{ animationDelay: `${1.4 + i * 0.2}s` }}>
                    <div className={`absolute inset-0 flex items-center justify-center ${item.color} opacity-90`}>
                       {item.icon}
                    </div>
                    <div className="absolute inset-0 bg-cover bg-center opacity-30" style={{ backgroundImage: `url(${selectedProduct.image_url})`, backgroundPosition: 'center' }}></div>
                  </div>
                ))}
              </div>
          </main>

          {/* CART PREVIEW */}
          {cartItems.length > 0 && (
            <div className="w-full py-4 mt-auto">
              <div className="flex justify-center items-center gap-4">
                {cartItems.map(item => <img key={item.id} src={item.image_url} className="h-14 w-14 object-contain bg-white/20 backdrop-blur-sm rounded-lg p-1" />)}
              </div>
            </div>
          )}
        </div>
      </div>

      <Notification message={notification.message} show={notification.show} />
      <ProductDetailModal product={modalProduct} onClose={() => setModalProduct(null)} />

      <PopularProducts products={popularProducts} onSelect={handleShoeSelect} onCardClick={setModalProduct} onAddToCart={handleAddToCart} isInWishlist={isInWishlist} />

      <ShopBy />
      <MensWear />
      <JordanBanner />
      <WomenBanner />
      <div ref={womenBannerRef}>
      </div>
      <Accessories/>

    </motion.div>
  );
};

export default Hero;
