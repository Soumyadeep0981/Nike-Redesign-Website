import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './Navbar';
import Notification from './Notification';
import { Link } from 'react-router-dom';
import { User, Package, MapPin, CreditCard, Settings, LogOut } from 'lucide-react';

// Animation Variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const sidebarVariants = {
  hidden: { x: -50, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

const YourAccount = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  // eslint-disable-next-line no-unused-vars
  const [notification, setNotification] = useState({ show: false, message: '' });

  // Mock user data
  const user = {
    name: 'Soumyadeep Chowdhury',
    email: 'soumyadeep@example.com',
    avatar: 'https://ui-avatars.com/api/?name=Soumyadeep+Chowdhury&background=000&color=fff',
    memberSince: '2024',
  };

  const tabs = [
    { id: 'profile', label: 'Profile', icon: <User size={20} /> },
    { id: 'orders', label: 'Orders', icon: <Package size={20} /> },
    { id: 'addresses', label: 'Addresses', icon: <MapPin size={20} /> },
    { id: 'payment', label: 'Payment Methods', icon: <CreditCard size={20} /> },
    { id: 'settings', label: 'Settings', icon: <Settings size={20} /> },
  ];

  const renderContent = () => {
    // Using AnimatePresence to animate tab content changes
    return (
        <AnimatePresence mode="wait">
            <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
            >
                {(() => {
                    switch (activeTab) {
                        case 'profile':
                            return (
                                <div className="space-y-6">
                                    <h2 className="text-2xl font-bold text-gray-900">Profile Information</h2>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                                            <input type="text" value={user.name} readOnly className="w-full rounded-lg border-gray-300 bg-gray-50 px-4 py-2 focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-all" />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                                            <input type="email" value={user.email} readOnly className="w-full rounded-lg border-gray-300 bg-gray-50 px-4 py-2 focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-all" />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Member Since</label>
                                            <input type="text" value={user.memberSince} readOnly className="w-full rounded-lg border-gray-300 bg-gray-50 px-4 py-2 focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-all" />
                                        </div>
                                    </div>
                                    <div className="pt-4">
                                        <motion.button 
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                            className="bg-black text-white px-6 py-2.5 rounded-full font-medium hover:bg-gray-800 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 duration-200">
                                            Edit Profile
                                        </motion.button>
                                    </div>
                                </div>
                            );
                        case 'orders':
                            return (
                                <div className="space-y-6">
                                    <h2 className="text-2xl font-bold text-gray-900">Order History</h2>
                                    <div className="bg-gray-50 rounded-xl p-8 text-center border border-gray-100">
                                        <Package size={48} className="mx-auto text-gray-300 mb-4" />
                                        <p className="text-gray-500 mb-4">You haven't placed any orders yet.</p>
                                        <Link to="/shop-mens">
                                            <motion.button 
                                                whileHover={{ scale: 1.05 }}
                                                whileTap={{ scale: 0.95 }}
                                                className="text-black font-semibold hover:underline">
                                                Start Shopping
                                            </motion.button>
                                        </Link>
                                    </div>
                                </div>
                            );
                        case 'addresses':
                            return (
                                <div className="space-y-6">
                                    <h2 className="text-2xl font-bold text-gray-900">Saved Addresses</h2>
                                    <div className="bg-gray-50 rounded-xl p-6 border border-gray-100 flex items-start justify-between">
                                        <div>
                                            <span className="bg-gray-200 text-xs font-bold px-2 py-1 rounded uppercase tracking-wider mb-2 inline-block">Default</span>
                                            <p className="font-semibold text-gray-900">{user.name}</p>
                                            <p className="text-gray-600">123 Nike Street</p>
                                            <p className="text-gray-600">Meerut, OR 250002</p>
                                            <p className="text-gray-600">India</p>
                                        </div>
                                        <button className="text-gray-400 hover:text-black">Edit</button>
                                    </div>
                                    <motion.button 
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        className="flex items-center text-black font-semibold hover:underline">
                                        <span className="text-xl mr-2">+</span> Add New Address
                                    </motion.button>
                                </div>
                            );
                        default:
                            return (
                                <div className="space-y-6">
                                    <h2 className="text-2xl font-bold text-gray-900">{tabs.find(t => t.id === activeTab)?.label}</h2>
                                    <p className="text-gray-500">Settings for {activeTab} will appear here.</p>
                                </div>
                            );
                    }
                })()}
            </motion.div>
        </AnimatePresence>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-gray-100 font-sans"
    >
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

      <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 ${isSearchOpen ? 'pt-0' : 'pt-24'}`}>
        <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="bg-white rounded-2xl shadow-xl overflow-hidden min-h-[600px] flex flex-col md:flex-row"
        >
          {/* Sidebar */}
          <motion.div 
            variants={sidebarVariants}
            className="w-full md:w-1/4 bg-gray-50 p-6 border-r border-gray-100"
          >
            <div className="flex items-center space-x-4 mb-8">
              <img src={user.avatar} alt="Profile" className="w-16 h-16 rounded-full border-2 border-gray-100 shadow-sm" />
              <div className="overflow-hidden">
                <h3 className="font-bold text-lg text-gray-900 truncate">{user.name}</h3>
                <p className="text-sm text-gray-500">Nike Member</p>
              </div>
            </div>
            <nav className="space-y-1">
              {tabs.map((tab) => (
                <motion.button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                    activeTab === tab.id ? 'bg-black text-white shadow-md' : 'text-gray-600 hover:bg-gray-100'
                  }`}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {tab.icon}
                  <span className="font-medium">{tab.label}</span>
                </motion.button>
              ))}
              <div className="pt-6 mt-6 border-t border-gray-100">
                <motion.button 
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
                >
                    <LogOut size={20} />
                    <span className="font-medium">Sign Out</span>
                </motion.button>
              </div>
            </nav>
          </motion.div>

          {/* Content Area */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }}
            className="flex-1 p-8 md:p-12 bg-white"
          >
            {renderContent()}
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default YourAccount;