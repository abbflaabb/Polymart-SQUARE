
import React, { useState } from 'react';
import { ImageState } from './types';
import { makeImageSquare } from './services/geminiService';

const App: React.FC = () => {
  // Icon State
  const [imageState, setImageState] = useState<ImageState>({
    originalUrl: null,
    processedUrl: null,
    isProcessing: false,
    error: null,
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setImageState({
          originalUrl: event.target?.result as string,
          processedUrl: null,
          isProcessing: false,
          error: null,
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleProcessImage = async () => {
    if (!imageState.originalUrl) return;
    setImageState(prev => ({ ...prev, isProcessing: true, error: null }));
    try {
      const mimeType = imageState.originalUrl.split(';')[0].split(':')[1];
      const resultUrl = await makeImageSquare(imageState.originalUrl, mimeType);
      setImageState(prev => ({ ...prev, processedUrl: resultUrl, isProcessing: false }));
    } catch (err: any) {
      setImageState(prev => ({ ...prev, isProcessing: false, error: err.message }));
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center">
      {/* Header */}
      <header className="w-full border-b border-slate-800 bg-slate-900/50 backdrop-blur sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded flex items-center justify-center font-bold text-white">P</div>
          <span className="font-bold tracking-tight text-xl">Polymart Icon Studio</span>
        </div>
      </header>

      <main className="max-w-6xl w-full p-6 md:p-8 animate-in fade-in duration-500">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-extrabold text-white mb-2">Square Image Generator</h1>
          <p className="text-slate-400">Instantly convert wide banners into 1:1 square assets for store icons.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <section className="space-y-6">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-indigo-400">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Upload Original Banner
              </h2>
              <div className="relative group min-h-[300px] flex flex-col items-center justify-center border-2 border-dashed border-slate-700 rounded-xl bg-slate-800/30 overflow-hidden transition-colors hover:border-indigo-500/50">
                <input type="file" accept="image/*" onChange={handleFileChange} className="absolute inset-0 opacity-0 cursor-pointer z-10" />
                {imageState.originalUrl ? (
                  <img src={imageState.originalUrl} className="max-h-[280px] object-contain p-2" alt="Original" />
                ) : (
                  <div className="text-center text-slate-500 space-y-2">
                    <svg className="w-10 h-10 mx-auto opacity-20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                    <p className="font-medium">Drop image here or click</p>
                    <p className="text-xs">Supports PNG, JPG, WebP</p>
                  </div>
                )}
              </div>
              <button 
                onClick={handleProcessImage}
                disabled={!imageState.originalUrl || imageState.isProcessing}
                className="w-full mt-6 py-4 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:text-slate-500 rounded-xl font-bold transition-all flex items-center justify-center gap-3 shadow-lg shadow-indigo-900/20 active:scale-[0.98]"
              >
                {imageState.isProcessing ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    AI Outpainting...
                  </>
                ) : (
                  "Generate Square Icon"
                )}
              </button>
              {imageState.error && (
                <div className="mt-4 p-3 bg-red-900/20 border border-red-900/50 rounded-lg text-red-400 text-sm">
                  {imageState.error}
                </div>
              )}
            </div>
          </section>

          {/* Result Section */}
          <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col min-h-[400px] shadow-xl">
            <h2 className="text-xl font-bold mb-4 text-blue-400 flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Final Result (1:1)
            </h2>
            <div className="flex-grow flex items-center justify-center bg-slate-800/50 rounded-xl overflow-hidden border border-slate-700 relative">
              {imageState.processedUrl ? (
                <img src={imageState.processedUrl} className="max-w-full shadow-2xl animate-in zoom-in-95 duration-300" alt="Result" />
              ) : (
                <div className="text-center p-10">
                  <svg className="w-16 h-16 mx-auto mb-4 text-slate-700" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                  </svg>
                  <p className="text-slate-600 text-sm">Your square icon will appear here after processing.</p>
                </div>
              )}
            </div>
            {imageState.processedUrl && (
              <a 
                href={imageState.processedUrl} 
                download="polymart-icon.png" 
                className="mt-6 w-full py-4 bg-slate-100 text-slate-950 rounded-xl font-bold text-center hover:bg-white transition-colors flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Download PNG
              </a>
            )}
          </section>
        </div>
      </main>

      <footer className="mt-auto w-full border-t border-slate-900 p-8 text-center text-slate-600 text-xs">
        <p className="mb-2">Optimized for Polymart, SpigotMC, and BuiltByBit icon requirements.</p>
        <p>&copy; 2024 Polymart Icon Studio &bull; Powered by Gemini 2.5 Flash</p>
      </footer>
    </div>
  );
};

export default App;
