import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CreditCard, Banknote, Landmark, ShieldCheck, SmartphoneNfc } from 'lucide-react';
import Navbar from '../Navbar';

const PaymentOption = () => {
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

  const paymentMethods = [
    { name: 'Credit & Debit Cards', icon: <CreditCard size={32} className="text-blue-500" /> },
    { name: 'UPI', icon: <SmartphoneNfc size={32} className="text-green-500" /> },
    { name: 'Net Banking', icon: <Landmark size={32} className="text-purple-500" /> },
    { name: 'Cash on Delivery', icon: <Banknote size={32} className="text-yellow-500" /> },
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
          Payment Options
        </motion.h1>

        {/* Accepted Methods Section */}
        <motion.section
          className="mb-16"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.h2 variants={itemVariants} className="text-3xl font-bold mb-8 border-l-4 border-blue-500 pl-4">
            Accepted Payment Methods
          </motion.h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {paymentMethods.map((method) => (
              <motion.div
                key={method.name}
                variants={itemVariants}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 flex flex-col items-center text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="mb-4">{method.icon}</div>
                <h3 className="text-xl font-semibold">{method.name}</h3>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Security Section */}
        <motion.section
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.h2 variants={itemVariants} className="text-3xl font-bold mb-8 border-l-4 border-green-500 pl-4">
            Secure Payments
          </motion.h2>
          <motion.div variants={itemVariants} className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 flex items-center gap-6">
            <ShieldCheck size={48} className="text-green-500 flex-shrink-0" />
            <div>
              <h3 className="text-2xl font-bold mb-2">Your Security is Our Priority</h3>
              <p className="text-lg text-gray-700 dark:text-gray-300">
                We use industry-standard SSL encryption to protect your details. Your payment information is always safe and secure with us.
              </p>
            </div>
          </motion.div>
        </motion.section>
      </main>
    </div>
  );
};

export default PaymentOption;