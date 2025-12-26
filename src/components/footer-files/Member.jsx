import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ArrowRight, Star, Truck, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

const benefits = [
  {
    icon: <Zap size={24} className="text-white" />,
    title: 'Exclusive Access',
    description: 'Get first dibs on the latest shoe drops and member-only products.',
  },
  {
    icon: <Truck size={24} className="text-white" />,
    title: 'Free Shipping',
    description: 'Enjoy free standard shipping on every single order.',
  },
  {
    icon: <Star size={24} className="text-white" />,
    title: 'Member Rewards',
    description: 'Unlock special rewards, birthday gifts, and unique experiences.',
  },
];

const Member = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
      },
    },
  };

  return (
    <section ref={ref} className="py-20 md:py-32 bg-gray-900 text-white overflow-hidden">
      <motion.div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        variants={containerVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
      >
        <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
          Become a Nike Member
        </motion.h2>
        <motion.p variants={itemVariants} className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-gray-300">
          Unlock the best of Nike. Join our community to get access to exclusive products, events, and offers.
        </motion.p>
        <motion.div variants={itemVariants} className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 text-left">
          {benefits.map((benefit) => (
            <motion.div
              key={benefit.title}
              className="bg-gray-800/50 p-6 rounded-xl border border-gray-700/50 transition-all duration-300"
              whileHover={{ scale: 1.05, y: -5, backgroundColor: 'rgba(31, 41, 55, 0.7)' }} // bg-gray-800 with opacity
            >
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 bg-blue-500 p-3 rounded-full shadow-lg shadow-blue-500/30">{benefit.icon}</div>
                <div>
                  <h3 className="text-lg font-bold text-white">{benefit.title}</h3>
                  <p className="mt-1 text-gray-400">{benefit.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
        <motion.div variants={itemVariants} className="mt-12">
          <motion.div
            whileHover={{ scale: 1.05, boxShadow: '0px 10px 30px rgba(255, 255, 255, 0.15)' }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          >
            <Link to="/signup" className="inline-flex items-center justify-center bg-white text-gray-900 font-bold py-4 px-10 rounded-full text-lg uppercase tracking-wider transition-colors duration-300 shadow-lg">
              Join Us <ArrowRight className="ml-2" size={20} />
            </Link>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Member;