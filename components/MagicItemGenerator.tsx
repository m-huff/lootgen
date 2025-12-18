
import React, { useState } from 'react';
import { MagicItemType, LootItem } from '../types';
import { MAGIC_ITEM_TYPES, RARITY_COLORS } from '../constants';
import { generatePowerfulMagic } from '../services/geminiService';

interface MagicItemGeneratorProps {
  seed: number;
}

const MagicItemGenerator: React.FC<MagicItemGeneratorProps> = ({ seed }) => {
  const [type, setType] = useState<MagicItemType>('Martial Weapons');
  const [count, setCount] = useState<number>(3);
  const [items, setItems] = useState<LootItem[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const generated = await generatePowerfulMagic(type, count, seed);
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
            Artifact Type
          </label>
          <div className="relative">
            <select
              value={type}
              onChange={(e) => setType(e.target.value as MagicItemType)}
              className="w-full bg-stone-900 border border-stone-700 text-stone-200 rounded-lg px-4 py-3 appearance-none focus:outline-none focus:ring-2 focus:ring-amber-500/50"
            >
              {MAGIC_ITEM_TYPES.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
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
            Quantity: {count}
          </label>
          <input
            type="range"
            min="1"
            max="10"
            value={count}
            onChange={(e) => setCount(parseInt(e.target.value))}
            className="w-full h-2 bg-stone-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
          />
          <div className="flex justify-between text-[10px] text-stone-500 mt-1">
            <span>Lone Discovery (1)</span>
            <span>Vault Cache (10)</span>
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
            <i className="fas fa-wand-sparkles mr-2"></i>
          )}
          Invoke Magic
        </button>
      </div>

      {loading && (
        <div className="text-center py-20">
          <div className="inline-block relative">
            <div className="w-16 h-16 border-4 border-amber-500/20 border-t-amber-500 rounded-full animate-spin"></div>
            <i className="fas fa-sparkles absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-amber-500"></i>
          </div>
          <p className="mt-4 text-stone-400 font-fantasy">Manifesting enchantments...</p>
        </div>
      )}

      {!loading && items.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {items.map((item, idx) => (
            <div 
              key={idx} 
              className={`bg-parchment p-8 rounded-xl border transition-all hover:shadow-2xl group relative overflow-hidden flex flex-col ${item.isCursed ? 'border-red-900/50 hover:border-red-600 shadow-[inset_0_0_20px_rgba(127,29,29,0.1)]' : 'border-stone-800 hover:border-amber-900/50'}`}
            >
              <div className={`absolute top-0 right-0 p-6 text-8xl pointer-events-none transition-colors ${item.isCursed ? 'text-red-600/5 group-hover:text-red-600/10' : 'text-amber-600/5 group-hover:text-amber-600/10'}`}>
                <i className={`fas ${item.isCursed ? 'fa-skull-crossbones' : 'fa-star-of-david'}`}></i>
              </div>
              
              <div className="flex justify-between items-start mb-4 relative z-10">
                <div className="flex flex-col gap-2">
                  <span className={`text-xs font-bold px-3 py-1 rounded-full bg-stone-900 border border-stone-700 inline-block w-fit ${RARITY_COLORS[item.rarity]}`}>
                    {item.rarity}
                  </span>
                  {item.isCursed && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-red-900 text-red-100 border border-red-700 uppercase tracking-[0.2em] shadow-lg animate-pulse">
                      Cursed
                    </span>
                  )}
                </div>
                <span className="text-amber-500/80 font-mono text-xs uppercase tracking-widest bg-stone-900/50 px-2 py-1 rounded">
                  {item.estimatedValue}
                </span>
              </div>

              <h3 className={`text-2xl font-fantasy font-bold mb-4 transition-colors relative z-10 ${item.isCursed ? 'text-red-400 group-hover:text-red-300' : 'text-stone-100 group-hover:text-amber-400'}`}>
                {item.name}
              </h3>
              
              <div className={`leading-relaxed mb-6 flex-grow whitespace-pre-wrap relative z-10 ${item.isCursed ? 'text-red-200/80' : 'text-stone-400'}`}>
                {item.description}
              </div>

              {item.isCursed && item.curseDescription && (
                <div className="mb-6 p-4 bg-red-950/30 border border-red-900/50 rounded-lg relative z-10">
                  <h4 className="text-[10px] font-bold text-red-500 uppercase tracking-widest mb-2 flex items-center">
                    <i className="fas fa-skull mr-2"></i>
                    The Curse
                  </h4>
                  <p className="text-sm text-red-300 italic leading-relaxed">
                    {item.curseDescription}
                  </p>
                </div>
              )}

              <div className="flex items-center text-[10px] text-stone-500 uppercase tracking-[0.2em] border-t border-stone-800 pt-4 relative z-10">
                <i className={`fas fa-fingerprint mr-2 ${item.isCursed ? 'text-red-900' : 'text-amber-900'}`}></i>
                Unique Archetype: {item.type}
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && items.length === 0 && (
        <div className="text-center py-20 bg-stone-900/20 rounded-2xl border border-dashed border-stone-800">
          <i className="fas fa-moon text-stone-700 text-5xl mb-4"></i>
          <p className="text-stone-500 italic">"The arcane currents are quiet for now."</p>
        </div>
      )}
    </div>
  );
};

export default MagicItemGenerator;
