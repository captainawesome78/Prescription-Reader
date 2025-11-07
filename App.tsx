
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { TranscriptionDisplay } from './components/TranscriptionDisplay';
import { transcribePrescription } from './services/geminiService';
import { Disclaimer } from './components/Disclaimer';

const App: React.FC = () => {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [transcription, setTranscription] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageChange = (file: File | null) => {
    if (file) {
      setImageFile(file);
      setImageUrl(URL.createObjectURL(file));
      setTranscription('');
      setError(null);
    }
  };

  const handleTranscribe = useCallback(async () => {
    if (!imageFile) {
      setError('Please upload an image first.');
      return;
    }

    setIsLoading(true);
    setTranscription('');
    setError(null);

    try {
      const result = await transcribePrescription(imageFile);
      setTranscription(result);
    } catch (err: any) {
      console.error(err);
      setError(`Failed to transcribe prescription. ${err.message}`);
    } finally {
      setIsLoading(false);
    }
  }, [imageFile]);

  const handleReset = () => {
    setImageFile(null);
    setImageUrl(null);
    setTranscription('');
    setError(null);
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen font-sans text-slate-800 dark:text-slate-200 flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto p-4 flex flex-col items-center">
        <div className="w-full max-w-2xl bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-6 md:p-8 space-y-6">
          <ImageUploader 
            onImageChange={handleImageChange} 
            imageUrl={imageUrl} 
            onReset={handleReset} 
          />
          
          {imageUrl && !isLoading && !transcription && (
            <div className="text-center">
              <button
                onClick={handleTranscribe}
                disabled={isLoading}
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:bg-slate-400 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Transcribing...' : 'Transcribe Prescription'}
              </button>
            </div>
          )}
          
          <TranscriptionDisplay
            isLoading={isLoading}
            transcription={transcription}
            error={error}
          />
        </div>
      </main>
      <Disclaimer />
    </div>
  );
};

export default App;
