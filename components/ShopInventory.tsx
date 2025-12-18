
import React, { useState } from 'react';
import { ShopType, ShopItem } from '../types';
import { SHOP_TYPES } from '../constants';
import { generateShopInventory } from '../services/geminiService';

interface ShopInventoryProps {
  seed: number;
}

const ShopInventory: React.FC<ShopInventoryProps> = ({ seed }) => {
  const [shopType, setShopType] = useState<ShopType>('General Store');
  const [count, setCount] = useState<number>(10);
  const [items, setItems] = useState<ShopItem[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const generated = await generateShopInventory(shopType, count, seed);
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
            Establishment Type
          </label>
          <div className="relative">
            <select
              value={shopType}
              onChange={(e) => setShopType(e.target.value as ShopType)}
              className="w-full bg-stone-900 border border-stone-700 text-stone-200 rounded-lg px-4 py-3 appearance-none focus:outline-none focus:ring-2 focus:ring-amber-500/50"
            >
              {SHOP_TYPES.map((s) => (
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
            Stock Size: {count}
          </label>
          <input
            type="range"
            min="5"
            max="30"
            step="5"
            value={count}
            onChange={(e) => setCount(parseInt(e.target.value))}
            className="w-full h-2 bg-stone-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
          />
          <div className="flex justify-between text-[10px] text-stone-500 mt-1">
            <span>Boutique (5)</span>
            <span>Grand Warehouse (30)</span>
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
            <i className="fas fa-cash-register mr-2"></i>
          )}
          Open Shop
        </button>
      </div>

      {loading && (
        <div className="text-center py-20">
          <div className="inline-block relative">
            <div className="w-16 h-16 border-4 border-amber-500/20 border-t-amber-500 rounded-full animate-spin"></div>
            <i className="fas fa-door-open absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-amber-500"></i>
          </div>
          <p className="mt-4 text-stone-400 font-fantasy">Stocking shelves...</p>
        </div>
      )}

      {!loading && items.length > 0 && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-fantasy text-amber-500 flex items-center">
              <i className="fas fa-store mr-3"></i>
              {shopType} Inventory
            </h2>
            <span className="text-xs text-stone-500 uppercase tracking-widest">
              {items.length} items available
            </span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item, idx) => (
              <div 
                key={idx} 
                className="bg-parchment p-5 rounded-xl border border-stone-800 hover:border-amber-900/50 transition-all hover:shadow-xl group relative overflow-hidden flex flex-col"
              >
                <div className="absolute top-0 right-0 p-3 text-amber-600/10 group-hover:text-amber-600/30 transition-colors pointer-events-none">
                  <i className="fas fa-tag text-4xl rotate-12"></i>
                </div>
                
                <div className="flex justify-between items-start mb-2">
                  <span className="text-[10px] text-stone-500 uppercase tracking-widest font-bold px-2 py-0.5 bg-stone-900 rounded">
                    {item.category}
                  </span>
                  <span className="text-amber-500 font-bold font-mono">
                    {item.price}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-stone-100 mb-2 group-hover:text-amber-400 transition-colors">
                  {item.name}
                </h3>
                
                <p className="text-sm text-stone-500 leading-relaxed mb-4 flex-grow">
                  {item.description}
                </p>

                <div className="flex items-center text-xs text-amber-600/80 font-bold uppercase tracking-tighter mt-auto">
                  <i className="fas fa-check-circle mr-1"></i>
                  In Stock
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {!loading && items.length === 0 && (
        <div className="text-center py-20 bg-stone-900/20 rounded-2xl border border-dashed border-stone-800">
          <i className="fas fa-door-closed text-stone-700 text-5xl mb-4"></i>
          <p className="text-stone-500 italic">"Closed for the hour."</p>
        </div>
      )}
    </div>
  );
};

export default ShopInventory;
