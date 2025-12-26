import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PackageCheck, MailQuestion, HelpCircle, ArrowRight, CalendarDays, Archive } from 'lucide-react';
import Navbar from '../Navbar';
import { Link } from 'react-router-dom';

const Returns = () => {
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

  const steps = [
    {
      title: "Visit Your Orders",
      description: "Go to your account and select the order you wish to return.",
      icon: <PackageCheck size={24} className="text-blue-500" />
    },
    {
      title: "Request a Return",
      description: "Follow the on-screen instructions to initiate the return process.",
      icon: <MailQuestion size={24} className="text-blue-500" />
    },
    {
      title: "Pack & Ship",
      description: "Pack the item securely and ship it using the provided return label.",
      icon: <Archive size={24} className="text-blue-500" />
    }
  ];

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
          Return Policy
        </motion.h1>

        {/* Return Promise Section */}
        <motion.section
          className="mb-16"
          variants={sectionVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h2 variants={itemVariants} className="text-3xl font-bold mb-8 border-l-4 border-blue-500 pl-4">
            <CalendarDays className="inline-block mr-3" size={28} /> Our Return Promise
          </motion.h2>
          <motion.div variants={itemVariants} className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 text-center hover:shadow-xl transition-shadow duration-300">
            <p className="text-2xl font-bold text-blue-500 mb-2">30-Day Returns</p>
            <p className="text-lg text-gray-700 dark:text-gray-300">
              Not completely satisfied? You can return most items within 30 days of delivery for a full refund. Items must be in an unworn and unwashed condition with all original tags attached.
            </p>
          </motion.div>
        </motion.section>

        {/* How to Return Section */}
        <motion.section
          className="mb-16"
          variants={sectionVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h2 variants={itemVariants} className="text-3xl font-bold mb-8 border-l-4 border-green-500 pl-4">
            <MailQuestion className="inline-block mr-3" size={28} /> How to Start a Return
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <motion.div key={index} variants={itemVariants} className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 text-center">
                <div className="flex justify-center mb-4">{step.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* FAQs Section */}
        <motion.section variants={sectionVariants} initial="hidden" animate="visible">
          <motion.h2 variants={itemVariants} className="text-3xl font-bold mb-8 border-l-4 border-purple-500 pl-4">
            <HelpCircle className="inline-block mr-3" size={28} /> Frequently Asked Questions
          </motion.h2>
          <div className="space-y-4">
            <motion.div variants={itemVariants} className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-semibold mb-2">How long does a refund take?</h3>
              <p className="text-gray-600 dark:text-gray-400">Refunds are typically processed within 5-7 business days after we receive and inspect your returned item.</p>
            </motion.div>
            <motion.div variants={itemVariants} className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-semibold mb-2">Can I exchange an item?</h3>
              <p className="text-gray-600 dark:text-gray-400">The fastest way to get a different item is to return your original purchase and place a new order.</p>
            </motion.div>
          </div>
        </motion.section>
      </main>
    </div>
  );
};

export default Returns;