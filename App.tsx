
import React, { useState } from 'react';
import { InteractionPrediction } from './types';
import { predictInteraction } from './services/geminiService';
import ResultCard from './components/ResultCard';
import Loader from './components/Loader';
import ErrorAlert from './components/ErrorAlert';

const App: React.FC = () => {
  const [drugA, setDrugA] = useState<string>('');
  const [drugB, setDrugB] = useState<string>('');
  const [prediction, setPrediction] = useState<InteractionPrediction | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handlePredict = async () => {
    if (!drugA || !drugB) {
      setError('Please enter both drug names.');
      return;
    }
    setError(null);
    setPrediction(null);
    setIsLoading(true);

    try {
      const result = await predictInteraction(drugA, drugB);
      setPrediction(result);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unknown error occurred.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const PillIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 mr-2 text-cyan-400">
      <path d="M11.25 3.375A3.375 3.375 0 0 0 7.875 0H7.5A3.375 3.375 0 0 0 4.125 3.375v1.5A3.375 3.375 0 0 0 7.5 8.25h.375a3.375 3.375 0 0 0 3.375-3.375v-1.5ZM16.125 0h-.375A3.375 3.375 0 0 0 12.375 3.375v1.5A3.375 3.375 0 0 0 15.75 8.25h.375A3.375 3.375 0 0 0 19.5 4.875v-1.5A3.375 3.375 0 0 0 16.125 0ZM7.5 9.75A3.375 3.375 0 0 0 4.125 13.125v1.5A3.375 3.375 0 0 0 7.5 18h.375a3.375 3.375 0 0 0 3.375-3.375v-1.5A3.375 3.375 0 0 0 7.875 9.75H7.5ZM15.75 9.75h-.375a3.375 3.375 0 0 0-3.375 3.375v1.5a3.375 3.375 0 0 0 3.375 3.375H16.5a3.375 3.375 0 0 0 3.375-3.375v-1.5A3.375 3.375 0 0 0 16.125 9.75h-.375Z" />
      <path fillRule="evenodd" d="M2.25 13.125c0-2.074 1.27-3.832 3-4.595v9.16c-1.73-.763-3-2.521-3-4.565ZM18.75 8.53c1.73.763 3 2.521 3 4.595 0 2.044-1.27 3.802-3 4.565v-9.16Z" clipRule="evenodd" />
    </svg>
  );

  return (
    <div className="min-h-screen bg-slate-900 font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-10">
          <div className="inline-flex items-center">
             <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12 text-cyan-400 mr-3">
              <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25ZM12.75 6a.75.75 0 0 0-1.5 0v6c0 .414.336.75.75.75h4.5a.75.75 0 0 0 0-1.5h-3.75V6Z" clipRule="evenodd" />
              <path d="M12 2.25c.534 0 1.058.043 1.573.125A9.72 9.72 0 0 1 21.75 12c0 .534-.043 1.058-.125 1.573A9.72 9.72 0 0 1 12 21.75c-.534 0-1.058-.043-1.573-.125A9.72 9.72 0 0 1 2.25 12c0-.534.043-1.058.125-1.573A9.72 9.72 0 0 1 12 2.25Z" opacity="0.1"/>
            </svg>
            <h1 className="text-4xl sm:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 to-blue-500">
              Luminasine AI
            </h1>
          </div>
          <p className="mt-2 text-lg text-slate-400">Drug-Drug Interaction Predictor</p>
        </header>

        <main>
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl shadow-2xl p-6 md:p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <div className="relative">
                <label htmlFor="drugA" className="block text-sm font-medium text-slate-300 mb-2">Drug A</label>
                 <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none top-8">
                  <PillIcon />
                </div>
                <input
                  id="drugA"
                  type="text"
                  value={drugA}
                  onChange={(e) => setDrugA(e.target.value)}
                  placeholder="e.g., Warfarin"
                  className="w-full pl-10 pr-4 py-3 bg-slate-900/50 border border-slate-600 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-colors"
                />
              </div>
              <div className="relative">
                <label htmlFor="drugB" className="block text-sm font-medium text-slate-300 mb-2">Drug B</label>
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none top-8">
                  <PillIcon />
                </div>
                <input
                  id="drugB"
                  type="text"
                  value={drugB}
                  onChange={(e) => setDrugB(e.target.value)}
                  placeholder="e.g., Amiodarone"
                  className="w-full pl-10 pr-4 py-3 bg-slate-900/50 border border-slate-600 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-colors"
                />
              </div>
            </div>
            <div className="mt-6">
              <button
                onClick={handlePredict}
                disabled={isLoading}
                className="w-full flex justify-center items-center py-3 px-6 border border-transparent rounded-lg shadow-sm text-base font-medium text-white bg-cyan-600 hover:bg-cyan-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-cyan-500 disabled:bg-slate-600 disabled:cursor-not-allowed transition-all"
              >
                {isLoading ? 'Analyzing...' : 'Predict Interaction'}
              </button>
            </div>
          </div>

          <div className="mt-10">
            {isLoading && <Loader />}
            {error && <ErrorAlert message={error} />}
            {prediction && <ResultCard prediction={prediction} />}
          </div>
        </main>
        
        <footer className="text-center mt-12 text-sm text-slate-500">
            <p><strong>Disclaimer:</strong> This tool is for informational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
