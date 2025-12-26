import { useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import ProductCard from './ProductCard';
import ProductDetailModal from './ProductDetailModal';
import Notification from './Notification';
import { useWishlist } from './WishlistContext';
import { useCart } from './CartContext';

// --- ASSET IMPORTS ---
import nikeMens1 from '../assets/mens/nike-mens1.png';
import nikeMens2 from '../assets/mens/nike-mens2.png';
import nikeMens3 from '../assets/mens/nike-mens3.png';
import nikeMens4 from '../assets/mens/nike-mens4.png';

// --- MOCK DATA for Men's Wear ---
const mensProducts = [
  { id: 'red', name: 'Nike Air Max (Black)', description: 'Classic Comfort', rating: 4.2, color: 'text-red-500', image_url: nikeMens1, price: 120, discount: 25, sizes: [
    { size: 7, available: true }, { size: 8, available: false }, { size: 9, available: true }, { size: 10, available: true }
  ]},
  { id: 'blue', name: 'Nike 1 (White-Black)', description: 'Timeless Style', rating: 4.5, color: 'text-blue-500', image_url: nikeMens2, price: 170, sizes: [
    { size: 8, available: true }, { size: 9, available: true }, { size: 10, available: false }, { size: 11, available: true }
  ]},
  { id: 'black', name: 'Nike Free Run (Black-Red)', description: 'Premium Basketball', rating: 4.8, color: 'text-gray-800', image_url: nikeMens3, price: 100, discount: 10, sizes: [
    { size: 9, available: true }, { size: 10, available: true }, { size: 11, available: false }
  ]},
  { id: 'yellow', name: 'Air Jordan 4 (Blackish-White)', description: 'Flexibel and Light', rating: 4.6, color: 'text-yellow-500', image_url: nikeMens4, price: 210, sizes: [
    { size: 8, available: true }, { size: 9, available: false }, { size: 10, available: true }
  ]},
];

const MensWear = () => {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [notification, setNotification] = useState({ show: false, message: '' });
  const { addToCart } = useCart();
  const { isInWishlist } = useWishlist();
  const location = useLocation();

  const showNotification = (message, type = 'success') => {
    setNotification({ show: true, message, type });
    setTimeout(() => {
      setNotification({ show: false, message: '', type: 'success' });
    }, 3000);
  };

  const handleAddToCart = (product, quantity, size) => {
    const success = addToCart(product, quantity, size, location.pathname);
    if (success) {
      showNotification(`${product.name} added to cart!`);
    } else {
      showNotification('Please select sizes', 'warning');
    }
    return success;
  };

  return (
    <>
      <Notification message={notification.message} show={notification.show} type={notification.type} />
      <main className="p-4 sm:p-6 md:p-10 bg-gray-100">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-6 md:mb-10 border-l-4 border-blue-500 pl-4">
            Men&apos;s Collection
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-4 sm:gap-8">
            {mensProducts.slice(0, 4).map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={() => setSelectedProduct(product)}
                onAddToCart={handleAddToCart}
                isInWishlist={isInWishlist(product.id)}
              />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              to="/shop-mens"
              className="bg-gray-900 text-white font-semibold py-3 px-10 rounded-full hover:bg-gray-700 transition-colors shadow-lg text-lg"
            >
              Shop Now
            </Link>
          </div>
        </div>
      </main>
      <ProductDetailModal 
        product={selectedProduct} 
        onClose={() => setSelectedProduct(null)} 
        onAddToCart={handleAddToCart}
      />
    </>
  );
};

export default MensWear;