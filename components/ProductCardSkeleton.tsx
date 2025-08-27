import React from 'react';

export const ProductCardSkeleton: React.FC = () => (
  <div className="border border-gray-200 bg-white rounded-lg shadow-sm overflow-hidden">
    <div className="w-full h-96 bg-gray-200 animate-pulse" />
    <div className="p-4">
      <div className="h-3 bg-gray-200 rounded-full w-24 mb-2 animate-pulse" />
      <div className="h-5 bg-gray-200 rounded-full w-4/5 mb-3 animate-pulse" />
      <div className="flex items-center my-2 h-4 bg-gray-200 rounded-full w-32 animate-pulse" />
      <div className="flex justify-between items-center mt-4">
        <div className="h-7 bg-gray-200 rounded-full w-1/3 animate-pulse" />
        <div className="w-10 h-10 bg-gray-200 rounded-full animate-pulse" />
      </div>
    </div>
  </div>
);