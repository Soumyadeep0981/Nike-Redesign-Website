import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import ProductCard from './ProductCard';
import ProductDetailModal from './ProductDetailModal';
import { kidsTshirtsProducts } from './KidsTshirts'; // Import from KidsTshirts.jsx
import { useCart } from './CartContext';
import { useWishlist } from './WishlistContext';
import { useLocation, Link } from 'react-router-dom';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

const KidsTshirtSlider = ({ showNotification }) => {
  const [modalProduct, setModalProduct] = useState(null);
  const { addToCart } = useCart();
  const { isInWishlist } = useWishlist();
  const location = useLocation();

  const handleAddToCart = (product, quantity, size) => {
    const success = addToCart(product, quantity, size, location.pathname);
    if (showNotification) {
      showNotification(
        success ? `${product.name} added to cart!` : 'Please select a size first.',
        success ? 'success' : 'warning'
      );
    }
    if (success) setModalProduct(null);
  };

  return (
    <div className="py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-8 border-l-4 border-blue-500 pl-4">
          Nike Kids' T-Shirt Collection
        </h2>
      <Swiper
        modules={[Navigation]}
        spaceBetween={24}
        slidesPerView={2}
        navigation
        breakpoints={{
          640: { slidesPerView: 2, spaceBetween: 20 },
          768: { slidesPerView: 3, spaceBetween: 30 },
          1024: { slidesPerView: 4, spaceBetween: 40 },
        }}
          className="!pb-8"
      >
        {kidsTshirtsProducts.slice(0, 8).map((product) => (
          <SwiperSlide key={product.id}>
            <ProductCard product={product} onCardClick={() => setModalProduct(product)} onAddToCart={handleAddToCart} isInWishlist={isInWishlist(product.id)} />
          </SwiperSlide>
        ))}
      </Swiper>
      <div className="text-center mt-8">
        <Link
          to="/kids-tshirts"
          className="inline-block bg-gray-900 text-white font-bold py-3 px-10 rounded-full uppercase tracking-wider hover:bg-gray-700 hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg hover:shadow-xl"
        >
          Shop Now
        </Link>
      </div>
      </div>
      <ProductDetailModal product={modalProduct} onClose={() => setModalProduct(null)} onAddToCart={handleAddToCart} isInWishlist={modalProduct ? isInWishlist(modalProduct.id) : false} />
    </div>
  );
};

export default KidsTshirtSlider;