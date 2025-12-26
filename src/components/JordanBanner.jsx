import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

// Import the local banner image
import jordanBannerImage from '../assets/ad-banner/jordan-banner.png';

// Animation variants for the staggered heading
const headingContainerVariants = {
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const wordVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 100, damping: 12 },
  },
};

const JordanBanner = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'], // Animate from when the component enters the viewport until it leaves
  });

  // Create a parallax effect for the background image
  const backgroundParallaxY = useTransform(scrollYProgress, [0, 1], ['-25%', '25%']);
  const heading = "The Jordan Collection".split(" ");

  // Create a separate, more subtle parallax effect for the content
  const contentParallaxY = useTransform(scrollYProgress, [0, 1], [0, -75]);

  return (
    <div className="my-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-4xl font-extrabold text-gray-900 mb-10 border-l-4 border-red-500 pl-3">Jordan Premium Collection</h2>
      <motion.section 
        ref={containerRef}
        className="relative h-[70vh] md:h-[80vh] bg-gray-900 overflow-hidden flex items-center rounded-lg"
      >
        {/* Background Image with Parallax Effect */}
        <motion.div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${jordanBannerImage})`, y: backgroundParallaxY }}
        />
        {/* Gradient overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent"></div>

        {/* Content */}
        <motion.div style={{ y: contentParallaxY }} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left text-white">
          <motion.h2 
            className="text-sm font-bold uppercase tracking-widest text-red-500"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            Flight Takes Form
          </motion.h2>
          <motion.h1
            className="mt-4 text-5xl md:text-7xl font-black tracking-tighter [text-shadow:_0_2px_8px_rgb(0_0_0_/_60%)]"
            variants={headingContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
          >
            {heading.map((word, index) => (
              <motion.span key={index} variants={wordVariants} className="inline-block mr-4">
                {word}
              </motion.span>
            ))}
          </motion.h1>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.8, ease: 'easeOut' }}>
            <Link to="/jordan-collection" className="mt-10 inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-full text-white bg-red-600 shadow-lg shadow-red-500/30 transition-all duration-300 hover:bg-red-500 hover:scale-105 hover:shadow-xl hover:shadow-red-500/50 md:text-lg">
              Shop Now <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </motion.div>
        </motion.div>
      </motion.section>
    </div>
  );
};

export default JordanBanner;