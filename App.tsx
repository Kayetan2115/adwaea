
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import ImageUpload from './components/ImageUpload';
import StyleSelector from './components/StyleSelector';
import ResultDisplay from './components/ResultDisplay';
import { StagingStyle, StagedImage } from './types';
import { stageRoom } from './services/geminiService';

const App: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [selectedStyle, setSelectedStyle] = useState<StagingStyle>(StagingStyle.MODERN);
  const [stagedImages, setStagedImages] = useState<Record<StagingStyle, string>>({} as any);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageSelect = (base64: string) => {
    setOriginalImage(base64);
    setStagedImages({} as any); 
    setError(null);
  };

  const handleStartStaging = async () => {
    if (!originalImage) return;
    if (stagedImages[selectedStyle]) return;

    setLoading(true);
    setError(null);
    try {
      const result = await stageRoom(originalImage, selectedStyle);
      setStagedImages(prev => ({
        ...prev,
        [selectedStyle]: result
      }));
    } catch (err: any) {
      console.error(err);
      setError("We encountered an error while staging your room. Please try again or use a different photo.");
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    const currentStaged = stagedImages[selectedStyle];
    if (!currentStaged) return;

    const link = document.createElement('a');
    link.href = currentStaged;
    link.download = `staged-room-${selectedStyle.toLowerCase()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const resetProject = () => {
    setOriginalImage(null);
    setStagedImages({} as any);
    setError(null);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col space-y-8">
          
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight sm:text-5xl">
              Virtual Staging <span className="text-blue-600">Reimagined</span>
            </h1>
            <p className="mt-4 text-lg text-gray-500">
              Preserve your property's <b>walls, doors, and architectural integrity</b> while 
              showcasing high-fidelity interior design. Hyper-realistic results in seconds.
            </p>
          </div>

          {!originalImage ? (
            <div className="max-w-xl mx-auto w-full pt-4">
              <ImageUpload onImageSelect={handleImageSelect} />
            </div>
          ) : (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">Choose Staging Style</h3>
                    <p className="text-sm text-gray-500">Structure and wall colors will be maintained.</p>
                  </div>
                  <button 
                    onClick={resetProject}
                    className="text-sm font-medium text-gray-500 hover:text-red-600 transition flex items-center"
                  >
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                    Start New Project
                  </button>
                </div>

                <StyleSelector 
                  selectedStyle={selectedStyle} 
                  onSelect={(style) => setSelectedStyle(style)} 
                />

                <div className="flex justify-center pt-2">
                  <button
                    onClick={handleStartStaging}
                    disabled={loading || !!stagedImages[selectedStyle]}
                    className={`px-8 py-3 rounded-xl font-bold text-white shadow-lg transition-all flex items-center space-x-2 ${
                      loading || !!stagedImages[selectedStyle]
                        ? 'bg-gray-400 cursor-not-allowed'
                        : 'bg-blue-600 hover:bg-blue-700 hover:shadow-xl active:scale-95'
                    }`}
                  >
                    {loading ? (
                      <>
                        <svg className="animate-spin h-5 w-5 mr-3" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        <span>Analyzing & Staging...</span>
                      </>
                    ) : stagedImages[selectedStyle] ? (
                      <>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span>Style Loaded</span>
                      </>
                    ) : (
                      <span>Start Staging</span>
                    )}
                  </button>
                </div>
              </div>

              {error && (
                <div className="bg-red-50 border-l-4 border-red-400 p-4 rounded-md">
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div className="ml-3">
                      <p className="text-sm text-red-700">{error}</p>
                    </div>
                  </div>
                </div>
              )}

              <ResultDisplay 
                original={originalImage} 
                staged={stagedImages[selectedStyle] || null} 
                isLoading={loading}
                onDownload={handleDownload}
              />

            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12">
            <div className="flex flex-col items-center text-center p-6 bg-white rounded-2xl border border-gray-100 shadow-sm">
              <div className="bg-green-100 p-4 rounded-full mb-4">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h4 className="text-lg font-bold text-gray-900">Fixed Structure</h4>
              <p className="text-gray-500 mt-2 text-sm">We ensure wall colors and door placements never move, keeping the listing accurate.</p>
            </div>
            <div className="flex flex-col items-center text-center p-6 bg-white rounded-2xl border border-gray-100 shadow-sm">
              <div className="bg-purple-100 p-4 rounded-full mb-4">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h4 className="text-lg font-bold text-gray-900">AI Precision</h4>
              <p className="text-gray-500 mt-2 text-sm">Advanced lighting and shadow matching for a result that looks like a real photo.</p>
            </div>
            <div className="flex flex-col items-center text-center p-6 bg-white rounded-2xl border border-gray-100 shadow-sm">
              <div className="bg-blue-100 p-4 rounded-full mb-4">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              </div>
              <h4 className="text-lg font-bold text-gray-900">Pro Quality</h4>
              <p className="text-gray-500 mt-2 text-sm">Ready-to-use professional real estate assets for your MLS listings.</p>
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-white border-t border-gray-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400 text-sm">© 2024 StageFlow AI. All rights reserved. Professional tools for modern realtors.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
