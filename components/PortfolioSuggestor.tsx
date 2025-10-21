
import React, { useState, useCallback } from 'react';
import { suggestPortfolio } from '../services/geminiService';
import type { AnalysisResult } from '../types';
import ResultDisplay from './ResultDisplay';
import Loader from './Loader';

const PortfolioSuggestor: React.FC = () => {
  const [budget, setBudget] = useState<string>('50000');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!budget.trim() || isNaN(Number(budget)) || Number(budget) <= 0) {
      setError('Please enter a valid budget amount.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const suggestion = await suggestPortfolio(budget);
      setResult(suggestion);
    } catch (err) {
      setError('Failed to generate portfolio suggestion. Please try again later.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [budget]);

  return (
    <div className="animate-fade-in">
      <form onSubmit={handleSubmit} className="mb-8 p-6 bg-gray-800/50 rounded-xl shadow-2xl border border-gray-700">
        <div className="flex flex-col md:flex-row items-center gap-4">
          <label htmlFor="budget" className="text-lg font-medium text-gray-300 whitespace-nowrap">
            Investment Budget (INR)
          </label>
          <input
            id="budget"
            type="number"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            placeholder="e.g., 50000"
            className="flex-grow w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-md text-gray-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition duration-300"
          />
          <button
            type="submit"
            disabled={isLoading}
            className="w-full md:w-auto px-8 py-3 bg-emerald-600 text-white font-bold rounded-md hover:bg-emerald-500 disabled:bg-gray-600 disabled:cursor-not-allowed transition-all duration-300 shadow-lg flex items-center justify-center"
          >
            {isLoading ? <Loader /> : 'Suggest Portfolio'}
          </button>
        </div>
      </form>

      {error && <p className="text-center text-red-400 bg-red-900/50 p-3 rounded-md">{error}</p>}
      
      {isLoading && !result && (
        <div className="text-center text-gray-400 p-8">
            <p>Crafting a personalized portfolio suggestion for you...</p>
        </div>
      )}

      {result && <ResultDisplay result={result} />}
    </div>
  );
};

export default PortfolioSuggestor;
