import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, ShoppingCart, CreditCard, Truck, RotateCcw } from 'lucide-react';
import Navbar from '../Navbar';



const TermsOfSale = () => {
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
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } },
  };

  const terms = [
    {
      icon: <FileText size={28} className="text-blue-500" />,
      title: "1. Introduction",
      content: "These Terms of Sale govern the purchase of products from Nike's official website. By placing an order, you agree to be bound by these terms and our Privacy Policy. Please read them carefully."
    },
    {
      icon: <ShoppingCart size={28} className="text-green-500" />,
      title: "2. Orders",
      content: "All orders are subject to acceptance and availability. We reserve the right to refuse or cancel an order for any reason, including limitations on quantities available for purchase, inaccuracies, or errors in product or pricing information."
    },
    {
      icon: <CreditCard size={28} className="text-purple-500" />,
      title: "3. Pricing and Payment",
      content: "All prices are listed in your local currency and are inclusive of applicable taxes. We accept various payment methods, including credit/debit cards and other digital payment options. Payment must be received in full before dispatch of goods."
    },
    {
      icon: <Truck size={28} className="text-yellow-500" />,
      title: "4. Shipping and Delivery",
      content: "We aim to deliver your order within the estimated timeframe, but delays are occasionally inevitable. Please refer to our Delivery page for more detailed information on shipping options and costs."
    },
    {
      icon: <RotateCcw size={28} className="text-red-500" />,
      title: "5. Returns and Refunds",
      content: "Our goal is your complete satisfaction. If you are not entirely happy with your purchase, you may return it within 30 days for a full refund or exchange, subject to our Returns Policy."
    }
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-gray-100 font-sans selection:bg-blue-500/30">
      <div className="fixed top-0 left-0 w-full z-20 bg-black/60 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Navbar
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            isSearchOpen={isSearchOpen}
            setIsSearchOpen={setIsSearchOpen}
          />
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 pt-32">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-white drop-shadow-2xl">
            Terms of Sale
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-400">
            Your guide to purchasing from Nike.
          </p>
        </motion.div>

        <motion.div
          className="space-y-8"
          variants={sectionVariants}
          initial="hidden"
          animate="visible"
        >
          {terms.map((term, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="bg-gray-900/50 backdrop-blur-sm rounded-xl shadow-lg p-8 border border-white/10 transition-all duration-300 hover:border-blue-500/50"
            >
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0 bg-gray-800 p-4 rounded-full ring-1 ring-white/10">
                  {term.icon}
                </div>
                <div>
                  <h2 className="text-2xl font-bold mb-3 text-white">{term.title}</h2>
                  <p className="text-lg text-gray-400 leading-relaxed">
                    {term.content}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </main>

    </div>
  );
};

export default TermsOfSale;