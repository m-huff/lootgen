
import React, { useState } from 'react';
import { PotionSource, LootItem } from '../types';
import { POTION_SOURCES, RARITY_COLORS } from '../constants';
import { generatePotions } from '../services/geminiService';

interface PotionGeneratorProps {
  seed: number;
}

const PotionGenerator: React.FC<PotionGeneratorProps> = ({ seed }) => {
  const [source, setSource] = useState<PotionSource>("Alchemist's Laboratory");
  const [count, setCount] = useState<number>(5);
  const [items, setItems] = useState<LootItem[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const generated = await generatePotions(source, count, seed);
      setItems(generated);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="bg-parchment p-6 rounded-xl shadow-2xl flex flex-col md:flex-row gap-6 items-end">
        <div className="flex-1 w-full">
          <label className="block text-amber-500 text-xs font-bold uppercase mb-2 tracking-widest">
            Concoction Source
          </label>
          <div className="relative">
            <select
              value={source}
              onChange={(e) => setSource(e.target.value as PotionSource)}
              className="w-full bg-stone-900 border border-stone-700 text-stone-200 rounded-lg px-4 py-3 appearance-none focus:outline-none focus:ring-2 focus:ring-amber-500/50"
            >
              {POTION_SOURCES.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none text-stone-500">
              <i className="fas fa-chevron-down"></i>
            </div>
          </div>
        </div>

        <div className="w-full md:w-64">
          <label className="block text-amber-500 text-xs font-bold uppercase mb-2 tracking-widest">
            Vials to Brew: {count}
          </label>
          <input
            type="range"
            min="1"
            max="15"
            value={count}
            onChange={(e) => setCount(parseInt(e.target.value))}
            className="w-full h-2 bg-stone-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
          />
          <div className="flex justify-between text-[10px] text-stone-500 mt-1">
            <span>Dose (1)</span>
            <span>Batch (15)</span>
          </div>
        </div>

        <button
          onClick={handleGenerate}
          disabled={loading}
          className="w-full md:w-auto bg-amber-600 hover:bg-amber-500 text-stone-900 font-bold py-3 px-10 rounded-lg transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
        >
          {loading ? (
            <i className="fas fa-circle-notch fa-spin mr-2"></i>
          ) : (
            <i className="fas fa-flask-round-potion mr-2"></i>
          )}
          Brew Potions
        </button>
      </div>

      {loading && (
        <div className="text-center py-20">
          <div className="inline-block relative">
            <div className="w-16 h-16 border-4 border-amber-500/20 border-t-amber-500 rounded-full animate-spin"></div>
            <i className="fas fa-vial-circle-check absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-amber-500"></i>
          </div>
          <p className="mt-4 text-stone-400 font-fantasy">Distilling alchemical essences...</p>
        </div>
      )}

      {!loading && items.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, idx) => (
            <div 
              key={idx} 
              className="bg-parchment p-6 rounded-xl border border-stone-800 hover:border-amber-900/50 transition-all hover:shadow-xl group relative overflow-hidden flex flex-col"
            >
              <div className="absolute top-0 right-0 p-4 text-amber-600/5 group-hover:text-amber-600/10 transition-colors pointer-events-none">
                <i className="fas fa-flask-vial text-7xl rotate-12"></i>
              </div>
              
              <div className="flex justify-between items-start mb-3">
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded bg-stone-900 border border-stone-700 ${RARITY_COLORS[item.rarity]}`}>
                  {item.rarity}
                </span>
                <span className="text-amber-500/80 font-mono text-xs">
                  {item.estimatedValue}
                </span>
              </div>

              <h3 className="text-xl font-fantasy font-bold text-stone-100 mb-2 group-hover:text-amber-400 transition-colors">
                {item.name}
              </h3>
              
              <div className="text-stone-400 text-sm leading-relaxed mb-4 flex-grow italic">
                {item.description}
              </div>

              <div className="flex items-center text-[9px] text-stone-500 uppercase tracking-widest border-t border-stone-800 pt-3">
                <i className="fas fa-vial mr-2 text-amber-900"></i>
                Category: {item.type}
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && items.length === 0 && (
        <div className="text-center py-20 bg-stone-900/20 rounded-2xl border border-dashed border-stone-800">
          <i className="fas fa-flask text-stone-700 text-5xl mb-4"></i>
          <p className="text-stone-500 italic">"The alembic is cold."</p>
        </div>
      )}
    </div>
  );
};

export default PotionGenerator;
