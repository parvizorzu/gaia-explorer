
import React, { useState, useEffect } from 'react';
import { Asteroid, AnalysisBrief } from '../types';
import { getScientificBriefing } from '../services/geminiService';

interface AsteroidDetailProps {
  asteroid: Asteroid;
  onClose: () => void;
}

const AsteroidDetail: React.FC<AsteroidDetailProps> = ({ asteroid, onClose }) => {
  const [brief, setBrief] = useState<AnalysisBrief | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchBrief = async () => {
      setLoading(true);
      const data = await getScientificBriefing(asteroid);
      setBrief(data);
      setLoading(false);
    };
    fetchBrief();
  }, [asteroid]);

  const nasaUrl = `https://ssd.jpl.nasa.gov/tools/sbdb_lookup.html#/?sstr=${asteroid.number_mp}&view=VOP`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="bg-slate-950 border border-slate-800 rounded-3xl w-full max-w-5xl max-h-[90vh] overflow-y-auto shadow-2xl relative">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 text-slate-400 hover:text-white transition-colors"
          aria-label="Закрыть"
        >
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/></svg>
        </button>

        <div className="p-8 lg:p-12">
          <header className="mb-8">
            <h2 className="text-4xl font-extrabold text-white mb-2">{asteroid.denomination}</h2>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-slate-800 rounded-full text-slate-300 text-sm mono">MPC {asteroid.number_mp}</span>
              {asteroid.num_of_obs > 1000 && (
                <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full text-sm font-semibold">
                  ✅ Точная орбита
                </span>
              )}
              {asteroid.num_of_spectra > 50 && (
                <span className="px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 rounded-full text-sm font-semibold">
                  💎 Спектральный эталон
                </span>
              )}
              {asteroid.sci_value > 10 && (
                <span className="px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 rounded-full text-sm font-semibold">
                  🚀 Приоритет миссии
                </span>
              )}
            </div>
          </header>

          <div className="grid lg:grid-cols-2 gap-12">
            <section className="space-y-8">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl">
                  <p className="text-slate-500 text-xs uppercase font-bold tracking-widest mb-1">Наблюдения</p>
                  <p className="text-2xl font-bold mono">{asteroid.num_of_obs}</p>
                </div>
                <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl">
                  <p className="text-slate-500 text-xs uppercase font-bold tracking-widest mb-1">Кол-во спектров</p>
                  <p className="text-2xl font-bold mono">{asteroid.num_of_spectra}</p>
                </div>
                <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl">
                  <p className="text-slate-500 text-xs uppercase font-bold tracking-widest mb-1">Научный вес</p>
                  <p className="text-2xl font-bold mono text-blue-400">{asteroid.sci_value}%</p>
                </div>
                <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl">
                  <p className="text-slate-500 text-xs uppercase font-bold tracking-widest mb-1">Период орбиты</p>
                  <p className="text-2xl font-bold mono">{asteroid.orbital_period || '—'} <span className="text-xs text-slate-600">лет</span></p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <svg className="w-6 h-6 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
                  Научный отчет Gemini AI
                </h3>
                {loading ? (
                  <div className="animate-pulse space-y-4">
                    <div className="h-4 bg-slate-800 rounded w-3/4"></div>
                    <div className="h-4 bg-slate-800 rounded w-5/6"></div>
                    <div className="h-4 bg-slate-800 rounded w-2/3"></div>
                  </div>
                ) : brief && (
                  <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl space-y-4">
                    <p className="text-slate-300 leading-relaxed italic">"{brief.summary}"</p>
                    <div>
                      <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">Потенциал для миссий</h4>
                      <p className="text-slate-300">{brief.mission_relevance}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">Рекомендация</h4>
                      <p className="text-indigo-400 font-medium">{brief.suggested_action}</p>
                    </div>
                  </div>
                )}
              </div>

              <a 
                href={nasaUrl} 
                target="_blank" 
                rel="noreferrer"
                className="block w-full text-center py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-2xl transition-all shadow-lg shadow-blue-900/40"
              >
                Открыть в базе NASA JPL ↗️
              </a>
            </section>

            <section>
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <svg className="w-6 h-6 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"/></svg>
                Визуализация орбиты
              </h3>
              <div className="aspect-square bg-slate-900 rounded-3xl border border-slate-800 overflow-hidden relative group">
                <iframe 
                    src={nasaUrl} 
                    width="100%" 
                    height="100%" 
                    className="border-none grayscale-[0.5] contrast-[1.2] group-hover:grayscale-0 transition-all"
                    title="Орбита NASA"
                />
                <div className="absolute bottom-4 left-4 right-4 bg-black/60 backdrop-blur-md p-3 rounded-xl border border-white/5 text-xs text-slate-400">
                  Интерактивный 3D-просмотр орбиты от NASA JPL. Требуется современный браузер.
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AsteroidDetail;
