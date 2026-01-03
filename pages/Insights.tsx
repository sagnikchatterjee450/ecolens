
import React, { useState, useEffect } from 'react';
import { useActivities } from '../context/ActivityContext';
import { getLocalInsights } from '../services/insightEngine';

const Insights: React.FC = () => {
  const { activities, stats } = useActivities();
  const [insights, setInsights] = useState<any>(null);

  useEffect(() => {
    // Pass the current score to get context-aware mantras
    const data = getLocalInsights(activities, stats.currentScore);
    setInsights(data);
  }, [activities, stats.currentScore]);

  if (activities.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-center max-w-md mx-auto space-y-6 animate-fade-in">
        <div className="text-6xl grayscale opacity-30">🤖</div>
        <h2 className="text-2xl font-bold text-slate-900">Analysis needs data</h2>
        <p className="text-slate-500">Log some activities like your commute or electricity use to unlock personalized guidance and your sustainability mantra.</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-4xl mx-auto animate-fade-in">
      <header className="text-center">
        <div className="inline-block p-4 bg-emerald-100 text-emerald-700 rounded-3xl mb-4 text-3xl shadow-lg shadow-emerald-50">🌱</div>
        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Eco Guidance</h2>
        <p className="text-slate-500 mt-2">Personalized strategy computed locally from your activity patterns.</p>
      </header>

      {insights && (
        <div className="space-y-6">
          <section className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm ring-1 ring-slate-100">
            <h4 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Pattern Analysis
            </h4>
            <p className="text-slate-600 leading-relaxed italic border-l-4 border-emerald-500 pl-6 py-2 bg-slate-50 rounded-r-xl">
              "{insights.analysis}"
            </p>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {insights.recommendations.map((rec: any, idx: number) => (
              <div key={idx} className="bg-white p-6 rounded-[32px] border border-slate-200 shadow-sm hover:shadow-md transition-all group flex flex-col justify-between hover:-translate-y-1">
                <div>
                  <div className={`w-max px-3 py-1 rounded-lg mb-4 font-black text-[10px] uppercase tracking-widest ${
                    rec.impact === 'High' ? 'bg-rose-50 text-rose-600' : 
                    rec.impact === 'Medium' ? 'bg-amber-50 text-amber-600' : 'bg-blue-50 text-blue-600'
                  }`}>
                    {rec.impact} Impact
                  </div>
                  <h5 className="font-bold text-slate-900 mb-2 group-hover:text-emerald-600 transition-colors">{rec.title}</h5>
                  <p className="text-sm text-slate-500 mb-4 leading-relaxed">{rec.description}</p>
                </div>
                <div className="pt-4 border-t border-slate-50 flex items-center justify-between mt-auto">
                   <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Potential Saving</span>
                   <span className="text-sm font-black text-emerald-600">-{parseFloat(rec.reductionValue).toLocaleString()} kg CO2e</span>
                </div>
              </div>
            ))}
          </section>

          <div className="bg-slate-900 p-10 rounded-[48px] text-white shadow-xl relative overflow-hidden group">
            <div className="relative z-10 max-w-2xl">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-emerald-400 text-xl">✨</span>
                <h4 className="text-2xl font-bold uppercase tracking-tight">Sustainability Mantra</h4>
              </div>
              <p className="text-slate-300 text-xl font-medium leading-relaxed italic">
                "{insights.motivationalTip}"
              </p>
            </div>
            <div className="absolute -top-10 -right-10 text-[200px] opacity-10 rotate-12 group-hover:rotate-45 transition-transform duration-1000 select-none">🌿</div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Insights;
