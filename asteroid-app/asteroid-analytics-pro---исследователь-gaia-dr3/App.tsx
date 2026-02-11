
import React, { useState, useMemo } from 'react';
import { 
  ScatterChart, 
  Scatter, 
  XAxis, 
  YAxis, 
  ZAxis, 
  Tooltip, 
  ResponsiveContainer, 
  Cell,
  CartesianGrid 
} from 'recharts';
import { MOCK_ASTEROIDS } from './constants';
import { Asteroid } from './types';
import { MetricCard } from './components/MetricCard';
import AsteroidDetail from './components/AsteroidDetail';

const App: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedAsteroid, setSelectedAsteroid] = useState<Asteroid | null>(null);

  const filteredAsteroids = useMemo(() => {
    return MOCK_ASTEROIDS.filter(a => 
      a.denomination.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.number_mp.includes(searchTerm)
    );
  }, [searchTerm]);

  const stats = useMemo(() => {
    const maxSpectra = Math.max(...MOCK_ASTEROIDS.map(a => a.num_of_spectra));
    const avgSciVal = MOCK_ASTEROIDS.reduce((acc, curr) => acc + curr.sci_value, 0) / MOCK_ASTEROIDS.length;
    return {
      count: MOCK_ASTEROIDS.length,
      maxSpectra,
      avgSciVal: avgSciVal.toFixed(2)
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 selection:bg-indigo-500/30">
      {/* Шапка */}
      <nav className="sticky top-0 z-40 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <span className="text-xl">☄️</span>
          </div>
          <div>
            <h1 className="text-xl font-bold text-white tracking-tight">Gaia Explorer</h1>
            <p className="text-[10px] text-indigo-400 font-bold uppercase tracking-[0.2em]">Аналитика астероидов PRO</p>
          </div>
        </div>

        <div className="relative w-full max-w-md hidden md:block">
          <input 
            type="text" 
            placeholder="Поиск по имени или MPC (напр. Ryba, 643)..." 
            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-12 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <svg className="absolute left-4 top-3.5 w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-xs font-medium text-slate-500 uppercase tracking-widest hidden sm:inline">Версия: Gaia DR3</span>
          <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto p-6 md:p-10 space-y-10">
        {/* Метрики */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <MetricCard 
            label="Всего в базе" 
            value={stats.count} 
            suffix="объектов" 
            color="indigo"
            icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"/></svg>}
          />
          <MetricCard 
            label="Макс. спектров" 
            value={stats.maxSpectra} 
            color="amber"
            icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg>}
          />
          <MetricCard 
            label="Средний науч. вес" 
            value={stats.avgSciVal} 
            suffix="%" 
            color="emerald"
            icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg>}
          />
        </section>

        {/* Мобильный поиск */}
        <div className="md:hidden">
          <input 
            type="text" 
            placeholder="Найти астероид..." 
            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* График */}
        <section className="bg-slate-900/40 border border-slate-800 rounded-3xl p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
            <div>
              <h2 className="text-2xl font-bold text-white">Матрица научного приоритета</h2>
              <p className="text-slate-500 text-sm">Визуализация плотности наблюдений и спектрального разнообразия</p>
            </div>
            <div className="flex items-center gap-4 text-xs font-bold text-slate-400">
              <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-blue-500"></span> Низкий выход</div>
              <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-indigo-500"></span> Средняя цель</div>
              <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-emerald-500"></span> Класс миссии</div>
            </div>
          </div>

          <div className="h-[450px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis 
                  type="number" 
                  dataKey="num_of_obs" 
                  name="Наблюдения" 
                  stroke="#64748b" 
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  label={{ value: 'Наблюдения (Gaia)', position: 'insideBottom', offset: -10, fill: '#475569', fontSize: 10, fontWeight: 'bold' }}
                />
                <YAxis 
                  type="number" 
                  dataKey="num_of_spectra" 
                  name="Спектры" 
                  stroke="#64748b" 
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  label={{ value: 'Кол-во спектров', angle: -90, position: 'insideLeft', offset: 0, fill: '#475569', fontSize: 10, fontWeight: 'bold' }}
                />
                <ZAxis type="number" dataKey="sci_value" range={[50, 400]} name="Научный вес" />
                <Tooltip 
                  cursor={{ strokeDasharray: '3 3' }}
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '12px', padding: '12px' }}
                  itemStyle={{ color: '#94a3b8' }}
                  formatter={(value: any, name: string) => [value, name]}
                />
                <Scatter 
                  name="Астероиды" 
                  data={filteredAsteroids} 
                  onClick={(data) => setSelectedAsteroid(data)}
                  className="cursor-pointer"
                >
                  {filteredAsteroids.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={entry.sci_value > 12 ? '#10b981' : entry.sci_value > 5 ? '#6366f1' : '#3b82f6'} 
                      stroke="#ffffff20"
                      strokeWidth={1}
                    />
                  ))}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* Список */}
        <section>
          <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <svg className="w-6 h-6 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 10h16M4 14h16M4 18h16"/></svg>
            Список объектов
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredAsteroids.map(asteroid => (
              <button
                key={asteroid.id}
                onClick={() => setSelectedAsteroid(asteroid)}
                className="group flex items-center justify-between p-4 bg-slate-900/40 border border-slate-800 rounded-2xl hover:bg-slate-800/60 hover:border-slate-600 transition-all text-left"
              >
                <div>
                  <h4 className="font-bold text-white group-hover:text-indigo-400 transition-colors">{asteroid.denomination}</h4>
                  <p className="text-xs text-slate-500 mono">MPC: {asteroid.number_mp}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-slate-300">{asteroid.sci_value}%</p>
                  <p className="text-[10px] text-slate-600 font-bold uppercase">Науч. вес</p>
                </div>
              </button>
            ))}
          </div>
        </section>
      </main>

      {/* Футер */}
      <footer className="border-t border-slate-900 bg-black/20 py-10 px-6 mt-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="text-xs text-slate-600 font-bold uppercase tracking-widest">Научный партнер</div>
            <div className="px-3 py-1 bg-slate-800/50 rounded text-xs text-slate-500 italic">Gaia Data Release 3</div>
          </div>
          <p className="text-slate-600 text-sm">© 2024 Gaia Asteroid Analytics. Данные из архивов ESA Gaia DR3.</p>
        </div>
      </footer>

      {/* Модальное окно */}
      {selectedAsteroid && (
        <AsteroidDetail 
          asteroid={selectedAsteroid} 
          onClose={() => setSelectedAsteroid(null)} 
        />
      )}
    </div>
  );
};

export default App;
