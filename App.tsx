
import React, { useState, useCallback } from 'react';
import { AppMode } from './types';
import Header from './components/Header';
import StockAnalyzer from './components/StockAnalyzer';
import PortfolioSuggestor from './components/PortfolioSuggestor';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [mode, setMode] = useState<AppMode>(AppMode.Analyzer);

  const handleSetMode = useCallback((newMode: AppMode) => {
    setMode(newMode);
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans flex flex-col">
      <div className="flex-grow container mx-auto p-4 md:p-8">
        <Header currentMode={mode} setMode={handleSetMode} />
        <main className="mt-8">
          {mode === AppMode.Analyzer ? <StockAnalyzer /> : <PortfolioSuggestor />}
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default App;
