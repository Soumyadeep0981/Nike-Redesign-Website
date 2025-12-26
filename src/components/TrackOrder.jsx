import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Truck, Package, CheckCircle, CircleDotDashed, Loader2 } from 'lucide-react';
import Navbar from './Navbar';

// Animation variants for the main container
const containerVariants = {
  hidden: { opacity: 0, y: 100 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      when: "beforeChildren",
      staggerChildren: 0.1,
    },
  },
  exit: { opacity: 0, y: -50 },
};

// Animation variants for individual items
const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const TrackOrder = (props) => {
  const [orderId, setOrderId] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [trackingInfo, setTrackingInfo] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!orderId || !email) {
      setError('Please enter both Order ID and Email.');
      setTrackingInfo(null);
      return;
    }
    setError('');
    setIsLoading(true);
    setTrackingInfo(null);

    // Simulate an API call
    setTimeout(() => {
      setIsLoading(false);
      if (orderId === '12345' && email.includes('@')) {
        setTrackingInfo({
          id: '12345',
          status: 'In Transit',
          estimatedDelivery: 'December 12, 2025',
          history: [
            { status: 'Delivered', date: 'December 12, 2025', location: 'Your City, ST', completed: false },
            { status: 'In Transit', date: 'December 10, 2025', location: 'Regional Hub, ST', completed: true },
            { status: 'Shipped', date: 'December 9, 2025', location: 'Warehouse, CA', completed: true },
            { status: 'Order Placed', date: 'December 8, 2025', location: 'Online Store', completed: true },
          ],
        });
      } else {
        setError('Order not found. Please check your Order ID and Email.');
      }
    }, 1500);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-gray-100 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]"
    >
      <div className="fixed top-0 left-0 w-full z-20 bg-gray-800/80 backdrop-blur-md shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Navbar {...props} />
        </div>
      </div>

      <div className="flex justify-center items-start min-h-screen pt-28 pb-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="w-full max-w-2xl p-8 space-y-8 bg-white/80 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20"
        >
          <motion.div variants={itemVariants} className="text-center overflow-hidden">
            <motion.div initial={{ x: "-150%" }} animate={{ x: "0%" }} transition={{ duration: 1.2, type: "spring", stiffness: 60 }}>
              <motion.div
                animate={{ x: [0, -4, 0] }}
                transition={{
                  duration: 1.2,
                  repeat: Infinity,
                  repeatType: 'reverse',
                  ease: 'easeInOut'
                }}>
                <Truck size={48} className="mx-auto text-gray-800 mb-4" />
              </motion.div>
            </motion.div>
            <h2 className="text-3xl font-extrabold text-gray-900">Track Your Order</h2>
            <p className="text-gray-600 mt-2">Enter your order details to see its status.</p>
          </motion.div>

          <motion.form onSubmit={handleSubmit} className="space-y-4" variants={itemVariants}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="orderId" className="text-sm font-medium text-gray-700">Order ID</label>
                <motion.input whileFocus={{ scale: 1.02 }} id="orderId" name="orderId" type="text" value={orderId} onChange={e => setOrderId(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white/50 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow" placeholder="e.g., 12345" />
              </div>
              <div>
                <label htmlFor="email" className="text-sm font-medium text-gray-700">Email Address</label>
                <motion.input whileFocus={{ scale: 1.02 }} id="email" name="email" type="email" value={email} onChange={e => setEmail(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white/50 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow" placeholder="you@example.com" />
              </div>
            </div>
            <AnimatePresence>
              {error && <motion.p initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-red-500 text-sm text-center">{error}</motion.p>}
            </AnimatePresence>
            <div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                disabled={isLoading}
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-full shadow-lg text-sm font-medium text-white bg-gray-900 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-800 disabled:bg-gray-400"
              >
                {isLoading ? (
                  <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Tracking...</>
                ) : 'Track Order'}
              </motion.button>
            </div>
          </motion.form>

          <AnimatePresence>
            {trackingInfo && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="pt-8 border-t border-gray-200"
              >
                <motion.div variants={itemVariants} className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-800">Order #{trackingInfo.id}</h3>
                  <p className="text-lg font-medium text-blue-600">{trackingInfo.status}</p>
                  <p className="text-sm text-gray-500">Estimated Delivery: {trackingInfo.estimatedDelivery}</p>
                </motion.div>

                <motion.div variants={itemVariants} className="relative pl-8">
                  {/* Timeline line */}
                  <motion.div 
                    className="absolute left-[43px] top-2 bottom-2 w-0.5 bg-gray-200 origin-top"
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                  />
                  
                  {trackingInfo.history.map((item, index) => (
                    <motion.div key={index} variants={itemVariants} className="flex items-start mb-8 last:mb-0 relative">
                      <div className="z-10 flex-shrink-0 bg-white p-2 rounded-full border-2 border-gray-200">
                        {item.completed ? (
                          <CheckCircle size={20} className="text-green-500" />
                        ) : (
                          <CircleDotDashed size={20} className="text-blue-500 animate-spin-slow" />
                        )}
                      </div>
                      <div className="ml-4">
                        <p className="font-semibold text-gray-800">{item.status}</p>
                        <p className="text-sm text-gray-600">{item.location}</p>
                        <p className="text-xs text-gray-400">{item.date}</p>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default TrackOrder;