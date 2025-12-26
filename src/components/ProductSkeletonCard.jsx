import React from 'react';

const ProductSkeletonCard = () => {
  return (
    // Added relative and overflow-hidden for the shimmer effect
    <div className="relative bg-white rounded-lg shadow-md overflow-hidden p-4">
      <div className="w-full h-40 bg-gray-200 rounded-md"></div>
      <div className="p-4">
        <div className="h-5 bg-gray-200 rounded w-3/4 mb-3"></div>
        <div className="h-4 bg-gray-200 rounded w-1/2"></div>
      </div>
      {/* Shimmer animation overlay */}
      <div className="absolute top-0 left-0 w-full h-full animate-shimmer bg-gradient-to-r from-transparent via-white/50 to-transparent"></div>
    </div>
  );
};

export default ProductSkeletonCard;