
import React, { useState } from 'react';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: 'loot' | 'shop' | 'magic' | 'potions' | 'wild';
  onTabChange: (tab: 'loot' | 'shop' | 'magic' | 'potions' | 'wild') => void;
  seed: number;
  onSeedChange: (newSeed: number) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, onTabChange, seed, onSeedChange }) => {
  const [isEditingSeed, setIsEditingSeed] = useState(false);
  const [editValue, setEditValue] = useState(seed.toString());

  const handleSeedSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const val = parseInt(editValue);
    if (!isNaN(val)) {
      onSeedChange(val);
    }
    setIsEditingSeed(false);
  };

  const handleRandomSeed = () => {
    const newVal = Math.floor(Math.random() * 1000000);
    setEditValue(newVal.toString());
    onSeedChange(newVal);
  };

  return (
    <div className="min-h-screen flex flex-col max-w-6xl mx-auto px-4 py-8 relative">
      <header className="mb-8 text-center relative">
        <h1 className="text-4xl md:text-6xl font-fantasy font-bold text-amber-500 mb-2 tracking-widest uppercase">
          LootGen
        </h1>
        <p className="text-stone-400 italic">"You know what to do."</p>
      </header>

      <nav className="flex justify-center mb-10 flex-wrap gap-2">
        <button
          onClick={() => onTabChange('loot')}
          className={`px-6 md:px-8 py-3 rounded-t-lg transition-all duration-300 font-semibold border-b-2 whitespace-nowrap flex items-center ${
            activeTab === 'loot'
              ? 'bg-amber-900/30 text-amber-500 border-amber-500'
              : 'bg-transparent text-stone-500 border-transparent hover:text-stone-300'
          }`}
        >
          <i className="fas fa-sack-dollar mr-2"></i>
          Loot Generator
        </button>
        <button
          onClick={() => onTabChange('shop')}
          className={`px-6 md:px-8 py-3 rounded-t-lg transition-all duration-300 font-semibold border-b-2 whitespace-nowrap flex items-center ${
            activeTab === 'shop'
              ? 'bg-amber-900/30 text-amber-500 border-amber-500'
              : 'bg-transparent text-stone-500 border-transparent hover:text-stone-300'
          }`}
        >
          <i className="fas fa-shop mr-2"></i>
          Shop Inventory
        </button>
        <button
          onClick={() => onTabChange('magic')}
          className={`px-6 md:px-8 py-3 rounded-t-lg transition-all duration-300 font-semibold border-b-2 whitespace-nowrap flex items-center ${
            activeTab === 'magic'
              ? 'bg-amber-900/30 text-amber-500 border-amber-500'
              : 'bg-transparent text-stone-500 border-transparent hover:text-stone-300'
          }`}
        >
          <i className="fas fa-hat-wizard mr-2"></i>
          Powerful Magic
        </button>
        <button
          onClick={() => onTabChange('potions')}
          className={`px-6 md:px-8 py-3 rounded-t-lg transition-all duration-300 font-semibold border-b-2 whitespace-nowrap flex items-center ${
            activeTab === 'potions'
              ? 'bg-amber-900/30 text-amber-500 border-amber-500'
              : 'bg-transparent text-stone-500 border-transparent hover:text-stone-300'
          }`}
        >
          <i className="fas fa-flask-vial mr-2"></i>
          Potions
        </button>
        <button
          onClick={() => onTabChange('wild')}
          className={`px-6 md:px-8 py-3 rounded-t-lg transition-all duration-300 font-semibold border-b-2 whitespace-nowrap flex items-center ${
            activeTab === 'wild'
              ? 'bg-fuchsia-900/30 text-fuchsia-400 border-fuchsia-500'
              : 'bg-transparent text-stone-500 border-transparent hover:text-stone-300'
          }`}
        >
          <i className="fas fa-wand-magic-sparkles mr-2"></i>
          Wild Magic
        </button>
      </nav>

      <main className="flex-grow pb-16">
        {children}
      </main>

      <footer className="mt-16 py-8 border-t border-stone-800 text-center text-stone-600 text-sm">
        <p>© 2025 LootGen</p>
        <p className="mt-1">Created by Michael Huff, 2025</p>
        <p className="mt-1">For tabletop fantasy roleplay systems</p>
      </footer>

      {/* Floating Seed Display */}
      <div className="fixed bottom-4 right-4 z-50">
        {isEditingSeed ? (
          <form 
            onSubmit={handleSeedSubmit}
            className="bg-stone-900 border border-amber-500/50 p-2 rounded-lg shadow-2xl flex items-center gap-2 animate-fadeIn"
          >
            <input
              type="text"
              autoFocus
              value={editValue}
              onChange={(e) => setEditValue(e.target.value.replace(/\D/g, ''))}
              className="bg-stone-800 text-amber-400 text-xs font-mono w-24 px-2 py-1 outline-none rounded border border-stone-700"
              placeholder="Seed #"
            />
            <button type="submit" className="text-amber-500 hover:text-amber-400">
              <i className="fas fa-check"></i>
            </button>
            <button 
              type="button" 
              onClick={handleRandomSeed}
              className="text-stone-500 hover:text-stone-400"
              title="Randomize"
            >
              <i className="fas fa-dice"></i>
            </button>
            <button 
              type="button" 
              onClick={() => setIsEditingSeed(false)}
              className="text-stone-600 hover:text-stone-500"
            >
              <i className="fas fa-xmark"></i>
            </button>
          </form>
        ) : (
          <button 
            onClick={() => setIsEditingSeed(true)}
            className="bg-stone-900/80 backdrop-blur-md border border-stone-800 hover:border-amber-500/50 px-3 py-1.5 rounded-full text-[10px] font-mono text-stone-500 hover:text-amber-500 transition-all flex items-center gap-2 shadow-lg group"
          >
            <i className="fas fa-key text-[8px] group-hover:rotate-12 transition-transform"></i>
            SEED: <span className="text-stone-300">{seed}</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default Layout;
