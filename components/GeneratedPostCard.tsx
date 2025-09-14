import React, { useState, useEffect } from 'react';
import { GeneratedPost } from '../types';
import { PLATFORMS } from '../constants';

interface GeneratedPostCardProps {
  post: GeneratedPost;
  imageUrl?: string;
  isGeneratingImage: boolean;
  onGenerateImage: () => void;
  videoUrl?: string;
  isGeneratingVideo: boolean;
  onGenerateVideo: () => void;
  publishStatus?: 'idle' | 'publishing' | 'published' | 'error';
  isConnected: boolean;
}

const GeneratedPostCard: React.FC<GeneratedPostCardProps> = ({ 
  post,
  imageUrl,
  isGeneratingImage,
  onGenerateImage,
  videoUrl,
  isGeneratingVideo,
  onGenerateVideo,
  publishStatus = 'idle',
  isConnected,
}) => {
  const [copied, setCopied] = useState(false);
  const platformDetails = PLATFORMS.find((p) => p.id === post.platform);

  const fullPostText = `${post.content}\n\n${post.hashtags.map(h => `#${h}`).join(' ')}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(fullPostText);
    setCopied(true);
  };

  useEffect(() => {
    if (copied) {
      const timer = setTimeout(() => setCopied(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [copied]);

  const hasVisualContent = imageUrl || videoUrl;

  return (
    <div className="bg-slate-800/50 rounded-lg border border-slate-700 shadow-lg flex flex-col h-full animate-fade-in relative overflow-hidden">
      {publishStatus === 'publishing' && (
        <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm flex flex-col items-center justify-center z-10 animate-fade-in">
          <svg className="animate-spin h-8 w-8 text-indigo-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <p className="text-lg font-bold text-slate-300 mt-3">Publishing...</p>
        </div>
      )}
      {publishStatus === 'published' && (
        <div className="absolute inset-0 bg-green-900/80 backdrop-blur-sm flex flex-col items-center justify-center z-10 animate-fade-in">
          <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-green-300"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
          <p className="text-xl font-bold text-green-200 mt-2">Published!</p>
        </div>
      )}
      {!isConnected && publishStatus !== 'published' && (
         <div className="absolute top-0 right-0 bg-amber-500 text-slate-900 text-xs font-bold px-2 py-1 rounded-bl-lg z-20">
            Not Connected
          </div>
      )}

      <div className={`flex items-center gap-3 p-4 border-b border-slate-700 ${platformDetails?.color.replace('border-', 'bg-')}/10`}>
        <div className={`text-white`}>{platformDetails?.icon}</div>
        <h3 className="text-lg font-bold text-white">{platformDetails?.name}</h3>
        <button
          onClick={handleCopy}
          className="ml-auto px-3 py-1 text-sm rounded-md bg-slate-700 hover:bg-slate-600 transition-colors flex items-center gap-1.5"
        >
          {copied ? (
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-green-400"><polyline points="20 6 9 17 4 12"></polyline></svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
          )}
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>

      <div className="p-4 flex-grow">
        <p className="text-slate-300 whitespace-pre-wrap">{post.content}</p>
        {post.hashtags && post.hashtags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {post.hashtags.map((tag) => (
              <span key={tag} className="text-indigo-300 text-sm">
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="p-4 border-t border-slate-700 bg-slate-900/40 rounded-b-lg mt-auto">
        <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider mb-2">Visual Content</p>
         {imageUrl && (
          <img src={imageUrl} alt={post.imageSuggestion} className="w-full h-auto rounded-md object-cover animate-fade-in" />
        )}
        {videoUrl && (
          <video src={videoUrl} controls className="w-full h-auto rounded-md object-cover animate-fade-in" />
        )}
        {!hasVisualContent && (
          <div className="flex flex-col items-start gap-3">
            <p className="text-sm text-slate-300 flex-1 italic">Suggestion: "{post.imageSuggestion}"</p>
            <div className="w-full flex flex-col sm:flex-row items-center gap-2">
              <button 
                onClick={onGenerateImage}
                disabled={isGeneratingImage || isGeneratingVideo}
                className="w-full sm:w-1/2 px-4 py-2 text-sm bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-indigo-500 disabled:bg-slate-600 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center gap-2"
              >
                {isGeneratingImage ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                    Generating...
                  </>
                ) : "Generate Image"}
              </button>
              <button 
                onClick={onGenerateVideo}
                disabled={isGeneratingImage || isGeneratingVideo}
                className="w-full sm:w-1/2 px-4 py-2 text-sm bg-purple-600 text-white font-bold rounded-lg hover:bg-purple-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-purple-500 disabled:bg-slate-600 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center gap-2"
              >
                {isGeneratingVideo ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                    Generating...
                  </>
                ) : "Generate Video"}
              </button>
            </div>
             {isGeneratingVideo && <p className="text-xs text-slate-400 mt-2 text-center w-full">Video generation can take a few minutes. Please be patient.</p>}
          </div>
        )}
      </div>
    </div>
  );
};

export default GeneratedPostCard;
