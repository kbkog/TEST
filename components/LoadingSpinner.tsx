import React from 'react';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-8 animate-fade-in">
      <div className="w-16 h-16 border-4 border-t-indigo-400 border-r-indigo-400 border-b-slate-600 border-l-slate-600 rounded-full animate-spin"></div>
      <p className="text-lg text-slate-300">Generating your content... hang tight!</p>
    </div>
  );
};

export default LoadingSpinner;
