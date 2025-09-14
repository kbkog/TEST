import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900/50 border-t border-slate-800 mt-auto">
      <div className="container mx-auto px-4 py-4">
        <p className="text-center text-sm text-slate-500">
          Powered by Gemini API. Built for demonstration purposes.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
