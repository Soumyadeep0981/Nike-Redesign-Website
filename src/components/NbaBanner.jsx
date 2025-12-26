import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

// Import the local banner image
import nbaBannerImage from '../assets/ad-banner/kids-nba.png';

const NbaBanner = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'], // Animate from when the component enters the viewport until it leaves
  });

  // Create a parallax effect for the background image
  const backgroundParallaxY = useTransform(scrollYProgress, [0, 1], ['-25%', '25%']);

  return (
    <div className="my-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-4xl font-extrabold text-gray-900 mb-10 border-l-4 border-orange-500 pl-3">NBA Premium Collection</h2>
      <motion.section 
        ref={containerRef}
        className="relative h-[70vh] md:h-[80vh] bg-gray-900 overflow-hidden rounded-lg"
      >
        {/* Background Image with Parallax Effect */}
        <motion.div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${nbaBannerImage})`, y: backgroundParallaxY }}
        />
        {/* Gradient overlay for better text readability */}
      </motion.section>
      {/* "Coming Soon" Button below the banner */}
      <div className="text-center -mt-8 relative z-10">
        <motion.button
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          whileHover={{ scale: 1.1, boxShadow: '0px 10px 30px rgba(255, 100, 0, 0.5)', y: -5 }}
          className="bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold text-xl tracking-wider py-4 px-12 rounded-full shadow-lg uppercase"
        >
          Coming Soon
        </motion.button>
      </div>
    </div>
  );
};

export default NbaBanner;