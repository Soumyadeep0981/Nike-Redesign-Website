import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Leaf, Recycle, Globe, ZapOff, Wind, Droplets, ArrowRight } from 'lucide-react';
import Navbar from '../Navbar';
import { Link } from 'react-router-dom';

const Sustainability = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut", staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const pillars = [
    {
      icon: <Recycle size={32} className="text-green-500" />,
      title: 'Sustainable Materials',
      description: 'We\'re innovating with recycled and renewable materials to reduce our impact, including recycled polyester and our revolutionary Nike Grind.',
    },
    {
      icon: <Globe size={32} className="text-blue-500" />,
      title: 'Circular Design',
      description: 'Our goal is a circular future. We design products to be durable, repairable, and ultimately, recyclable.',
    },
    {
      icon: <ZapOff size={32} className="text-yellow-500" />,
      title: 'Carbon Reduction',
      description: 'We are committed to reducing our carbon footprint across our entire supply chain, from manufacturing to shipping.',
    },
    {
      icon: <Droplets size={32} className="text-cyan-500" />,
      title: 'Water Stewardship',
      description: 'We are working to reduce water usage in our processes and protect water resources in the communities where we operate.',
    },
  ];

  const stats = [
    { value: '78%', label: 'Of all polyester used is recycled' },
    { value: '1B+', label: 'Plastic bottles diverted from landfills annually' },
    { value: '100%', label: 'Renewable energy in owned & operated facilities' },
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
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
            Our Commitment to a Better World
          </h1>
          <p className="mt-4 max-w-3xl mx-auto text-lg md:text-xl text-gray-600 dark:text-gray-300">
            Nike's mission is to move the world forward through the power of sport. That means protecting the future of the planet.
          </p>
        </motion.div>

        {/* Move to Zero Section */}
        <motion.section
          className="mb-20 text-center"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.div variants={itemVariants} className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
            <Leaf className="mx-auto text-green-500 h-12 w-12 mb-4" />
            <h2 className="text-3xl font-bold mb-2">Move to Zero</h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-4xl mx-auto">
              Move to Zero is Nike’s journey toward zero carbon and zero waste to help protect the future of sport. We believe in a better world, and we're committed to creating it.
            </p>
          </motion.div>
        </motion.section>

        {/* Key Pillars Section */}
        <motion.section
          className="mb-20"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <h2 className="text-3xl font-bold mb-12 text-center">Our Key Pillars</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {pillars.map((pillar) => (
              <motion.div
                key={pillar.title}
                variants={itemVariants}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 text-center"
              >
                <div className="flex justify-center mb-4">{pillar.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{pillar.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{pillar.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Impact Section */}
        <motion.section
          className="mb-20"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <h2 className="text-3xl font-bold mb-12 text-center">Our Impact by the Numbers</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                variants={itemVariants}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 text-center"
              >
                <p className="text-5xl font-extrabold text-blue-500">{stat.value}</p>
                <p className="mt-2 text-lg font-medium text-gray-600 dark:text-gray-400">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Join Us Section */}
        <motion.section
          className="text-center"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.div variants={itemVariants} className="bg-blue-600 text-white rounded-lg shadow-lg p-10">
            <h2 className="text-3xl font-bold mb-2">Join the Movement</h2>
            <p className="text-lg mb-6 max-w-2xl mx-auto">
              Small steps make a big difference. Learn how you can contribute to a more sustainable future with Nike.
            </p>
            <Link
              to="/shop-mens"
              className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-full text-blue-600 bg-white hover:bg-gray-200 transition-colors duration-300"
            >
              Shop Sustainable Styles <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </motion.div>
        </motion.section>
      </main>

    </div>
  );
};

export default Sustainability;