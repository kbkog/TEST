import React from 'react';

interface ContentInputProps {
  baseIdea: string;
  onBaseIdeaChange: (value: string) => void;
  onGenerate: () => void;
  isLoading: boolean;
  hasError: boolean;
}

const ContentInput: React.FC<ContentInputProps> = ({
  baseIdea,
  onBaseIdeaChange,
  onGenerate,
  isLoading,
  hasError,
}) => {
  return (
    <div className="flex flex-col gap-4">
      <textarea
        value={baseIdea}
        onChange={(e) => onBaseIdeaChange(e.target.value)}
        placeholder="e.g., Announcing our new productivity app that helps teams collaborate better..."
        className={`w-full h-32 p-3 bg-slate-900 border-2 rounded-lg focus:outline-none focus:ring-2 transition-colors
          ${ hasError ? 'border-red-600 focus:ring-red-500' : 'border-slate-700 focus:border-indigo-500 focus:ring-indigo-500'}
        `}
        disabled={isLoading}
      />
      <button
        onClick={onGenerate}
        disabled={isLoading || !baseIdea.trim()}
        className="w-full sm:w-auto self-end px-8 py-3 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-indigo-500 disabled:bg-slate-600 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-105 disabled:scale-100 flex items-center justify-center gap-2"
      >
        {isLoading ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Generating...
          </>
        ) : (
          'Generate Content'
        )}
      </button>
    </div>
  );
};

export default ContentInput;
