import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import SideNavbar from './SideNavbar';
import { FunnelIcon } from '@heroicons/react/24/solid'; // Import FunnelIcon for the filter button
import ProductCard from './ProductCard'; // Assuming you have a ProductCard

// Mock data for demonstration
const shopProducts = [
  // ...add some product objects here from your other files
];

const ShopPage = () => {
  const [filters, setFilters] = useState({
    discount: null,
    gender: [],
    category: [],
    colour: [],
    priceRange: null, // Added priceRange for consistency with other filters
  });

  const handleFilterChange = (filterType, value) => {
    // This is a simplified example. You'll need to build out your filter logic.
    console.log('Filter changed:', filterType, value);
    // Example for a single-select filter like discount
    if (filterType === 'discount') {
      setFilters(prev => ({ ...prev, discount: prev.discount === value ? null : value }));
    }
  };

  const isFilterActive = filters.discount || filters.gender.length > 0 || filters.category.length > 0 || filters.colour.length > 0 || filters.priceRange;

  const [isFilterOpen, setIsFilterOpen] = useState(false); // State to control sidebar visibility

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Overlay for mobile when filter is open */}
      {isFilterOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={() => setIsFilterOpen(false)}
        ></div>
      )}
      {/* SideNavbar - responsive positioning */}
      <div className={`
        fixed top-0 left-0 h-full w-72 bg-white z-40 transform
        ${isFilterOpen ? 'translate-x-0' : '-translate-x-full'}
        transition-transform duration-300 ease-in-out
        lg:sticky lg:top-0 lg:h-auto lg:translate-x-0 lg:w-72 lg:flex-shrink-0 lg:bg-transparent
        scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100 text-base
      `}>
        <SideNavbar filters={filters} onFilterChange={handleFilterChange} onClose={() => setIsFilterOpen(false)} />
      </div>

      <main className="flex-1 p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Shop</h1>
          {/* Filter button for mobile, fixed at bottom right */}
          <button onClick={() => setIsFilterOpen(true)} className={`lg:hidden fixed bottom-6 right-6 z-40 flex items-center gap-2 text-white px-4 py-3 rounded-full shadow-lg transition-all duration-300 hover:scale-105 ${isFilterActive ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-800 hover:bg-gray-700'}`}>
            <FunnelIcon className="h-5 w-5" />
            Filters
          </button>
        </div>
        {/* Your product grid would go here */}
      </main>
    </div>
  );
};

export default ShopPage;