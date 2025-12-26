import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react'; // AnimatePresence was missing
import img1 from '../../assets/news/img1.avif';
import img2 from '../../assets/news/img2.avif';
import img3 from '../../assets/news/img3.webp';
import img4 from '../../assets/news/img4.avif';
import img5 from '../../assets/news/img5.avif';
import img6 from '../../assets/news/img6.avif';
import img7 from '../../assets/news/img7.avif';
import img8 from '../../assets/news/img8.webp';
import img9 from '../../assets/news/img9.avif';
import img10 from '../../assets/news/img10.avif';
import img11 from '../../assets/news/img11.webp';
import img12 from '../../assets/news/img12.webp';

import Navbar from '../Navbar';


const News = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const articlesPerPage = 6;

  // Static news data, no API call needed
  const articles = [
    {
      title: "Nike Unveils Self-Lacing Shoes for the Modern Athlete",
      url: "#",
      urlToImage: img1,
      source: { name: "Tech Chronicle" },
      publishedAt: "2025-10-26T10:00:00Z"
    },
    {
      title: "The Future of Sustainable Sportswear: Nike's Green Initiative",
      url: "#",
      urlToImage: img2,
      source: { name: "Eco-Friendly Times" },
      publishedAt: "2025-10-25T14:30:00Z"
    },
    {
      title: "Behind the Design: The Making of the Latest Air Jordan",
      url: "#",
      urlToImage: img3,
      source: { name: "Sneaker Freaker" },
      publishedAt: "2025-10-24T09:00:00Z"
    },
    {
      title: "Nike Collaborates with Local Artists for a New City Collection",
      url: "#",
      urlToImage: img4,
      source: { name: "Urban Wear Daily" },
      publishedAt: "2025-10-23T18:00:00Z"
    },
    {
      title: "How Nike's Tech is Changing the Game for Runners",
      url: "#",
      urlToImage: img5,
      source: { name: "Runner's World" },
      publishedAt: "2025-10-22T11:45:00Z"
    },
    {
      title: "Nike's Community Impact: A Look at Their Latest Social Programs",
      url: "#",
      urlToImage: img6,
      source: { name: "Global Good" },
      publishedAt: "2025-10-21T15:20:00Z"
    },
    {
      title: "Air Max Day: A Celebration of a Sneaker Revolution",
      url: "#",
      urlToImage: img7,
      source: { name: "Hypebeast" },
      publishedAt: "2025-10-20T10:00:00Z"
    },
    {
      title: "Nike's New App Feature Tracks Your Carbon Footprint",
      url: "#",
      urlToImage: img8,
      source: { name: "Wired" },
      publishedAt: "2025-10-19T13:15:00Z"
    },
    {
      title: "From Court to Street: The Enduring Legacy of the Nike Blazer",
      url: "#",
      urlToImage: img9,
      source: { name: "GQ Style" },
      publishedAt: "2025-10-18T16:40:00Z"
    },
    {
      title: "Nike Opens New Flagship Store with Immersive Experiences",
      url: "#",
      urlToImage: img10,
      source: { name: "Retail Focus" },
      publishedAt: "2025-10-17T09:30:00Z"
    },
    {
      title: "The Rise of Gorpcore: How Nike ACG Became a Fashion Staple",
      url: "#",
      urlToImage: img11,
      source: { name: "Vogue" },
      publishedAt: "2025-10-16T12:00:00Z"
    },
    {
      title: "Nike Forward: A Radical New Approach to Fleece",
      url: "#",
      urlToImage: img12,
      source: { name: "Material Times" },
      publishedAt: "2025-10-15T11:00:00Z"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  // Pagination Logic
  const indexOfLastArticle = currentPage * articlesPerPage;
  const indexOfFirstArticle = indexOfLastArticle - articlesPerPage;
  const currentArticles = articles.slice(indexOfFirstArticle, indexOfLastArticle);
  const totalPages = Math.ceil(articles.length / articlesPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);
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
        <motion.h1
          className="text-4xl md:text-5xl font-extrabold tracking-tight text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Latest Nike News
        </motion.h1>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            {currentArticles.length > 0 ? (
              <motion.div
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                {currentArticles.map((article, index) => (
                  <motion.a
                    key={index}
                    href={article.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    variants={itemVariants}
                    className="group bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden block hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
                  >
                    <div className="relative">
                      <img src={article.urlToImage} alt={article.title} className="w-full h-48 object-cover" />
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300"></div>
                      <div className="absolute top-3 right-3 bg-blue-500/80 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <ExternalLink size={20} />
                      </div>
                    </div>
                    <div className="p-6">
                      <p className="text-sm text-blue-500 font-semibold">{article.source.name}</p>
                      <h3 className="text-lg font-bold mt-2 mb-3 leading-tight group-hover:text-blue-400 transition-colors duration-300">
                        {article.title}
                      </h3>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {new Date(article.publishedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                      </p>
                    </div>
                  </motion.a>
                ))}
              </motion.div>
            ) : (
              <div className="text-center text-gray-500">
                <h3 className="text-2xl font-bold">No News Available</h3>
                <p className="mt-2">Please check back later for the latest updates.</p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="mt-16 flex justify-center items-center gap-4">
            <button onClick={prevPage} disabled={currentPage === 1} className="p-2 rounded-full bg-white dark:bg-gray-800 shadow-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
              <ChevronLeft size={24} />
            </button>

            <div className="flex items-center gap-2">
              {[...Array(totalPages).keys()].map(number => (
                <button
                  key={number + 1}
                  onClick={() => paginate(number + 1)}
                  className={`w-10 h-10 rounded-full text-sm font-bold transition-colors ${currentPage === number + 1 ? 'bg-blue-500 text-white shadow-lg' : 'bg-white dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700'}`}
                >
                  {number + 1}
                </button>
              ))}
            </div>

            <button onClick={nextPage} disabled={currentPage === totalPages} className="p-2 rounded-full bg-white dark:bg-gray-800 shadow-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
              <ChevronRight size={24} />
            </button>
                  </div>
        )}
      </main>

    </div>
  );
};

export default News;
