
import React from 'react';

const PillIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-400" viewBox="0 0 20 20" fill="currentColor">
        <path d="M10 2a8 8 0 100 16 8 8 0 000-16zM5.08 8.085A4.5 4.5 0 0110 5.5v2.085a2.5 2.5 0 10-4.92 2.5z" />
        <path d="M14.92 11.915A4.5 4.5 0 0110 14.5v-2.085a2.5 2.5 0 104.92-2.5z" />
    </svg>
);


export const Header: React.FC = () => {
  return (
    <header className="w-full bg-white dark:bg-slate-800/50 backdrop-blur-sm shadow-sm py-4 border-b border-slate-200 dark:border-slate-700 sticky top-0 z-10">
      <div className="container mx-auto flex items-center justify-center px-4">
        <PillIcon />
        <h1 className="ml-3 text-2xl font-bold text-slate-900 dark:text-white">
          Prescription Reader AI
        </h1>
      </div>
    </header>
  );
};
