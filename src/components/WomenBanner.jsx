import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

// Import the local banner image for the women's collection
import womenBannerImage from '../assets/ad-banner/women-banner.png';

// Import product images
import productImageShoes from '../assets/products/women-shoes.png';
import productImageLower from '../assets/products/women-lower.avif';
import productImageTshirt from '../assets/products/women-tshirt.avif';
import productImageBags from '../assets/products/women-bag.avif';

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

const productItems = [
  { name: 'Shoes', image: productImageShoes, link: '/women-shoes' },
  { name: 'Lowers', image: productImageLower, link: '/women-lower' },
  { name: 'T-Shirt', image: productImageTshirt, link: '/women-tshirts' },
  { name: 'Bags', image: productImageBags, link: '/women-bags' },
];

const productCardVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: (i) => ({
    opacity: 1,
    scale: 1,
    transition: { delay: i * 0.1, duration: 0.5, ease: 'easeOut' },
  }),
};

const WomenBanner = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'], // Animate from when the component enters the viewport until it leaves
  });

  // Create a parallax effect for the background image
  const backgroundParallaxY = useTransform(scrollYProgress, [0, 1], ['-25%', '25%']);

  // Create a separate, more subtle parallax effect for the content
  const contentParallaxY = useTransform(scrollYProgress, [0, 1], [0, -75]);

  const heading = "The Women's Collection".split(" ");
  return (
    <div className="my-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-4xl font-extrabold text-gray-900 mb-10 border-l-4 border-pink-500 pl-3">For the Women's</h2>
      <section 
        ref={containerRef}
        className="flex flex-col md:flex-row bg-gray-100 dark:bg-gray-900 overflow-hidden md:h-[80vh] min-h-[600px] rounded-lg"
      >
        {/* Left Side: Banner */}
        <div className="relative md:w-1/2 w-full h-[50vh] md:h-full flex items-center justify-center overflow-hidden">
          {/* Background Image with Parallax Effect */}
          <motion.div 
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${womenBannerImage})`, y: backgroundParallaxY }}
          />
          {/* Gradient overlay for better text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent"></div>

          {/* Content */}
          <motion.div style={{ y: contentParallaxY }} className="relative max-w-md mx-auto px-4 sm:px-6 lg:px-8 text-left text-white">
            <motion.h2 
              className="text-sm font-bold uppercase tracking-widest text-pink-400"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              Style Meets Performance
            </motion.h2>
            <motion.h1
              className="mt-4 text-5xl md:text-6xl font-black tracking-tighter [text-shadow:_0_2px_8px_rgb(0_0_0_/_60%)]"
              variants={headingContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.5 }}
            >
              {heading.map((word, index) => (
                <motion.span key={index} variants={wordVariants} className="inline-block mr-3">
                  {word}
                </motion.span>
              ))}
            </motion.h1>
          </motion.div>
        </div>

        {/* Right Side: Product List */}
        <div className="md:w-1/2 w-full p-8 lg:p-12 flex items-center justify-center">
          <div className="grid grid-cols-2 gap-4 lg:gap-6 w-full max-w-md">
            {productItems.map((item, i) => (
              <motion.div
                key={item.name}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-lg flex flex-col text-center transition-transform duration-300 hover:scale-105 hover:shadow-xl overflow-hidden"
                variants={productCardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.5 }}
                custom={i}
              >
                <div className="w-full h-40 overflow-hidden">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="p-4 flex flex-col items-center flex-grow">
                  <h3 className="text-lg font-bold text-gray-800 dark:text-white">{item.name}</h3>
                  <Link to={item.link} className="mt-auto pt-2 inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-full text-white bg-pink-600 transition-all duration-300 hover:bg-pink-500">
                    Shop Now <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default WomenBanner;