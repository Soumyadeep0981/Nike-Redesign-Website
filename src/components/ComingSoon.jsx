import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, Twitter, Instagram, Facebook } from 'lucide-react';
import nikeBg from '../assets/ad-banner/nike-35.jpg';

const ComingSoon = () => {
  const calculateTimeLeft = () => {
    const targetDate = new Date('2026-03-01T00:00:00');
    const now = new Date();
    let difference = +targetDate - +now;

    if (difference <= 0) {
      const daysInMs = 30 * 24 * 60 * 60 * 1000; // 30 Days loop
      const cycles = Math.ceil(Math.abs(difference) / daysInMs);
      difference += (cycles || 1) * daysInMs;
    }

    let timeLeft = {};

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }

    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearTimeout(timer);
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const timerComponents = Object.keys(timeLeft).map(interval => {
    if (!timeLeft[interval] && timeLeft[interval] !== 0) {
      return null;
    }

    return (
      <div key={interval} className="text-center p-2">
        <div className="relative h-16 w-16">
          <AnimatePresence>
            <motion.span
              key={timeLeft[interval]}
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              exit={{ y: '-100%', opacity: 0 }}
              transition={{ ease: 'backIn', duration: 0.4 }}
              className="absolute inset-0 flex items-center justify-center text-4xl md:text-5xl font-bold text-white"
            >{timeLeft[interval]}</motion.span>
          </AnimatePresence>
        </div>
        <span className="block text-lg capitalize mt-1">{interval}</span>
      </div>
    );
  });

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-gray-900">
      <motion.div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${nikeBg})` }}
        initial={{ scale: 1 }}
        animate={{ scale: 1.05 }}
        transition={{ duration: 15, ease: "linear", repeat: Infinity, repeatType: "mirror" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-black/80 backdrop-blur-sm" />
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen text-white p-4">
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-center"
        >
          <h1 className="text-5xl md:text-7xl font-black mb-4 tracking-tight text-white [text-shadow:_0_2px_8px_rgb(0_0_0_/_50%)]">
            Something Big is Coming
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
            We are preparing to launch a new collection that will redefine your style. Stay tuned!
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex flex-wrap justify-center space-x-2 md:space-x-6 mb-12 bg-white/10 backdrop-blur-lg p-4 rounded-xl border border-white/20 shadow-lg"
        >
          {timerComponents.length ? timerComponents : <span className="text-2xl font-bold">Time's up!</span>}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8, ease: 'easeOut' }}
          className="text-center w-full max-w-md mb-12"
        >
          <h3 className="text-2xl font-bold mb-3">Stay in the loop</h3>
          <p className="text-gray-300 mb-6">Sign up for updates and be the first to know when we launch.</p>
          <AnimatePresence mode="wait">
            {isSubmitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="p-4 bg-green-500/20 border border-green-500/50 rounded-xl text-green-400 font-semibold text-lg shadow-lg backdrop-blur-sm"
              >
                We will notify you shortly!
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col sm:flex-row gap-3"
                onSubmit={handleSubmit}
              >
                <input required type="email" placeholder="Enter your email" className="w-full flex-grow bg-white/20 border border-white/30 text-white px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-white/50 placeholder-gray-400 transition-all duration-300" />
                <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} type="submit" className="bg-white text-black font-bold px-8 py-3 rounded-md hover:bg-gray-200 transition-colors duration-300 shadow-lg">
                  Notify Me
                </motion.button>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="flex flex-col items-center gap-6"
        >
          <div className="flex space-x-6">
            <motion.a href="#" whileHover={{ scale: 1.2, rotate: -10 }} className="text-gray-400 hover:text-white transition-colors"><Twitter size={24} /></motion.a>
            <motion.a href="#" whileHover={{ scale: 1.2, rotate: 10 }} className="text-gray-400 hover:text-white transition-colors"><Instagram size={24} /></motion.a>
            <motion.a href="#" whileHover={{ scale: 1.2, rotate: -10 }} className="text-gray-400 hover:text-white transition-colors"><Facebook size={24} /></motion.a>
          </div>
          <Link to="/" className="flex items-center text-lg text-gray-300 hover:text-white transition-colors">
            <ArrowLeft size={20} className="mr-2" />
            Go Back Home
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default ComingSoon;