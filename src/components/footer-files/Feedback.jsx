import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Send, MessageSquare, User, Mail, CheckCircle } from 'lucide-react';

const Feedback = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    feedbackType: 'General',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 100 },
    },
  };

  const thankYouContainerVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        type: 'spring',
        damping: 15,
        stiffness: 100,
        when: 'beforeChildren',
        staggerChildren: 0.2,
      },
    },
    exit: { opacity: 0, scale: 0.9, transition: { duration: 0.2 } },
  };

  const thankYouItemVariants = itemVariants;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name) newErrors.name = 'Name is required';
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email address is invalid';
    }
    if (!formData.message) newErrors.message = 'Message is required';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
    }
  };

  return (
    <section ref={ref} className="py-20 md:py-32 bg-gray-100 dark:bg-gray-900 transition-colors duration-300">
      <motion.div
        className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"
        variants={containerVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
      >
        <motion.div variants={itemVariants} className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white">
            Share Your Feedback
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-gray-600 dark:text-gray-300">
            We value your opinion. Let us know how we can improve.
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div
              key="thank-you"
              variants={thankYouContainerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="bg-white dark:bg-gray-800 p-8 md:p-12 rounded-2xl shadow-xl text-center"
            >
              <motion.div variants={thankYouItemVariants}>
                <CheckCircle className="mx-auto h-16 w-16 text-green-500" />
              </motion.div>
              <motion.h3 variants={thankYouItemVariants} className="mt-4 text-2xl font-bold text-gray-900 dark:text-white">Thank you for Your valuable Feedback</motion.h3>
              <motion.p variants={thankYouItemVariants} className="mt-2 text-gray-600 dark:text-gray-300">We appreciate you taking the time to help us improve.</motion.p>
            </motion.div> 
          ) : (
            <motion.form
              key="form"
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, y: -20 }}
              variants={itemVariants}
              onSubmit={handleSubmit}
              className="bg-white dark:bg-gray-800 p-8 md:p-12 rounded-2xl shadow-xl space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input type="text" name="name" placeholder="Your Name" onChange={handleChange} value={formData.name} className="w-full pl-10 pr-4 py-3 bg-gray-100 dark:bg-gray-700 border-transparent rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition" />
                  {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                </div>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input type="email" name="email" placeholder="Your Email" onChange={handleChange} value={formData.email} className="w-full pl-10 pr-4 py-3 bg-gray-100 dark:bg-gray-700 border-transparent rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition" />
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                </div>
              </div>
              <div className="relative">
                <MessageSquare className="absolute left-3 top-5 h-5 w-5 text-gray-400" />
                <select name="feedbackType" onChange={handleChange} value={formData.feedbackType} className="w-full pl-10 pr-4 py-3 bg-gray-100 dark:bg-gray-700 border-transparent rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition appearance-none">
                  <option>General Feedback</option>
                  <option>Product Suggestion</option>
                  <option>Website Issue</option>
                  <option>Compliment</option>
                </select>
              </div>
              <div className="relative">
                <textarea name="message" placeholder="Your Message..." rows="5" onChange={handleChange} value={formData.message} className="w-full px-4 py-3 bg-gray-100 dark:bg-gray-700 border-transparent rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition resize-none"></textarea>
                {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
              </div>
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="text-right"
              >
                <button type="submit" className="inline-flex items-center justify-center bg-blue-600 text-white font-bold py-3 px-8 rounded-lg text-base tracking-wider hover:bg-blue-700 transition-all duration-300 shadow-lg hover:shadow-blue-500/30">
                  Submit Feedback <Send className="ml-2" size={18} />
                </button>
              </motion.div>
            </motion.form>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};

export default Feedback;