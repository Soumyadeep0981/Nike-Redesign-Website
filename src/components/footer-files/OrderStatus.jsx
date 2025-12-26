import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Check, Truck, Home, Loader } from 'lucide-react';

const statuses = [
  { name: 'Order Confirmed', icon: Check, description: 'Your order has been received and confirmed.' },
  { name: 'Processing', icon: Loader, description: 'We are preparing your order for shipment.' },
  { name: 'Shipped', icon: Truck, description: 'Your order has been shipped and is on its way.' },
  { name: 'Delivered', icon: Home, description: 'Your order has been delivered. Enjoy!' },
];

const StatusItem = ({ status, index, isActive, isCurrent, isComplete }) => {
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 100, delay: index * 0.2 + 0.3 },
    },
  };

  const iconVariants = {
    hidden: { scale: 0 },
    visible: {
      scale: 1,
      backgroundColor: isActive ? '#3b82f6' : '#e5e7eb',
      color: isActive ? '#ffffff' : '#6b7280',
      transition: { type: 'spring', stiffness: 200, damping: 15, delay: index * 0.2 },
    },
  };

  const checkmarkPathVariants = {
    hidden: { pathLength: 0 },
    visible: { pathLength: 1, transition: { duration: 0.4, ease: 'easeOut', delay: 0.5 } },
  };

  return (
    <motion.div className="relative flex items-start" variants={itemVariants}>
      <motion.div
        className="absolute left-0 -translate-x-1/2 flex items-center justify-center h-16 w-16 rounded-full"
        variants={iconVariants}
      >
        <AnimatePresence>
          {isCurrent && (
            <motion.div
              className="absolute inset-0 rounded-full bg-blue-500"
              animate={{ scale: [1, 1.4, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
            />
          )}
        </AnimatePresence>
        <div className="relative">
          {isComplete && status.name !== 'Processing' ? (
            <motion.svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <motion.path variants={checkmarkPathVariants} d="M20 6L9 17l-5-5" />
            </motion.svg>
          ) : isCurrent && status.name === 'Processing' ? (
            <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 2, ease: 'linear' }}>
              <status.icon size={24} />
            </motion.div>
          ) : (
            <status.icon size={24} />
          )}
        </div>
      </motion.div>

      <div className="ml-20 pt-3">
        <h3 className={`text-lg font-bold ${isActive ? 'text-gray-900 dark:text-white' : 'text-gray-400 dark:text-gray-500'}`}>
          {status.name}
        </h3>
        <AnimatePresence>
          {isActive && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <p className="mt-1 text-gray-600 dark:text-gray-300">{status.description}</p>
              <p className="mt-1 text-xs text-blue-500 font-semibold">{status.date}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

const OrderStatus = () => {
  const [currentStatus, setCurrentStatus] = useState(0);
  const [statusDates, setStatusDates] = useState(Array(statuses.length).fill(null));

  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  // Simulate status updates for demonstration
  useEffect(() => {
    if (inView && currentStatus < statuses.length - 1) {
      const interval = setInterval(() => {
        setCurrentStatus((prevStatus) => {
          const nextStatus = prevStatus < statuses.length - 1 ? prevStatus + 1 : prevStatus;
          if (nextStatus > prevStatus) {
            setStatusDates(dates => {
              const newDates = [...dates];
              newDates[nextStatus] = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
              return newDates;
            });
          }
          return nextStatus;
        });
      }, 2500); // Move to next status every 2.5 seconds

      return () => clearInterval(interval);
    }
  }, [inView, currentStatus]);

  useEffect(() => {
    if (inView) {
      setStatusDates(dates => {
        const newDates = [...dates];
        if (newDates[0] === null) {
          newDates[0] = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
        }
        return newDates;
      });
    }
  }, [inView]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
      },
    },
  };

  return (
    <section ref={ref} className="py-20 md:py-32 bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <motion.div
        className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"
        variants={containerVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
      >
        <motion.div variants={itemVariants} className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white">
            Track Your Order
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-gray-600 dark:text-gray-300">
            Stay updated on your order's journey from our warehouse to your doorstep.
          </p>
        </motion.div>

        <motion.div variants={itemVariants} className="relative pl-8">
          {/* Vertical line */}
          <div className="absolute left-8 top-0 h-full w-0.5 bg-gray-200 dark:bg-gray-700" />
          
          {/* Animated progress line */}
          <motion.div
            className="absolute left-8 top-0 h-full w-0.5 bg-blue-500"
            initial={{ height: 0 }}
            animate={{ height: `${(currentStatus / (statuses.length - 1)) * 100}%` }}
            transition={{ duration: 1, ease: 'easeInOut' }}
          />

          <div className="space-y-12">
            {statuses.map((status, index) => {
              const isActive = index <= currentStatus;
              const isCurrent = index === currentStatus;
              const isComplete = index < currentStatus;
              return (
                <StatusItem
                  key={status.name}
                  status={{ ...status, date: statusDates[index] }}
                  index={index}
                  isActive={isActive}
                  isCurrent={isCurrent}
                  isComplete={isComplete}
                />
              );
            })}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default OrderStatus;