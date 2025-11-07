
import React from 'react';

export const Disclaimer: React.FC = () => {
  return (
    <footer className="w-full mt-8 py-4 px-4 text-center">
      <div className="container mx-auto max-w-3xl p-4 bg-yellow-100 dark:bg-yellow-900/50 border border-yellow-300 dark:border-yellow-700 text-yellow-800 dark:text-yellow-200 rounded-lg">
        <p className="font-bold text-sm">
          Disclaimer: For Informational Purposes Only
        </p>
        <p className="text-xs mt-1">
          This AI-powered tool is not a substitute for professional medical advice, diagnosis, or treatment. The transcription may contain errors. Always consult with a qualified healthcare provider or pharmacist before taking any medication. Never disregard professional medical advice or delay in seeking it because of something you have read from this application.
        </p>
      </div>
    </footer>
  );
};
