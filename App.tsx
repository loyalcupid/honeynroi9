import React, { useState, useCallback } from 'react';
import InputForm from './components/InputForm';
import RecommendationResult from './components/RecommendationResult';
import { UserInput, CoffeeRecommendation } from './types';
import { getCoffeeRecommendation } from './services/geminiService';

const App: React.FC = () => {
  const [recommendation, setRecommendation] = useState<CoffeeRecommendation | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleFormSubmit = useCallback(async (data: UserInput) => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await getCoffeeRecommendation(data);
      setRecommendation(result);
    } catch (err) {
      setError("커피를 추천하는 과정에서 문제가 발생했습니다. 잠시 후 다시 시도해주세요.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleReset = useCallback(() => {
    setRecommendation(null);
    setError(null);
  }, []);

  return (
    <div className="min-h-screen bg-[#fdf8f6] text-gray-800 font-sans selection:bg-coffee-200">
      
      {/* Header */}
      <header className="pt-12 pb-6 px-6 text-center">
        <div className="inline-block p-4 rounded-full bg-white shadow-sm mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-coffee-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
        </div>
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-coffee-900 mb-3 tracking-tight">
          Daily Brew
        </h1>
        <p className="text-coffee-600 text-lg max-w-xl mx-auto">
          AI 바리스타가 당신의 기분과 하루에 완벽하게 어울리는 <br className="hidden sm:block"/>
          스페셜티 커피 원두를 큐레이션해드립니다.
        </p>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 pb-20">
        
        {error && (
          <div className="max-w-md mx-auto mb-8 p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl text-center shadow-sm">
            {error}
          </div>
        )}

        {!recommendation ? (
          <div className={`transition-opacity duration-500 ${isLoading ? 'opacity-50 pointer-events-none' : 'opacity-100'}`}>
            <InputForm onSubmit={handleFormSubmit} isLoading={isLoading} />
          </div>
        ) : (
          <RecommendationResult data={recommendation} onReset={handleReset} />
        )}
      </main>

      {/* Footer */}
      <footer className="text-center py-8 text-coffee-400 text-sm">
        <p>© {new Date().getFullYear()} Daily Brew. Powered by Google Gemini 2.5.</p>
      </footer>
    </div>
  );
};

export default App;