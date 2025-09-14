import React from 'react';
import { PLATFORMS } from '../constants';
import { Platform } from '../types';

interface PlatformSelectorProps {
  selectedPlatforms: Platform[];
  onPlatformToggle: (platform: Platform) => void;
}

const PlatformSelector: React.FC<PlatformSelectorProps> = ({ selectedPlatforms, onPlatformToggle }) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
      {PLATFORMS.map((platform) => {
        const isSelected = selectedPlatforms.includes(platform.id);
        return (
          <button
            key={platform.id}
            onClick={() => onPlatformToggle(platform.id)}
            className={`flex flex-col items-center justify-center p-4 rounded-lg border-2 transition-all duration-200 ease-in-out transform hover:-translate-y-1 group
              ${
                isSelected
                  ? `${platform.color} bg-slate-700 shadow-lg`
                  : 'bg-slate-800 border-slate-700 hover:border-slate-500'
              }`}
          >
            <div className={`transition-colors ${isSelected ? 'text-white' : 'text-slate-400 group-hover:text-white'}`}>
              {platform.icon}
            </div>
            <span className={`mt-2 text-sm font-medium transition-colors ${isSelected ? 'text-white' : 'text-slate-400 group-hover:text-white'}`}>
              {platform.name}
            </span>
          </button>
        );
      })}
    </div>
  );
};

export default PlatformSelector;
