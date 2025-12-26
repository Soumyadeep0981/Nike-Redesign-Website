
import { useState } from "react";
import { ArrowLeftIcon, ChevronDownIcon } from "@heroicons/react/24/outline";
import { useNavigate } from "react-router-dom";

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
        <div className="mt-3 space-y-2 pl-2 animate-fade-in-fast">{children}</div>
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

const ShopMensSideNavbar = ({ filters = {}, onFilterChange, onClearFilters, showCategoryFilter = true, showDiscountFilter = true, availableColors = [], shoeCategories: dynamicCategories, types = [], typeFilterName = 'Type', typeFilterKey = '' }) => {
  const navigate = useNavigate();
  const defaultCategories = [
    "Casual Wear",
    "Training",
    "Sports",
    "Lifestyle",
    "Football",
    "Running"
  ];
  const categoriesToShow = dynamicCategories && dynamicCategories.length > 0 ? dynamicCategories : defaultCategories;
  const priceRanges = [
    { label: "Under $50", min: 0, max: 49.99 },
    { label: "$50 - $100", min: 50, max: 100 },
    { label: "$100 - $150", min: 100, max: 150 },
    { label: "$150 - $200", min: 150, max: 200 },
    { label: "Over $200", min: 200.01, max: Infinity },
  ];

  const isFilterActive = filters.priceRange || filters.discount || (filters.category && filters.category.length > 0) || (filters.watchType && filters.watchType.length > 0) || (filters.bandType && filters.bandType.length > 0) || (filters.colour && filters.colour.length > 0);

  return (
    <aside className="w-full bg-white p-6 h-full overflow-y-auto">
      <nav>
        {/* Back to Home Link */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center space-x-3 text-lg font-semibold text-gray-700 hover:text-blue-600 transition-colors mb-6"
        >
          <ArrowLeftIcon className="h-6 w-6" />
          <span>Back to Page</span>
        </button>

        {/* Filters */}
        <div className="space-y-4">
          <FilterSection title="Price Range">
            {priceRanges.map((range) => (
              <CheckboxFilter
                key={range.label}
                label={range.label}
                checked={filters.priceRange?.min === range.min}
                onChange={() => onFilterChange("priceRange", range)}
              />
            ))}
          </FilterSection>

          {showDiscountFilter && (
            <FilterSection title="Discount & Offers">
              {[50, 40, 30, 20, 10].map((d) => (
                <CheckboxFilter
                  key={d}
                  label={`${d}% Off & More`}
                  checked={filters.discount === d}
                  onChange={() => onFilterChange("discount", d)}
                />
              ))}
            </FilterSection>
          )}

          {showCategoryFilter && (
            <FilterSection title="Category">
              {categoriesToShow.map((c) => (
                <CheckboxFilter
                  key={c}
                  label={c}
                  checked={filters.category?.includes(c) || false}
                  onChange={() => onFilterChange("category", c)}
                />
              ))}
            </FilterSection>
          )}

          {types.length > 0 && typeFilterKey && (
            <FilterSection title={typeFilterName}>
              {types.map((t) => (
                <CheckboxFilter
                  key={t}
                  label={t}
                  checked={filters[typeFilterKey]?.includes(t) || false}
                  onChange={() => onFilterChange(typeFilterKey, t)}
                />
              ))}
            </FilterSection>
          )}

          <FilterSection title="Colour">
            {availableColors.map((c) => (
              <CheckboxFilter
                key={c}
                label={c} 
                checked={filters.colour.includes(c)}
                onChange={() => onFilterChange("colour", c)}
              />
            ))}
          </FilterSection>
        </div>

        {/* Filter Applied Message */}
        {isFilterActive && (
          <div className="mt-6 p-3 bg-blue-50 text-blue-800 rounded-lg text-sm text-center font-semibold">
            Filters are currently applied.
          </div>
        )}

        {/* Clear Filters Button */}
        <button
          onClick={onClearFilters}
          className="w-full mt-8 py-2 px-4 bg-gray-800 text-white rounded-md hover:bg-gray-700 transition-colors"
        >
          Clear All Filters
        </button>
      </nav>
    </aside>
  );
};

export default ShopMensSideNavbar;
   