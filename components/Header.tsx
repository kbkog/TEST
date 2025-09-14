import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-slate-900/50 border-b border-slate-700 shadow-md backdrop-blur-sm sticky top-0 z-10">
      <div className="container mx-auto px-4 py-4">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-white">
            <span className="text-indigo-400">Socialize</span> AI
          </h1>
          <p className="text-slate-400 mt-1">Your AI-Powered Social Media Content Generator</p>
        </div>
      </div>
    </header>
  );
};

export default Header;
