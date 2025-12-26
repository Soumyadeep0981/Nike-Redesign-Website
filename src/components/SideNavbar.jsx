
import { useState } from 'react';
 
import { HomeIcon, TagIcon, ChevronDownIcon, XMarkIcon } from '@heroicons/react/24/outline'; // Added XMarkIcon

// A reusable component for each filter section to keep the code clean
 
const FilterSection = ({ title, children, defaultOpen = true }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="py-4 border-b border-gray-200">
      <h3 
        className="font-semibold text-gray-800 flex justify-between items-center cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span>{title}</span>
        <ChevronDownIcon 
          className={`h-5 w-5 text-gray-500 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} 
        />
      </h3>
      {isOpen && (
        <div className="mt-3 space-y-2 pl-2 animate-fade-in-fast">
          {children}
        </div>
      )}
    </div>
  );
};

// A reusable checkbox component for filter options
 
const CheckboxFilter = ({ label, checked, onChange }) => (
  <label className={`flex items-center space-x-3 cursor-pointer text-base transition-colors ${
    checked ? 'text-blue-600 font-semibold' : 'text-gray-600 hover:text-black'
  }`}>
    <input 
      type="checkbox" 
      className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
      checked={checked}
      onChange={onChange}
    />
    <span className="flex-1">{label}</span>
  </label>
);

 
const SideNavbar = ({ filters, onFilterChange, onClose, genderOptions = ['Men', 'Women', 'Unisex'] }) => { // Added onClose prop
  return (
    <aside className="w-full bg-white p-6 h-full overflow-y-auto lg:w-64 lg:border-r lg:border-gray-200">
      <nav className="h-full">
        <div className="flex justify-between items-center mb-6">
          {/* Back to Home Link */}
          <a href="/" className="flex items-center space-x-3 text-lg font-semibold text-gray-700 hover:text-blue-600 transition-colors">
            <HomeIcon className="h-6 w-6" />
            <span>Home</span>
          </a>
          {/* Close button for mobile */}
          <button onClick={onClose} className="lg:hidden text-gray-500 hover:text-gray-800">
            <XMarkIcon className="h-6 w-6" />
          </button>
        </div>

        {/* Filters */}
        <div className="space-y-4">
          <FilterSection title="Discount & Offers">
            {[50, 40, 30, 20, 10].map(d => (
              <CheckboxFilter 
                key={d}
                label={`${d}% Off & More`}
                checked={filters.discount === d}
                onChange={() => onFilterChange('discount', d)}
              />
            ))}
          </FilterSection>

          <FilterSection title="Gender">
            {genderOptions.map(g => (
              <CheckboxFilter 
                key={g}
                label={g}
                checked={filters.gender.includes(g)}
                onChange={() => onFilterChange('gender', g)}
              />
            ))}
          </FilterSection>

          <FilterSection title="Category">
            {['Lifestyle', 'Basketball', 'Running', 'Training'].map(c => (
              <CheckboxFilter 
                key={c}
                label={c}
                checked={filters.category.includes(c)}
                onChange={() => onFilterChange('category', c)}
              />
            ))}
          </FilterSection>

          <FilterSection title="Colour">
            {['Red', 'Blue', 'Black', 'Green', 'White', 'Grey', 'Purple'].map(c => (
              <CheckboxFilter 
                key={c}
                label={c}
                checked={filters.colour.includes(c)}
                onChange={() => onFilterChange('colour', c)}
              />
            ))}
          </FilterSection>
        </div>
      </nav>
    </aside>
  );
};

export default SideNavbar;