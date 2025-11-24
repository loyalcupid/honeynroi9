import React, { useState } from 'react';
import { Mood, Weather, UserInput } from '../types';

interface InputFormProps {
  onSubmit: (data: UserInput) => void;
  isLoading: boolean;
}

const InputForm: React.FC<InputFormProps> = ({ onSubmit, isLoading }) => {
  const [mood, setMood] = useState<Mood>(Mood.CALM);
  const [weather, setWeather] = useState<Weather>(Weather.SUNNY);
  const [tasks, setTasks] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ mood, weather, tasks: tasks || '특별한 일 없음' });
  };

  return (
    <div className="w-full max-w-md mx-auto bg-white p-8 rounded-2xl shadow-xl border border-coffee-100">
      <h2 className="text-2xl font-serif font-bold text-coffee-800 mb-6 text-center">
        오늘의 커피 찾기
      </h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Mood Selection */}
        <div>
          <label className="block text-sm font-medium text-coffee-700 mb-2">
            현재 기분은 어떤가요?
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {Object.values(Mood).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMood(m)}
                className={`px-3 py-2 text-sm rounded-lg border transition-all duration-200 ${
                  mood === m
                    ? 'bg-coffee-600 text-white border-coffee-600 shadow-md'
                    : 'bg-white text-coffee-600 border-coffee-200 hover:bg-coffee-50'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        {/* Weather Selection */}
        <div>
          <label className="block text-sm font-medium text-coffee-700 mb-2">
            오늘의 날씨는?
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {Object.values(Weather).map((w) => (
              <button
                key={w}
                type="button"
                onClick={() => setWeather(w)}
                className={`px-3 py-2 text-sm rounded-lg border transition-all duration-200 ${
                  weather === w
                    ? 'bg-sky-600 text-white border-sky-600 shadow-md'
                    : 'bg-white text-gray-600 border-gray-200 hover:bg-sky-50'
                }`}
              >
                {w}
              </button>
            ))}
          </div>
        </div>

        {/* Tasks Input */}
        <div>
          <label htmlFor="tasks" className="block text-sm font-medium text-coffee-700 mb-2">
            오늘 주요 할 일은 무엇인가요?
          </label>
          <input
            id="tasks"
            type="text"
            value={tasks}
            onChange={(e) => setTasks(e.target.value)}
            placeholder="예: 보고서 작성, 독서, 미팅..."
            className="w-full px-4 py-3 rounded-lg border border-coffee-200 focus:ring-2 focus:ring-coffee-500 focus:border-transparent outline-none transition-colors"
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className={`w-full py-4 rounded-xl font-bold text-lg shadow-lg transition-all duration-300 transform hover:-translate-y-1 ${
            isLoading
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-gradient-to-r from-coffee-600 to-coffee-800 text-white hover:shadow-xl'
          }`}
        >
          {isLoading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              추출 중...
            </span>
          ) : (
            '커피 추천받기'
          )}
        </button>
      </form>
    </div>
  );
};

export default InputForm;