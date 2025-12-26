import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TrendingUp, FileText, Newspaper, HelpCircle, Mail, Download, ArrowUp, ArrowDown } from 'lucide-react';
import Navbar from '../Navbar';



const Investor = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const [stockPrice, setStockPrice] = useState(105.75);
  const [stockChange, setStockChange] = useState({ value: 1.25, percent: 1.20 });
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    const generateInitialData = () => Array.from({ length: 30 }, () => 100 + Math.random() * 20 - 10);
    // Initialize chartData directly, avoiding setState in this effect
    // This effect now only runs once to set initial data
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setChartData(generateInitialData());
  }, []);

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

  useEffect(() => {
    const interval = setInterval(() => {
      setStockPrice(prevPrice => {
        const change = (Math.random() - 0.5) * 2; // -1 to 1
        const newPrice = Math.max(80, prevPrice + change); // Ensure price doesn't go too low
        const changeValue = newPrice - prevPrice;
        const changePercent = (changeValue / prevPrice) * 100;
        setStockChange({ value: changeValue, percent: changePercent });

        setChartData(prevData => {
          const newData = [...prevData.slice(1), newPrice];
          return newData;
        });

        return newPrice;
      });
    }, 2000); // Update every 2 seconds

    return () => clearInterval(interval);
  }, []);

  const keyMetrics = [
    { label: 'Market Cap', value: '$165.3B', icon: <TrendingUp size={32} className="text-blue-500" /> },
    { label: 'P/E Ratio', value: '30.15', icon: <TrendingUp size={32} className="text-purple-500" /> },
    { label: 'Dividend Yield', value: '1.31%', icon: <TrendingUp size={32} className="text-yellow-500" /> },
  ];

  const reports = [
    { name: 'Q4 2025 Earnings Report', date: 'December 15, 2025' },
    { name: 'Q3 2025 Earnings Report', date: 'September 15, 2025' },
    { name: 'Q2 2025 Earnings Report', date: 'June 15, 2025' },
    { name: 'Q1 2025 Earnings Report', date: 'March 15, 2025' },
  ];

  const news = [
    { title: 'Nike Reports Strong Fourth Quarter and Full Year 2025 Results', date: 'December 15, 2025' },
    { title: 'Nike Announces New Sustainable Innovation Initiative', date: 'November 20, 2025' },
    { title: 'Board of Directors Declares Quarterly Dividend', date: 'October 30, 2025' },
  ];

  const faqs = [
    { q: 'When is the next earnings release?', a: 'Our next earnings release is scheduled for March 15, 2026. Details will be posted on our events page.' },
    { q: 'How can I get a copy of the Annual Report?', a: 'You can download digital copies of our annual reports and other SEC filings from the "Quarterly Reports" section on this page.' },
    { q: 'Who is Nike\'s transfer agent?', a: 'Our transfer agent is Computershare. They can be contacted for questions about stock ownership, account changes, and dividends.' },
  ];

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
            Investor Relations
          </h1>
          <p className="mt-4 max-w-3xl mx-auto text-lg md:text-xl text-gray-600 dark:text-gray-300">
            Powering the future of sport through innovation and sustainable growth.
          </p>
        </motion.div>

        {/* Key Metrics Section */}
        <motion.section
          className="mb-20"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {/* Dynamic Stock Price Metric */}
            <motion.div
              variants={itemVariants}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 text-center"
            >
              <div className="flex justify-center mb-4">
                {stockChange.value >= 0 ? <TrendingUp size={32} className="text-green-500" /> : <TrendingUp size={32} className="text-red-500 rotate-90" />}
              </div>
              <h3 className="text-lg font-semibold text-gray-500 dark:text-gray-400">Stock Price</h3>
              <p className="text-3xl font-bold mt-1">${stockPrice.toFixed(2)}</p>
              <AnimatePresence mode="wait">
                <motion.p
                  key={stockPrice}
                  className={`text-sm font-semibold mt-1 flex items-center justify-center gap-1 ${stockChange.value >= 0 ? 'text-green-500' : 'text-red-500'}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  {stockChange.value >= 0 ? <ArrowUp size={14} /> : <ArrowDown size={14} />}
                  {stockChange.value >= 0 ? '+' : ''}{stockChange.value.toFixed(2)} ({stockChange.percent.toFixed(2)}%)
                </motion.p>
              </AnimatePresence>
            </motion.div>

            {/* Other Static Metrics */}
            {keyMetrics.map((metric) => (
              <motion.div
                key={metric.label}
                variants={itemVariants}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 text-center"
              >
                <div className="flex justify-center mb-4">{metric.icon}</div>
                <h3 className="text-lg font-semibold text-gray-500 dark:text-gray-400">{metric.label}</h3>
                <p className="text-3xl font-bold mt-1">{metric.value}</p>
                {metric.change && <p className="text-sm text-green-500 mt-1">{metric.change}</p>}
              </motion.div>
            ))}
          </div>

          {/* Live Chart */}
          <motion.div variants={itemVariants} className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
            <h3 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">Live Stock Chart</h3>
            <div className="flex items-end justify-center h-48 gap-px border-b border-gray-200 dark:border-gray-700">
              {chartData.map((price, index) => (
                <motion.div key={index} className={`w-full ${price > chartData[index - 1] || index === 0 ? 'bg-green-500' : 'bg-red-500'}`} style={{ height: `${((price - 80) / 50) * 100}%` }} initial={{ height: 0 }} animate={{ height: `${((price - 80) / 50) * 100}%` }} transition={{ type: 'spring', stiffness: 200, damping: 20 }}></motion.div>
              ))}
            </div>
          </motion.div>
        </motion.section>

        {/* Reports & News Section */}
        <motion.section
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {/* Quarterly Reports */}
          <motion.div variants={itemVariants}>
            <h2 className="text-3xl font-bold mb-8 border-l-4 border-blue-500 pl-4">
              <FileText className="inline-block mr-3" size={28} /> Quarterly Reports
            </h2>
            <div className="space-y-4">
              {reports.map((report) => (
                <a href="#" key={report.name} className="block bg-white dark:bg-gray-800 rounded-lg shadow p-4 justify-between items-center hover:shadow-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-all">
                  <div>
                    <p className="font-semibold">{report.name}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{report.date}</p>
                  </div>
                  <Download className="text-gray-400" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Recent News */}
          <motion.div variants={itemVariants}>
            <h2 className="text-3xl font-bold mb-8 border-l-4 border-green-500 pl-4">
              <Newspaper className="inline-block mr-3" size={28} /> Recent News
            </h2>
            <div className="space-y-4">
              {news.map((item) => (
                <a href="#" key={item.title} className="block bg-white dark:bg-gray-800 rounded-lg shadow p-4 hover:shadow-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-all">
                  <p className="font-semibold">{item.title}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{item.date}</p>
                </a>
              ))}
            </div>
          </motion.div>
        </motion.section>

        {/* FAQs Section */}
        <motion.section
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.h2 variants={itemVariants} className="text-3xl font-bold mb-8 border-l-4 border-purple-500 pl-4">
            <HelpCircle className="inline-block mr-3" size={28} /> Investor FAQs
          </motion.h2>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div key={index} variants={itemVariants} className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
                <h3 className="text-xl font-semibold mb-2">{faq.q}</h3>
                <p className="text-gray-600 dark:text-gray-400">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Contact Section */}
        <motion.section
          className="mt-20 text-center"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
            <motion.div variants={itemVariants} className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 max-w-3xl mx-auto">
                <Mail className="mx-auto text-blue-500 h-12 w-12 mb-4" />
                <h2 className="text-2xl font-bold mb-2">Contact Investor Relations</h2>
                <p className="text-gray-600 dark:text-gray-300 mb-4">For inquiries from investors and financial analysts, please contact us.</p>
                <a href="mailto:investor.relations@nike.example.com" className="font-bold text-blue-500 hover:underline">
                    investor.relations@nike.example.com
                </a>
            </motion.div>
        </motion.section>

      </main>
   
   
    </div>
  );
};

export default Investor;