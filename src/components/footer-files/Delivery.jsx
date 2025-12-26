import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Truck, Package, Clock, HelpCircle, ArrowRight } from 'lucide-react';
import Navbar from '../Navbar';
import Footer from '../Footer';
import { Link } from 'react-router-dom';

const Delivery = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white">
      <div className="fixed top-0 left-0 w-full z-20 bg-gray-800/80 backdrop-blur-md shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Navbar
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            isSearchOpen={isSearchOpen}
            setIsSearchOpen={setIsSearchOpen}
          />
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 pt-32">
        <motion.h1
          className="text-4xl md:text-5xl font-extrabold tracking-tight text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Delivery Information
        </motion.h1>

        {/* Shipping Options Section */}
        <motion.section
          className="mb-16"
          variants={sectionVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h2 variants={itemVariants} className="text-3xl font-bold mb-8 border-l-4 border-blue-500 pl-4">
            <Truck className="inline-block mr-3" size={28} /> Shipping Options
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <motion.div variants={itemVariants} className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-xl font-semibold mb-2">Standard Delivery</h3>
              <p className="text-gray-600 dark:text-gray-400">Estimated: 5-7 business days</p>
              <p className="text-lg font-bold mt-3">Free</p>
            </motion.div>
            <motion.div variants={itemVariants} className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-xl font-semibold mb-2">Express Delivery</h3>
              <p className="text-gray-600 dark:text-gray-400">Estimated: 2-3 business days</p>
              <p className="text-lg font-bold mt-3">$15.00</p>
            </motion.div>
            <motion.div variants={itemVariants} className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-xl font-semibold mb-2">Next-Day Delivery</h3>
              <p className="text-gray-600 dark:text-gray-400">Estimated: 1 business day</p>
              <p className="text-lg font-bold mt-3">$25.00</p>
            </motion.div>
          </div>
        </motion.section>

        {/* Tracking Section */}
        <motion.section
          className="mb-16"
          variants={sectionVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h2 variants={itemVariants} className="text-3xl font-bold mb-8 border-l-4 border-green-500 pl-4">
            <Package className="inline-block mr-3" size={28} /> Track Your Package
          </motion.h2>
          <motion.div variants={itemVariants} className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 text-center">
            <p className="text-lg text-gray-700 dark:text-gray-300 mb-4">
              Want to know where your order is right now?
            </p>
            <Link
              to="/order-status"
              className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-full text-white bg-blue-600 hover:bg-blue-700 transition-colors duration-300 shadow-md"
            >
              View Order Status
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </motion.div>
        </motion.section>

        {/* FAQs Section */}
        <motion.section
          variants={sectionVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h2 variants={itemVariants} className="text-3xl font-bold mb-8 border-l-4 border-purple-500 pl-4">
            <HelpCircle className="inline-block mr-3" size={28} /> Frequently Asked Questions
          </motion.h2>
          <div className="space-y-4">
            <motion.div variants={itemVariants} className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-semibold mb-2">How can I change my delivery address?</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Once an order is placed, the delivery address cannot be changed. Please ensure your address is correct before confirming your purchase.
              </p>
            </motion.div>
            <motion.div variants={itemVariants} className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-semibold mb-2">What if I miss my delivery?</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Our delivery partner will usually attempt delivery multiple times or leave a notification for pickup at a local depot.
              </p>
            </motion.div>
            <motion.div variants={itemVariants} className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-semibold mb-2">Do you deliver internationally?</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Currently, we only offer delivery within India. We are working to expand our shipping options soon!
              </p>
            </motion.div>
          </div>
        </motion.section>
      </main>
    </div>
  );
};

export default Delivery;