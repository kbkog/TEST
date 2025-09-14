import React, { useState, useCallback } from 'react';
import { Platform, GeneratedPost } from './types';
import { generateSocialPosts, generateImage, generateVideo } from './services/geminiService';
import Header from './components/Header';
import PlatformSelector from './components/PlatformSelector';
import ContentInput from './components/ContentInput';
import GeneratedPostCard from './components/GeneratedPostCard';
import LoadingSpinner from './components/LoadingSpinner';
import Footer from './components/Footer';
import AccountConnector from './components/AccountConnector';

type PublishStatus = 'idle' | 'publishing' | 'published' | 'error';

function App() {
  const [baseIdea, setBaseIdea] = useState<string>('');
  const [selectedPlatforms, setSelectedPlatforms] = useState<Platform[]>([Platform.Twitter, Platform.LinkedIn]);
  const [generatedContent, setGeneratedContent] = useState<GeneratedPost[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const [generatedImages, setGeneratedImages] = useState<Record<string, string>>({});
  const [imageGenerationStatus, setImageGenerationStatus] = useState<Record<string, boolean>>({});
  
  const [generatedVideos, setGeneratedVideos] = useState<Record<string, string>>({});
  const [videoGenerationStatus, setVideoGenerationStatus] = useState<Record<string, boolean>>({});

  const [publishStatus, setPublishStatus] = useState<Record<string, PublishStatus>>({});
  
  const [connectedPlatforms, setConnectedPlatforms] = useState<Platform[]>([Platform.Twitter, Platform.LinkedIn, Platform.Instagram]);
  const [connectingPlatform, setConnectingPlatform] = useState<Platform | null>(null);


  const handlePlatformToggle = (platform: Platform) => {
    setSelectedPlatforms((prev) =>
      prev.includes(platform)
        ? prev.filter((p) => p !== platform)
        : [...prev, platform]
    );
  };

  const handlePlatformConnectToggle = (platform: Platform) => {
    // If we're trying to connect
    if (!connectedPlatforms.includes(platform)) {
      setConnectingPlatform(platform);
      // Simulate API call/redirect for auth
      setTimeout(() => {
        setConnectedPlatforms((prev) => [...prev, platform]);
        setConnectingPlatform(null);
      }, 1500);
    } else { // Disconnecting is instant
      setConnectedPlatforms((prev) => prev.filter((p) => p !== platform));
    }
  };

  const handleGenerateContent = useCallback(async () => {
    if (!baseIdea.trim() || selectedPlatforms.length === 0) {
      setError('Please enter a content idea and select at least one platform.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedContent([]);
    setGeneratedImages({});
    setImageGenerationStatus({});
    setGeneratedVideos({});
    setVideoGenerationStatus({});
    setPublishStatus({});

    try {
      const results = await generateSocialPosts(baseIdea, selectedPlatforms);
      setGeneratedContent(results);
    } catch (err) {
      console.error(err);
      setError('Failed to generate content. Please check your API key and try again.');
    } finally {
      setIsLoading(false);
    }
  }, [baseIdea, selectedPlatforms]);

  const handleGenerateImage = useCallback(async (platform: Platform, prompt: string) => {
    setImageGenerationStatus(prev => ({ ...prev, [platform]: true }));
    setError(null);
    try {
      const base64Image = await generateImage(prompt);
      setGeneratedImages(prev => ({ ...prev, [platform]: `data:image/jpeg;base64,${base64Image}` }));
    } catch (err) {
      console.error(`Image generation failed for ${platform}:`, err);
      setError(`Failed to generate an image for ${platform}. Please try again.`);
    } finally {
      setImageGenerationStatus(prev => ({ ...prev, [platform]: false }));
    }
  }, []);

  const handleGenerateVideo = useCallback(async (platform: Platform, prompt: string) => {
    setVideoGenerationStatus(prev => ({ ...prev, [platform]: true }));
    setError(null);
    try {
      const downloadLink = await generateVideo(prompt);
      const response = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
      const videoBlob = await response.blob();
      const videoUrl = URL.createObjectURL(videoBlob);
      setGeneratedVideos(prev => ({ ...prev, [platform]: videoUrl }));
    } catch (err) {
      console.error(`Video generation failed for ${platform}:`, err);
      setError(`Failed to generate a video for ${platform}. Please try again.`);
    } finally {
      setVideoGenerationStatus(prev => ({ ...prev, [platform]: false }));
    }
  }, []);

  const postsToPublish = generatedContent.filter(post => connectedPlatforms.includes(post.platform));
  const isCurrentlyPublishing = Object.values(publishStatus).some(s => s === 'publishing');
  const publishedPostsCount = Object.values(publishStatus).filter(s => s === 'published').length;

  const handlePublishAll = useCallback(async () => {
    // Set all eligible posts to 'publishing' state immediately
    const publishingUpdates: Record<string, 'publishing'> = {};
    postsToPublish.forEach(post => {
      // Don't re-publish or start publishing something already in flight
      if (publishStatus[post.platform] !== 'published' && publishStatus[post.platform] !== 'publishing') {
        publishingUpdates[post.platform] = 'publishing';
      }
    });
    setPublishStatus(prev => ({ ...prev, ...publishingUpdates }));

    // Create staggered promises to set them to 'published'
    const promises = postsToPublish.map(post => {
       if (publishStatus[post.platform] === 'published') return Promise.resolve(true);

      return new Promise(resolve => {
        setTimeout(() => {
          setPublishStatus(prev => ({ ...prev, [post.platform]: 'published' }));
          resolve(true);
        }, 1500 + Math.random() * 2000); // Staggered delay for effect
      });
    });

    await Promise.all(promises);
  }, [postsToPublish, publishStatus]);
  
  const getPublishButtonText = () => {
    if (generatedContent.length === 0) return 'Publish All Posts';
    if (isCurrentlyPublishing) return 'Publishing...';
    if (publishedPostsCount > 0 && publishedPostsCount === postsToPublish.length) return 'All Published!';
    if (postsToPublish.length === 0) return 'Connect accounts to publish';
    return `Publish ${postsToPublish.length} Post${postsToPublish.length > 1 ? 's' : ''}`;
  };

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8 md:py-12">
        <div className="max-w-4xl mx-auto flex flex-col gap-8">

          <div className="bg-slate-800/50 rounded-lg p-6 border border-slate-700 shadow-lg">
            <h2 className="text-xl font-semibold text-indigo-300 mb-1">Step 1: Connect Your Accounts</h2>
            <p className="text-slate-400 mb-4">Click "Connect" to simulate authorizing Socialize AI to post on your behalf.</p>
            <AccountConnector
              connectedPlatforms={connectedPlatforms}
              connectingPlatform={connectingPlatform}
              onPlatformConnectToggle={handlePlatformConnectToggle}
            />
          </div>

          <div className="bg-slate-800/50 rounded-lg p-6 border border-slate-700 shadow-lg">
            <h2 className="text-xl font-semibold text-indigo-300 mb-1">Step 2: Choose Platforms</h2>
            <p className="text-slate-400 mb-4">Select the social networks you want to generate posts for.</p>
            <PlatformSelector
              selectedPlatforms={selectedPlatforms}
              onPlatformToggle={handlePlatformToggle}
            />
          </div>

          <div className="bg-slate-800/50 rounded-lg p-6 border border-slate-700 shadow-lg">
             <h2 className="text-xl font-semibold text-indigo-300 mb-1">Step 3: Provide Your Core Idea</h2>
            <p className="text-slate-400 mb-4">Describe your product, announcement, or message. The AI will adapt it for each platform.</p>
            <ContentInput
              baseIdea={baseIdea}
              onBaseIdeaChange={setBaseIdea}
              onGenerate={handleGenerateContent}
              isLoading={isLoading}
              hasError={!!error}
            />
          </div>

          {error && (
            <div className="bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg animate-fade-in" role="alert">
              <strong className="font-bold">Error: </strong>
              <span className="block sm:inline">{error}</span>
            </div>
          )}

          {isLoading && <LoadingSpinner />}
          
          {generatedContent.length > 0 && !isLoading && (
            <div className="animate-fade-in">
               <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
                  <h2 className="text-2xl font-bold text-indigo-300">Step 4: Generate Visuals & Publish</h2>
                   <button
                    onClick={handlePublishAll}
                    disabled={isCurrentlyPublishing || postsToPublish.length === 0}
                    className="w-full sm:w-auto px-6 py-2 bg-green-600 text-white font-bold rounded-lg hover:bg-green-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-green-500 disabled:bg-slate-600 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center gap-2"
                  >
                    {isCurrentlyPublishing && (
                       <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                    )}
                    {getPublishButtonText()}
                  </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {generatedContent.map((post) => (
                  <GeneratedPostCard 
                    key={post.platform} 
                    post={post}
                    imageUrl={generatedImages[post.platform]}
                    isGeneratingImage={!!imageGenerationStatus[post.platform]}
                    onGenerateImage={() => handleGenerateImage(post.platform, post.imageSuggestion)}
                    videoUrl={generatedVideos[post.platform]}
                    isGeneratingVideo={!!videoGenerationStatus[post.platform]}
                    onGenerateVideo={() => handleGenerateVideo(post.platform, post.imageSuggestion)}
                    publishStatus={publishStatus[post.platform] || 'idle'}
                    isConnected={connectedPlatforms.includes(post.platform)}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;
