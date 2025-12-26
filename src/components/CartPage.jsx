import React from 'react';
import { Link } from 'react-router-dom';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import { useCart } from './CartContext';
import Navbar from './Navbar';
import { Plus, Minus, Trash2 } from 'lucide-react';

const CartPage = () => {
    const { cartItems, removeFromCart, updateItemQuantity, lastShoppingPath } = useCart();

    // Calculate the total price of all items in the cart
    const cartTotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

    const formattedTotal = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
    }).format(cartTotal);

    return (
        <motion.div 
            className="min-h-screen bg-gray-100 font-sans"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
        >
            {/* Navbar container with blurred background, consistent with other pages */}
            <div className="fixed top-0 left-0 w-full z-20 bg-gray-800/80 backdrop-blur-md shadow-lg">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* We pass dummy props as search is not needed here, and products prop is removed */}
                    <Navbar searchQuery="" setSearchQuery={() => {}} isSearchOpen={false} setIsSearchOpen={() => {}} />
                </div>
            </div>
            {/* Add padding-top to push content below the fixed navbar */}
            <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pt-28">
                <h1 className="text-4xl font-extrabold mt-4 text-gray-900 mb-10 border-l-4 border-blue-500 pl-4">Your Cart</h1> 

                {cartItems.length === 0 ? (
                    <div className="text-center py-16 bg-white rounded-lg shadow-md">
                        <p className="text-2xl text-gray-600 mb-4">Your cart is empty.</p>
                        <Link to={lastShoppingPath} className="text-lg text-blue-600 hover:underline font-semibold">
                            Continue Shopping
                        </Link>
                    </div>
                ) : (
                    <div className="bg-white rounded-lg shadow-md">
                        {/* Cart Items */}
                        <div className="divide-y divide-gray-200">
                            {cartItems.map(item => (
                                <div key={item.cartItemId} className="flex items-center p-6">
                                    <img src={item.image_url || item.image} alt={item.name} className="w-24 h-24 object-contain rounded-lg mr-6" />
                                    <div className="flex-grow">
                                        <h2 className="font-bold text-lg text-gray-800">{item.name}</h2>
                                        <p className="text-sm text-gray-500">Size: {item.size}</p>
                                        <p className="text-sm text-gray-500 font-semibold">{new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(item.price)}</p>
                                    </div>
                                    <div className="flex items-center space-x-6">
                                        {/* Quantity Selector */}
                                        <div className="flex items-center border border-gray-300 rounded-full">
                                            <button onClick={() => updateItemQuantity(item.cartItemId, item.quantity - 1)} className="p-2 text-gray-600 hover:text-black transition-colors">
                                                <Minus size={16} />
                                            </button>
                                            <span className="px-4 font-semibold text-lg">{item.quantity}</span>
                                            <button onClick={() => updateItemQuantity(item.cartItemId, item.quantity + 1)} className="p-2 text-gray-600 hover:text-black transition-colors">
                                                <Plus size={16} />
                                            </button>
                                        </div>
                                        {/* Remove Button */}
                                        <button onClick={() => removeFromCart(item.cartItemId)} className="text-gray-400 hover:text-red-500 transition-colors">
                                            <Trash2 size={20} />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Cart Summary */}
                        <div className="p-6 bg-gray-50 rounded-b-lg border-t border-gray-200">
                            <div className="flex justify-end items-center">
                                <span className="text-xl font-semibold text-gray-800 mr-4">Total:</span>
                                <span className="text-3xl font-bold text-gray-900">{formattedTotal}</span>
                            </div>
                            <div className="flex justify-end mt-6">
                                <button className="bg-gray-900 text-white font-semibold py-3 px-10 rounded-full hover:bg-gray-700 transition-colors shadow-lg">
                                    Proceed to Checkout
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </motion.div>
    );
};

export default CartPage;