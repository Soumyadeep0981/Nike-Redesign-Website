import React from 'react';

const Sidebar = ({
  categories,
  selectedCategories,
  onCategoryChange,
  price,
  onPriceChange,
  maxPrice,
}) => {
  return (
    <aside className="w-full md:w-64 p-4 bg-white shadow-lg rounded-lg mb-8 md:mb-0 md:mr-8 self-start">
      <h2 className="text-2xl font-bold mb-6 border-b pb-2">Filters</h2>

      {/* Category Filter */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-3">Category</h3>
        {categories.map(category => (
          <div key={category} className="flex items-center mb-2">
            <input
              type="checkbox"
              id={`category-${category}`}
              value={category}
              checked={selectedCategories.includes(category)}
              onChange={onCategoryChange}
              className="h-4 w-4 text-black border-gray-300 rounded focus:ring-black"
            />
            <label htmlFor={`category-${category}`} className="ml-3 text-gray-700">
              {category}
            </label>
          </div>
        ))}
      </div>

      {/* Price Filter */}
      <div>
        <h3 className="text-lg font-semibold mb-3">Price Range</h3>
        <input
          type="range"
          min="0"
          max={maxPrice}
          value={price}
          onChange={onPriceChange}
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
        />
        <div className="flex justify-between text-gray-600 mt-2">
          <span>$0</span>
          <span>${price}</span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;