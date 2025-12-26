import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { UserCog, User, Camera } from 'lucide-react';
import Navbar from './Navbar';

// Animation variants for the form container
const containerVariants = {
  hidden: { opacity: 0, y: 100 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      when: "beforeChildren",
      staggerChildren: 0.1,
    },
  },
  exit: { opacity: 0, y: -50 },
};

// Animation variants for individual form elements
const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const EditProfile = (props) => {
  const [formData, setFormData] = useState({
    firstName: 'Your First Name', // Pre-filled for demonstration
    lastName: 'Your Last Name', // Pre-filled for demonstration
    email: 'YourEmail@example.com', // Pre-filled for demonstration
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});

  const handleChange = e => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value,
    }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.firstName) newErrors.firstName = 'First name is required';
    if (!formData.lastName) newErrors.lastName = 'Last name is required';
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email address is invalid';
    }
    if (!formData.currentPassword) newErrors.currentPassword = 'Current password is required to save changes';
    if (formData.newPassword && formData.newPassword.length < 8) {
      newErrors.newPassword = 'New password must be at least 8 characters';
    }
    if (formData.newPassword !== formData.confirmPassword) {
      newErrors.confirmPassword = 'New passwords do not match';
    }
    return newErrors;
  };

  const handleSubmit = e => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      console.log('Profile updated successfully:', formData);
      // Here you would typically handle the API call to update the profile
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      // Added a subtle background pattern for more texture
      className="min-h-screen bg-gray-100 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]"
    >
      <div className="fixed top-0 left-0 w-full z-20 bg-gray-800/80 backdrop-blur-md shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Navbar {...props} />
        </div>
      </div>

      <div className="flex justify-center items-center min-h-screen pt-24 pb-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="w-full max-w-lg p-8 space-y-6 bg-white/80 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20"
        >
          <motion.div variants={itemVariants} className="flex flex-col items-center space-y-4 text-gray-900">
            <div className="relative">
              <div className="w-28 h-28 rounded-full bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center shadow-lg">
                <User size={60} className="text-white" />
              </div>
              <motion.button 
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="absolute -bottom-1 -right-1 bg-white p-2 rounded-full shadow-md border border-gray-200"
              >
                <Camera size={18} />
              </motion.button>
            </div>
            <div className="text-center">
              <h2 className="text-3xl font-extrabold">Edit Profile</h2>
              <p className="text-gray-600">Update your information below</p>
            </div>
          </motion.div>
          
          <motion.form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <motion.div variants={itemVariants}>
                <label htmlFor="first-name" className="text-sm font-medium text-gray-700">First Name</label>
                <motion.input whileFocus={{ scale: 1.02 }} id="first-name" name="firstName" type="text" value={formData.firstName} onChange={handleChange} className="mt-1 block w-full px-3 py-2 bg-white/50 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition" />
                <AnimatePresence>
                  {errors.firstName && <motion.p initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="text-red-500 text-xs mt-1">{errors.firstName}</motion.p>}
                </AnimatePresence>
              </motion.div>
              <motion.div variants={itemVariants}>
                <label htmlFor="last-name" className="text-sm font-medium text-gray-700">Last Name</label>
                <motion.input whileFocus={{ scale: 1.02 }} id="last-name" name="lastName" type="text" value={formData.lastName} onChange={handleChange} className="mt-1 block w-full px-3 py-2 bg-white/50 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition" />
                <AnimatePresence>
                  {errors.lastName && <motion.p initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="text-red-500 text-xs mt-1">{errors.lastName}</motion.p>}
                </AnimatePresence>
              </motion.div>
            </div>
            <motion.div variants={itemVariants}>
              <label htmlFor="email-address" className="text-sm font-medium text-gray-700">Email address</label>
              <motion.input whileFocus={{ scale: 1.02 }} id="email-address" name="email" type="email" autoComplete="email" value={formData.email} onChange={handleChange} className="mt-1 block w-full px-3 py-2 bg-white/50 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition" />
              <AnimatePresence>
                {errors.email && <motion.p initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="text-red-500 text-xs mt-1">{errors.email}</motion.p>}
              </AnimatePresence>
            </motion.div>
            <hr className="my-4"/>
            <motion.div variants={itemVariants}>
              <label htmlFor="current-password" className="text-sm font-medium text-gray-700">Current Password</label>
              <motion.input whileFocus={{ scale: 1.02 }} id="current-password" name="currentPassword" type="password" value={formData.currentPassword} onChange={handleChange} className="mt-1 block w-full px-3 py-2 bg-white/50 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition" placeholder="Required to save changes" />
              <AnimatePresence>
                {errors.currentPassword && <motion.p initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="text-red-500 text-xs mt-1">{errors.currentPassword}</motion.p>}
              </AnimatePresence>
            </motion.div>
            <motion.div variants={itemVariants}>
              <label htmlFor="new-password" className="text-sm font-medium text-gray-700">New Password</label>
              <motion.input whileFocus={{ scale: 1.02 }} id="new-password" name="newPassword" type="password" value={formData.newPassword} onChange={handleChange} className="mt-1 block w-full px-3 py-2 bg-white/50 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition" placeholder="Leave blank to keep current password"/>
              <AnimatePresence>
                {errors.newPassword && <motion.p initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="text-red-500 text-xs mt-1">{errors.newPassword}</motion.p>}
              </AnimatePresence>
            </motion.div>
             <motion.div variants={itemVariants}>
              <label htmlFor="confirm-password" className="text-sm font-medium text-gray-700">Confirm New Password</label>
              <motion.input whileFocus={{ scale: 1.02 }} id="confirm-password" name="confirmPassword" type="password" value={formData.confirmPassword} onChange={handleChange} className="mt-1 block w-full px-3 py-2 bg-white/50 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition" />
              <AnimatePresence>
                {errors.confirmPassword && <motion.p initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="text-red-500 text-xs mt-1">{errors.confirmPassword}</motion.p>}
              </AnimatePresence>
            </motion.div>
            <motion.div variants={itemVariants}>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit" 
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-full shadow-lg text-sm font-medium text-white bg-gray-900 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-800 transition-all duration-300"
              >
                Save Changes
              </motion.button>
            </motion.div>
          </motion.form>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default EditProfile;