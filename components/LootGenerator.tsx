
import React, { useState } from 'react';
import { LootSource, LootItem } from '../types';
import { LOOT_SOURCES, RARITY_COLORS } from '../constants';
import { generateLootItems } from '../services/geminiService';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface LootGeneratorProps {
  seed: number;
}

const LootGenerator: React.FC<LootGeneratorProps> = ({ seed }) => {
  const [source, setSource] = useState<LootSource>('Common Chest');
  const [count, setCount] = useState<number>(5);
  const [items, setItems] = useState<LootItem[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const generated = await generateLootItems(source, count, seed);
      setItems(generated);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const rarityOrder = ['Common', 'Uncommon', 'Rare', 'Exotic', 'Legendary'];
  const rarityStats = items.reduce((acc: any, item) => {
    acc[item.rarity] = (acc[item.rarity] || 0) + 1;
    return acc;
  }, {});

  const chartData = rarityOrder
    .filter(r => rarityStats[r] !== undefined)
    .map(rarity => ({
      name: rarity,
      count: rarityStats[rarity],
      color: RARITY_COLORS[rarity] || '#ccc'
    }));

  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="bg-parchment p-6 rounded-xl shadow-2xl flex flex-col md:flex-row gap-6 items-end">
        <div className="flex-1 w-full">
          <label className="block text-amber-500 text-xs font-bold uppercase mb-2 tracking-widest">
            Select Loot Source
          </label>
          <div className="relative">
            <select
              value={source}
              onChange={(e) => setSource(e.target.value as LootSource)}
              className="w-full bg-stone-900 border border-stone-700 text-stone-200 rounded-lg px-4 py-3 appearance-none focus:outline-none focus:ring-2 focus:ring-amber-500/50"
            >
              {LOOT_SOURCES.map((s) => (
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
            Quantity: {count}
          </label>
          <input
            type="range"
            min="1"
            max="30"
            value={count}
            onChange={(e) => setCount(parseInt(e.target.value))}
            className="w-full h-2 bg-stone-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
          />
          <div className="flex justify-between text-[10px] text-stone-500 mt-1">
            <span>Scanty (1)</span>
            <span>Legendary Loot (30)</span>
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
            <i className="fas fa-sparkles mr-2"></i>
          )}
          Generate Loot
        </button>
      </div>

      {loading && (
        <div className="text-center py-20">
          <div className="inline-block relative">
            <div className="w-16 h-16 border-4 border-amber-500/20 border-t-amber-500 rounded-full animate-spin"></div>
            <i className="fas fa-coins absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-amber-500"></i>
          </div>
          <p className="mt-4 text-stone-400 font-fantasy">Ransacking the area...</p>
        </div>
      )}

      {!loading && items.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-2xl font-fantasy text-amber-500 flex items-center">
              <i className="fas fa-scroll mr-3"></i>
              Found Items
            </h2>
            <div className="bg-parchment rounded-xl overflow-hidden border border-stone-800">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-stone-800/50 text-stone-400 text-xs uppercase tracking-wider">
                    <tr>
                      <th className="px-6 py-4">Item Name</th>
                      <th className="px-6 py-4">Rarity / Type</th>
                      <th className="px-6 py-4">Value</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-800">
                    {items.map((item, idx) => (
                      <tr key={idx} className={`hover:bg-amber-900/5 transition-colors group ${item.isCursed ? 'border-l-4 border-red-600' : ''}`}>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <div className={`font-semibold transition-colors ${RARITY_COLORS[item.rarity] || 'text-stone-200'} group-hover:text-amber-400`}>
                              {item.name}
                            </div>
                            {item.isCursed && (
                              <span className="bg-red-900/40 text-red-500 text-[8px] font-bold px-1.5 py-0.5 rounded border border-red-700/50 uppercase tracking-tighter">
                                <i className="fas fa-skull mr-1"></i>
                                Cursed
                              </span>
                            )}
                          </div>
                          <div className="text-sm text-stone-500 mt-1 whitespace-pre-wrap">
                            {item.description}
                          </div>
                          {item.isCursed && item.curseDescription && (
                             <div className="mt-2 p-2 bg-red-900/10 border border-red-900/20 rounded text-xs text-red-400 italic">
                               <i className="fas fa-triangle-exclamation mr-1"></i>
                               {item.curseDescription}
                             </div>
                          )}
                        </td>
                        <td className="px-6 py-4">
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded bg-stone-900/50 border border-stone-700/50 ${RARITY_COLORS[item.rarity]}`}>
                            {item.rarity}
                          </span>
                          <div className="text-[10px] text-stone-600 mt-1 uppercase tracking-tighter">
                            {item.type}
                          </div>
                        </td>
                        <td className="px-6 py-4 text-amber-500/80 font-mono text-sm whitespace-nowrap">
                          {item.estimatedValue}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-parchment p-6 rounded-xl border border-stone-800">
              <h3 className="text-lg font-fantasy text-amber-500 mb-4 flex items-center">
                <i className="fas fa-chart-simple mr-2"></i>
                Rarity Distribution
              </h3>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} layout="vertical">
                    <XAxis type="number" hide />
                    <YAxis dataKey="name" type="category" width={85} tick={{ fill: '#a8a29e', fontSize: 11 }} />
                    <Tooltip 
                      cursor={{fill: 'rgba(217, 119, 6, 0.05)'}}
                      contentStyle={{backgroundColor: '#1c1917', border: '1px solid #44403c', borderRadius: '8px', color: '#e7e5e4'}}
                    />
                    <Bar dataKey="count" radius={[0, 4, 4, 0]}>
                      {chartData.map((entry, index) => {
                        let hex = '#d97706'; 
                        if (entry.name === 'Common') hex = '#a8a29e';
                        if (entry.name === 'Uncommon') hex = '#4ade80';
                        if (entry.name === 'Rare') hex = '#60a5fa';
                        if (entry.name === 'Exotic') hex = '#c084fc';
                        if (entry.name === 'Legendary') hex = '#fb923c';
                        return <Cell key={`cell-${index}`} fill={hex} />;
                      })}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-amber-900/10 p-6 rounded-xl border border-amber-900/30 text-stone-400 text-sm">
              <h4 className="font-bold text-amber-600 uppercase text-xs mb-2">Looting Note</h4>
              <p>Rarity weights are heavily influenced by the source. Mundane piles yield Common goods, while Royal vaults harbor Legendaries. Beware of cursed items in ancient ruins!</p>
            </div>
          </div>
        </div>
      )}

      {!loading && items.length === 0 && (
        <div className="text-center py-20 bg-stone-900/20 rounded-2xl border border-dashed border-stone-800">
          <i className="fas fa-sack-xmark text-stone-700 text-5xl mb-4"></i>
          <p className="text-stone-500 italic">"The area has been picked clean."</p>
        </div>
      )}
    </div>
  );
};

export default LootGenerator;
