import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Facebook, Twitter, Instagram, Youtube, MapPin, ArrowUp } from 'lucide-react';
import nikeLogo from '../assets/nikelogo.png';
import { Link } from 'react-router-dom';

const Footer = () => {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [isNewsletterSubmitted, setIsNewsletterSubmitted] = useState(false);

  const footerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const footerSections = [
    {
      title: 'Find A Store', 
      links: [{ text: 'Become A Member', href: '/member' }, { text: 'Send Us Feedback', href: '/feedback' }],
    },
    {
      title: 'Get Help',
      links: [{ text: 'Order Status', href: '/order-status' }, { text: 'Delivery', href: '/delivery' }, { text: 'Returns', href: '/returns' }, { text: 'Payment Options', href: '/payment-options' }, { text: 'Contact Us', href: '/contact-us' }],
    },
    {
      title: 'About Nike',
      links: [{ text: 'News', href: '/news' }, { text: 'Careers', href: '/careers' }, { text: 'Investors', href: '/investors' }, { text: 'Sustainability', href: '/sustainability' }],
    },
  ];

  const socialIcons = [
    { id: 'twitter', name: 'Twitter', icon: <Twitter size={20} />, href: '#' },
    { id: 'facebook', name: 'Facebook', icon: <Facebook size={20} />, href: '#' },
    { id: 'instagram', name: 'Instagram', icon: <Instagram size={20} />, href: '#' },
    { id: 'youtube', name: 'YouTube', icon: <Youtube size={20} />, href: '#' },
  ];

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    setIsNewsletterSubmitted(true);
  };

  return (
    <>
      <motion.footer
        className="bg-gray-900 text-gray-400 pt-20 pb-8"
        variants={footerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top section with links and newsletter */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            {/* Link Sections */}
            {footerSections.map((section) => (
              <motion.div key={section.title} variants={itemVariants}>
                <h3 className="text-white font-bold uppercase tracking-wider text-sm">{section.title}</h3>
                <ul className="mt-4 space-y-3">
                  {section.links.map((link, index) => (
                    <li key={index}>
                      {link.href.startsWith('/') ? (
                        <Link to={link.href} className="hover:text-white transition-colors duration-300">
                          {link.text}
                        </Link>
                      ) : (
                        <a href={link.href} className="hover:text-white transition-colors duration-300">{link.text}</a>
                      )}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}

            {/* Newsletter Section */}
            <motion.div variants={itemVariants} className="md:col-span-2 lg:col-span-1">
              <h3 className="text-white font-bold uppercase tracking-wider text-sm">Join Our Newsletter</h3>
              <p className="mt-4 text-sm">Be the first to know about new arrivals, sales & promos!</p>
              <AnimatePresence mode="wait">
                {isNewsletterSubmitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="mt-4 p-3 bg-green-900/30 border border-green-500/50 rounded-md text-green-400 text-sm font-medium"
                  >
                    Thank you for joining!
                  </motion.div>
                ) : (
                  <motion.form key="form" initial={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-4 flex" onSubmit={handleNewsletterSubmit}>
                    <input
                      required
                      type="email"
                      placeholder="Your email"
                      className="w-full bg-gray-800 border border-gray-700 text-white px-4 py-2 rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button
                      type="submit"
                      className="bg-white text-black font-bold px-4 py-2 rounded-r-md hover:bg-gray-300 transition-colors"
                    >
                      Sign Up
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Bottom section with social, copyright, etc. */}
          <motion.div
            className="border-t border-gray-800 pt-8"
            variants={itemVariants}
          >
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
              {/* Social Icons */} 
              <div className="flex items-center space-x-5">
                {socialIcons.map((social) => (
                  <a key={social.id} href={social.href} className="text-gray-500 hover:text-white hover:scale-110 transition-all duration-300">
                    {social.icon}
                    <span className="sr-only">{social.name}</span>
                  </a>
                ))}
              </div>

              {/* Copyright and Location */}
              <div className="flex items-center text-gray-500 text-xs sm:text-sm">
                <MapPin size={16} className="mr-2" />
                <span>India</span>
                <span className="mx-3 text-gray-700">|</span>
                <img src={nikeLogo} alt="Nike Logo" className="h-4 mr-2 opacity-50" />
                <span>&copy; {new Date().getFullYear()} Nike, Inc. All Rights Reserved</span>
              </div>

              {/* Legal Links */}
              <div className="flex space-x-4 text-xs">
                <Link to="/guides" className="hover:text-white">Guides</Link>
                <Link to="/terms-of-sale" className="hover:text-white">Terms of Sale</Link>
                <Link to="/privacy-policy" className="hover:text-white">Privacy Policy</Link>
              </div>
            </div>
            <div className="text-center text-gray-500 text-xs mt-8">
              Designed and developed by Soumyadeep Chowdhury
            </div>
          </motion.div>
        </div>
      </motion.footer>

      {/* Back to Top Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 bg-white text-black w-12 h-12 rounded-full flex items-center justify-center shadow-lg z-50"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <ArrowUp size={24} />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
};

export default Footer;