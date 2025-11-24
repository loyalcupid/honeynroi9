import React from 'react';
import { CoffeeRecommendation } from '../types';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';

interface RecommendationResultProps {
  data: CoffeeRecommendation;
  onReset: () => void;
}

const RecommendationResult: React.FC<RecommendationResultProps> = ({ data, onReset }) => {
  const chartData = [
    { subject: '산미', A: data.flavorProfile.acidity, fullMark: 5 },
    { subject: '바디감', A: data.flavorProfile.body, fullMark: 5 },
    { subject: '단맛', A: data.flavorProfile.sweetness, fullMark: 5 },
    { subject: '쓴맛', A: data.flavorProfile.bitterness, fullMark: 5 },
    { subject: '향', A: data.flavorProfile.aroma, fullMark: 5 },
  ];

  return (
    <div className="w-full max-w-4xl mx-auto animate-fade-in-up">
      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-coffee-100">
        
        {/* Header Section */}
        <div className="bg-coffee-900 text-white p-8 sm:p-10 relative overflow-hidden">
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-coffee-800 rounded-full opacity-50 blur-3xl"></div>
          <div className="relative z-10">
            <span className="inline-block px-3 py-1 rounded-full bg-coffee-700 text-coffee-100 text-xs font-semibold tracking-wider uppercase mb-3">
              Today's Selection
            </span>
            <h1 className="text-3xl sm:text-5xl font-serif font-bold mb-2 leading-tight">
              {data.beanName}
            </h1>
            <p className="text-coffee-200 text-lg sm:text-xl font-light">
              {data.originCountry} • {data.region} • {data.roastLevel} Roast
            </p>
          </div>
        </div>

        <div className="p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-2 gap-10">
          
          {/* Left Column: Details */}
          <div className="space-y-8">
            <div>
              <h3 className="text-lg font-bold text-coffee-800 mb-3 border-b-2 border-coffee-100 pb-1 inline-block">
                선정 이유
              </h3>
              <p className="text-gray-700 leading-relaxed italic">
                "{data.reasoning}"
              </p>
            </div>

            <div>
              <h3 className="text-lg font-bold text-coffee-800 mb-3 border-b-2 border-coffee-100 pb-1 inline-block">
                테이스팅 노트
              </h3>
              <div className="flex flex-wrap gap-2">
                {data.tastingNotes.map((note, idx) => (
                  <span key={idx} className="px-4 py-2 bg-orange-50 text-orange-800 rounded-full text-sm font-medium border border-orange-100">
                    {note}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-coffee-50 p-6 rounded-xl border border-coffee-100">
              <h3 className="text-lg font-bold text-coffee-800 mb-2 flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path></svg>
                브루잉 팁
              </h3>
              <p className="text-gray-700 text-sm">
                {data.brewingTip}
              </p>
            </div>
          </div>

          {/* Right Column: Chart & Actions */}
          <div className="flex flex-col items-center justify-center">
            <h3 className="text-lg font-bold text-coffee-800 mb-4 self-start border-b-2 border-coffee-100 pb-1">
              플레이버 프로필
            </h3>
            <div className="w-full h-64 sm:h-80 relative">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={chartData}>
                  <PolarGrid stroke="#e0cec7" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#523e38', fontSize: 14 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 5]} tick={false} axisLine={false} />
                  <Radar
                    name="Coffee"
                    dataKey="A"
                    stroke="#816155"
                    strokeWidth={3}
                    fill="#a07f71"
                    fillOpacity={0.6}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
            
            <div className="mt-8 w-full">
              <button
                onClick={onReset}
                className="w-full py-3 bg-white border-2 border-coffee-200 text-coffee-700 font-semibold rounded-xl hover:bg-coffee-50 hover:border-coffee-300 transition-colors"
              >
                다른 조건으로 다시 추천받기
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecommendationResult;