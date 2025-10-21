
import React from 'react';
import { AppMode } from '../types';

interface HeaderProps {
  currentMode: AppMode;
  setMode: (mode: AppMode) => void;
}

const Header: React.FC<HeaderProps> = ({ currentMode, setMode }) => {
  const getButtonClass = (mode: AppMode) => {
    const baseClass = "px-4 py-2 text-sm md:px-6 md:py-3 md:text-base font-semibold rounded-md transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900";
    if (currentMode === mode) {
      return `${baseClass} bg-sky-500 text-white shadow-lg`;
    }
    return `${baseClass} bg-gray-700 text-gray-300 hover:bg-gray-600`;
  };

  return (
    <header className="text-center">
      <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-emerald-500 mb-4">
        AI Financial Analyst
      </h1>
      <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
        Get real-time, AI-powered stock analysis and portfolio suggestions for the Indian market.
      </p>
      <div className="flex justify-center space-x-4 bg-gray-800 p-2 rounded-lg max-w-md mx-auto">
        <button onClick={() => setMode(AppMode.Analyzer)} className={getButtonClass(AppMode.Analyzer)}>
          Stock Analyzer
        </button>
        <button onClick={() => setMode(AppMode.Portfolio)} className={getButtonClass(AppMode.Portfolio)}>
          Portfolio Suggestor
        </button>
      </div>
    </header>
  );
};

export default Header;
