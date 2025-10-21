
import React, { useState, useCallback } from 'react';
import { analyzeStock } from '../services/geminiService';
import type { AnalysisResult } from '../types';
import ResultDisplay from './ResultDisplay';
import Loader from './Loader';

const StockAnalyzer: React.FC = () => {
  const [ticker, setTicker] = useState<string>('TATAMOTORS.NS');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticker.trim()) {
      setError('Please enter a stock ticker.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const analysis = await analyzeStock(ticker);
      setResult(analysis);
    } catch (err) {
      setError('Failed to fetch analysis. Please check the ticker and try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [ticker]);

  return (
    <div className="animate-fade-in">
      <form onSubmit={handleSubmit} className="mb-8 p-6 bg-gray-800/50 rounded-xl shadow-2xl border border-gray-700">
        <div className="flex flex-col md:flex-row items-center gap-4">
          <label htmlFor="ticker" className="text-lg font-medium text-gray-300 sr-only">
            Stock Ticker
          </label>
          <input
            id="ticker"
            type="text"
            value={ticker}
            onChange={(e) => setTicker(e.target.value.toUpperCase())}
            placeholder="e.g., RELIANCE.NS"
            className="flex-grow w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-md text-gray-100 focus:outline-none focus:ring-2 focus:ring-sky-500 transition duration-300"
          />
          <button
            type="submit"
            disabled={isLoading}
            className="w-full md:w-auto px-8 py-3 bg-sky-600 text-white font-bold rounded-md hover:bg-sky-500 disabled:bg-gray-600 disabled:cursor-not-allowed transition-all duration-300 shadow-lg flex items-center justify-center"
          >
            {isLoading ? <Loader /> : 'Analyze Stock'}
          </button>
        </div>
      </form>

      {error && <p className="text-center text-red-400 bg-red-900/50 p-3 rounded-md">{error}</p>}
      
      {isLoading && !result && (
        <div className="text-center text-gray-400 p-8">
            <p>Fetching latest data and generating analysis... This may take a moment.</p>
        </div>
      )}

      {result && <ResultDisplay result={result} />}
    </div>
  );
};

export default StockAnalyzer;
