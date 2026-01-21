
import React from 'react';
import { STAGING_OPTIONS } from '../constants';
import { StagingStyle } from '../types';

interface StyleSelectorProps {
  selectedStyle: StagingStyle;
  onSelect: (style: StagingStyle) => void;
}

const StyleSelector: React.FC<StyleSelectorProps> = ({ selectedStyle, onSelect }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
      {STAGING_OPTIONS.map((option) => (
        <button
          key={option.id}
          onClick={() => onSelect(option.id)}
          className={`relative group flex flex-col items-center p-3 rounded-xl border-2 transition-all duration-200 ${
            selectedStyle === option.id 
              ? 'border-blue-600 bg-blue-50 shadow-md scale-105 z-10' 
              : 'border-transparent bg-white hover:border-gray-200 hover:shadow-sm'
          }`}
        >
          <div className="w-full aspect-[4/3] rounded-lg overflow-hidden mb-2">
            <img 
              src={option.image} 
              alt={option.name} 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />
          </div>
          <span className={`text-sm font-semibold ${selectedStyle === option.id ? 'text-blue-700' : 'text-gray-700'}`}>
            {option.name}
          </span>
          {selectedStyle === option.id && (
            <div className="absolute -top-2 -right-2 bg-blue-600 text-white rounded-full p-1">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
          )}
        </button>
      ))}
    </div>
  );
};

export default StyleSelector;
