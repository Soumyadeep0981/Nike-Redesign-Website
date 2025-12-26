import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, Users, Heart, BrainCircuit, Search, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import Navbar from '../Navbar';

import Footer from '../Footer';

const Careers = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [jobSearchTerm, setJobSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const jobsPerPage = 10;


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

  const benefits = [
    { title: 'Health & Wellness', icon: <Heart className="text-blue-500" />, description: 'Comprehensive medical, dental, and vision coverage.' },
    { title: 'Diverse Community', icon: <Users className="text-green-500" />, description: 'A culture of belonging and empowerment for all.' },
    { title: 'Continuous Learning', icon: <BrainCircuit className="text-purple-500" />, description: 'Opportunities for growth and professional development.' },
  ];

  const jobOpenings = [
    // Page 1
    { title: 'Senior Frontend Developer', department: 'Digital Engineering', location: 'Beaverton, OR' },
    { title: 'Product Line Manager', department: 'Global Footwear', location: 'Amsterdam, NL' },
    { title: 'Retail Store Athlete', department: 'Direct to Consumer', location: 'New York, NY' },
    { title: 'Data Scientist', department: 'Analytics', location: 'Shanghai, CN' },
    { title: 'UX/UI Designer', department: 'Digital Product Design', location: 'London, UK' },
    { title: 'Logistics Coordinator', department: 'Supply Chain', location: 'Memphis, TN' },
    { title: 'Marketing Manager', department: 'Brand Marketing', location: 'Los Angeles, CA' },
    { title: 'Materials Designer', department: 'Innovation', location: 'Beaverton, OR' },
    { title: 'Financial Analyst', department: 'Finance', location: 'Singapore' },
    { title: 'HR Business Partner', department: 'Human Resources', location: 'Berlin, DE' },
    // Page 2
    { title: 'Software Engineer, Backend', department: 'Digital Engineering', location: 'Beaverton, OR' },
    { title: 'Footwear Developer', department: 'Global Footwear', location: 'Ho Chi Minh, VN' },
    { title: 'Store Manager', department: 'Direct to Consumer', location: 'Paris, FR' },
    { title: 'Machine Learning Engineer', department: 'Analytics', location: 'Boston, MA' },
    { title: 'Senior Product Designer', department: 'Digital Product Design', location: 'San Francisco, CA' },
    { title: 'Demand Planner', department: 'Supply Chain', location: 'Laakdal, BE' },
    { title: 'Digital Marketing Specialist', department: 'Brand Marketing', location: 'Tokyo, JP' },
    { title: 'Innovation Researcher', department: 'Innovation', location: 'Portland, OR' },
    { title: 'Accountant', department: 'Finance', location: 'Beaverton, OR' },
    { title: 'Talent Acquisition Specialist', department: 'Human Resources', location: 'New York, NY' },
    // Page 3
    { title: 'Mobile App Developer (iOS)', department: 'Digital Engineering', location: 'Amsterdam, NL' },
    { title: 'Apparel Product Manager', department: 'Global Apparel', location: 'Shanghai, CN' },
    { title: 'Visual Merchandiser', department: 'Direct to Consumer', location: 'Chicago, IL' },
    { title: 'Data Analyst', department: 'Analytics', location: 'Beaverton, OR' },
    { title: 'Design Systems Lead', department: 'Digital Product Design', location: 'London, UK' },
    { title: 'Transportation Analyst', department: 'Supply Chain', location: 'Memphis, TN' },
    { title: 'Social Media Manager', department: 'Brand Marketing', location: 'New York, NY' },
    { title: 'Color Designer', department: 'Innovation', location: 'Beaverton, OR' },
    { title: 'Senior Financial Analyst', department: 'Finance', location: 'Amsterdam, NL' },
    { title: 'HR Generalist', department: 'Human Resources', location: 'Los Angeles, CA' },
    // Page 4
    { title: 'DevOps Engineer', department: 'Digital Engineering', location: 'Berlin, DE' },
    { title: 'Technical Developer, Apparel', department: 'Global Apparel', location: 'Hong Kong' },
    { title: 'E-commerce Specialist', department: 'Direct to Consumer', location: 'Beaverton, OR' },
    { title: 'Business Intelligence Engineer', department: 'Analytics', location: 'Boston, MA' },
    { title: 'User Researcher', department: 'Digital Product Design', location: 'San Francisco, CA' },
    { title: 'Inventory Manager', department: 'Supply Chain', location: 'Laakdal, BE' },
    { title: 'Brand Director', department: 'Brand Marketing', location: 'Beaverton, OR' },
    { title: 'Footwear Innovator', department: 'Innovation', location: 'Portland, OR' },
    { title: 'Treasury Analyst', department: 'Finance', location: 'Beaverton, OR' },
    { title: 'Compensation Analyst', department: 'Human Resources', location: 'Beaverton, OR' },
    // Page 5
    { title: 'Quality Assurance Engineer', department: 'Digital Engineering', location: 'Beaverton, OR' },
    { title: 'Sourcing Manager', department: 'Global Sourcing', location: 'Singapore' },
    { title: 'Customer Service Lead', department: 'Direct to Consumer', location: 'New York, NY' },
    { title: 'Analytics Manager', department: 'Analytics', location: 'Shanghai, CN' },
    { title: 'Content Strategist', department: 'Digital Product Design', location: 'London, UK' },
    { title: 'Warehouse Supervisor', department: 'Supply Chain', location: 'Memphis, TN' },
    { title: 'Public Relations Manager', department: 'Communications', location: 'New York, NY' },
    { title: 'Sustainable Materials Expert', department: 'Innovation', location: 'Beaverton, OR' },
    { title: 'Internal Auditor', department: 'Finance', location: 'Amsterdam, NL' },
    { title: 'Diversity & Inclusion Lead', department: 'Human Resources', location: 'Beaverton, OR' },
  ];

  const filteredJobs = useMemo(() => {
    return jobOpenings.filter(job =>
      job.title.toLowerCase().includes(jobSearchTerm.toLowerCase()) ||
      job.department.toLowerCase().includes(jobSearchTerm.toLowerCase()) ||
      job.location.toLowerCase().includes(jobSearchTerm.toLowerCase())
    );
  }, [jobSearchTerm]);

  // Pagination Logic
  const totalPages = Math.ceil(filteredJobs.length / jobsPerPage);
  const indexOfLastJob = currentPage * jobsPerPage;
  const indexOfFirstJob = indexOfLastJob - jobsPerPage;
  const currentJobs = filteredJobs.slice(indexOfFirstJob, indexOfLastJob);

  const handleSearchChange = (e) => { 
    setJobSearchTerm(e.target.value);
    setCurrentPage(1); // Reset to first page on new search
  };

  // const handlePaginate = (pageNumber) => setCurrentPage(pageNumber); // This function is not currently used
  const nextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };
  const prevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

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
            Find Your Place at Nike
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-gray-600 dark:text-gray-300">
            Join our team and help us bring inspiration and innovation to every athlete* in the world.
          </p>
        </motion.div>

        {/* Benefits Section */}
        <motion.section
          className="mb-20"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefits.map((benefit) => (
              <motion.div
                key={benefit.title}
                variants={itemVariants}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 text-center"
              >
                <div className="flex justify-center mb-4">{React.cloneElement(benefit.icon, { size: 32 })}</div>
                <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Open Positions Section */}
        <motion.section
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.h2 variants={itemVariants} className="text-3xl font-bold mb-8 border-l-4 border-blue-500 pl-4">
            <Briefcase className="inline-block mr-3" size={28} /> Open Positions
          </motion.h2>

          <motion.div variants={itemVariants} className="mb-8">
            <div className="relative">
              <input
                type="text"
                placeholder="Search for a job title or keyword"
                value={jobSearchTerm}
                onChange={handleSearchChange}
                className="w-full pl-12 pr-4 py-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-full shadow-sm focus:ring-blue-500 focus:border-blue-500"
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            </div>
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage + jobSearchTerm}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-4"
            >
              {currentJobs.length > 0 ? (
                currentJobs.map((job, index) => (
                  <motion.div
                    key={`${job.title}-${index}`}
                    variants={itemVariants}
                    initial="hidden"
                    animate="visible"
                    exit="hidden"
                    custom={index}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ scale: 1.02, x: 5 }}
                    className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 flex flex-col md:flex-row justify-between items-center gap-4"
                  >
                    <div>
                      <h3 className="text-xl font-bold text-blue-500">{job.title}</h3>
                      <p className="text-gray-600 dark:text-gray-400 mt-1">
                        {job.department} &mdash; <span className="font-semibold">{job.location}</span>
                      </p>
                    </div>
                    <a
                      href="#"
                      className="flex-shrink-0 inline-flex items-center justify-center px-6 py-2 border border-transparent text-base font-medium rounded-full text-white bg-gray-900 dark:bg-blue-600 hover:bg-blue-700 transition-colors duration-300"
                    >
                      Apply Now <ArrowRight className="ml-2 h-4 w-4" />
                    </a>
                  </motion.div>
                ))
              ) : (
                <motion.div variants={itemVariants} className="text-center py-10 text-gray-500">
                  <h3 className="text-xl font-bold">No Matching Jobs Found</h3>
                  <p>Try adjusting your search terms.</p>
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <motion.div variants={itemVariants} className="mt-16 flex justify-center items-center gap-4">
              <button onClick={prevPage} disabled={currentPage === 1} className="p-2 rounded-full bg-white dark:bg-gray-800 shadow-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
                <ChevronLeft size={24} />
              </button>
              <span className="font-semibold text-gray-700 dark:text-gray-300">
                Page {currentPage} of {totalPages}
              </span>
              <button onClick={nextPage} disabled={currentPage === totalPages} className="p-2 rounded-full bg-white dark:bg-gray-800 shadow-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
                <ChevronRight size={24} />
              </button>
            </motion.div>
          )}
        </motion.section>
      </main>

    </div>
  );
};

export default Careers;