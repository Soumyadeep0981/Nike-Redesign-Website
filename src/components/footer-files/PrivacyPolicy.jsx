import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Lock, Eye, UserCheck, Server } from 'lucide-react';
import Navbar from '../Navbar';



const PrivacyPolicy = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const policies = [
    {
      icon: <Shield size={32} className="text-blue-500" />,
      title: "Data Protection",
      content: "We implement robust security measures to protect your personal information from unauthorized access, alteration, disclosure, or destruction."
    },
    {
      icon: <Eye size={32} className="text-green-500" />,
      title: "Information Collection",
      content: "We collect information you provide directly to us, such as when you create an account, make a purchase, or contact our support team."
    },
    {
      icon: <Server size={32} className="text-purple-500" />,
      title: "Data Usage",
      content: "Your data is used to process transactions, improve our services, and communicate with you about promotions and updates."
    },
    {
      icon: <Lock size={32} className="text-red-500" />,
      title: "Third-Party Sharing",
      content: "We do not sell your personal data. We may share data with trusted service providers who assist us in operating our website."
    },
    {
      icon: <UserCheck size={32} className="text-yellow-500" />,
      title: "Your Rights",
      content: "You have the right to access, correct, or delete your personal information at any time. Contact us to exercise these rights."
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 50 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { type: "spring", damping: 15, stiffness: 100 }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 font-sans text-gray-900 dark:text-white">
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

      <div className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-black tracking-tighter text-gray-900 dark:text-white mb-6">
            Privacy Policy
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Your privacy is our priority. We are committed to protecting your personal data and ensuring transparency.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          {policies.map((policy, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ scale: 1.03, boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)", y: -5 }}
              className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl border border-gray-100 dark:border-gray-700 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-gray-100 dark:bg-gray-700 rounded-full opacity-50 group-hover:scale-[2.5] transition-transform duration-500 ease-in-out" />
              
              <div className="relative z-10">
                <div className="mb-6 p-3 bg-gray-50 dark:bg-gray-900 rounded-xl w-fit shadow-sm">
                  {policy.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">{policy.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{policy.content}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
   
    </div>
  );
};

export default PrivacyPolicy;