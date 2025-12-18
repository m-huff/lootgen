
import React, { useState } from 'react';
import { generateWildMagic } from '../services/geminiService';

interface WildMagicEffect {
  name: string;
  description: string;
  intensity: string;
}

interface WildMagicGeneratorProps {
  seed: number;
}

const WildMagicGenerator: React.FC<WildMagicGeneratorProps> = ({ seed }) => {
  const [roll, setRoll] = useState<number | null>(null);
  const [effects, setEffects] = useState<WildMagicEffect[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [isRolling, setIsRolling] = useState<boolean>(false);

  const handleSurge = async () => {
    setIsRolling(true);
    setLoading(true);
    
    // Simulate d100 roll animation
    let currentRoll = 0;
    const interval = setInterval(() => {
      setRoll(Math.floor(Math.random() * 100) + 1);
    }, 50);

    setTimeout(async () => {
      clearInterval(interval);
      const finalRoll = Math.floor(Math.random() * 100) + 1;
      setRoll(finalRoll);
      setIsRolling(false);

      try {
        const generatedEffects = await generateWildMagic(finalRoll, seed);
        setEffects(generatedEffects);
      } catch (error) {
        console.error("Wild magic surge failed", error);
      } finally {
        setLoading(false);
      }
    }, 1000);
  };

  const getRollColor = (r: number) => {
    if (r <= 20) return 'text-red-500';
    if (r >= 81) return 'text-green-400';
    return 'text-fuchsia-400';
  };

  const getRollDescription = (r: number) => {
    if (r <= 20) return 'The weave unravels dangerously...';
    if (r >= 81) return 'A miraculous convergence of energy!';
    return 'The magic warps and twists unpredictably.';
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="bg-parchment p-10 rounded-2xl shadow-2xl border border-fuchsia-900/30 flex flex-col items-center text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-fuchsia-500 to-transparent opacity-50"></div>
        
        <h2 className="text-3xl font-fantasy font-bold text-fuchsia-400 mb-6 uppercase tracking-[0.2em]">
          Wild Magic Surge
        </h2>

        <div className="flex flex-col items-center gap-6">
          <div className="relative group">
            <div className={`text-8xl font-bold font-mono transition-all duration-300 ${isRolling ? 'scale-110 blur-[1px]' : 'scale-100'} ${roll ? getRollColor(roll) : 'text-stone-700'}`}>
              {roll || '00'}
            </div>
            {!isRolling && roll && (
               <div className="absolute -top-4 -right-8 bg-stone-900 border border-stone-700 px-2 py-1 rounded text-[10px] uppercase font-bold text-stone-500">
                d100
               </div>
            )}
          </div>

          <div className="h-6 text-stone-400 italic text-sm">
            {roll && !isRolling ? getRollDescription(roll) : isRolling ? 'Consulting the chaotic weave...' : 'Press the button to initiate a surge.'}
          </div>

          <button
            onClick={handleSurge}
            disabled={loading || isRolling}
            className="group relative px-12 py-4 bg-fuchsia-700 hover:bg-fuchsia-600 text-white font-bold rounded-xl transition-all transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(192,38,211,0.3)] overflow-hidden"
          >
            <span className="relative z-10 flex items-center">
              <i className={`fas fa-wand-magic-sparkles mr-3 ${isRolling ? 'animate-spin' : ''}`}></i>
              Unleash Surge
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-fuchsia-400/0 via-fuchsia-400/20 to-fuchsia-400/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
          </button>
        </div>
      </div>

      {loading && !isRolling && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map(i => (
            <div key={i} className="bg-stone-900/50 h-48 rounded-xl border border-stone-800 animate-pulse"></div>
          ))}
        </div>
      )}

      {!loading && effects.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {effects.map((effect, idx) => (
            <div 
              key={idx} 
              className="bg-parchment p-6 rounded-xl border border-stone-800 hover:border-fuchsia-900/50 transition-all hover:shadow-2xl group relative overflow-hidden flex flex-col"
            >
              <div className="absolute -top-4 -right-4 text-fuchsia-600/5 group-hover:text-fuchsia-600/10 transition-colors pointer-events-none">
                <i className="fas fa-bolt-lightning text-8xl"></i>
              </div>
              
              <div className="flex justify-between items-start mb-4">
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded bg-stone-900 border border-stone-700 ${effect.intensity === 'High' ? 'text-fuchsia-400' : 'text-stone-400'}`}>
                  {effect.intensity} Intensity
                </span>
              </div>

              <h3 className="text-xl font-fantasy font-bold text-stone-100 mb-3 group-hover:text-fuchsia-400 transition-colors">
                {effect.name}
              </h3>
              
              <div className="text-stone-400 text-sm leading-relaxed flex-grow">
                {effect.description}
              </div>

              <div className="mt-4 pt-4 border-t border-stone-800 flex items-center text-[9px] text-stone-500 uppercase tracking-widest">
                <i className="fas fa-atom mr-2 text-fuchsia-900"></i>
                Surge Archetype {idx + 1}
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && effects.length === 0 && !roll && (
        <div className="text-center py-20 bg-stone-900/10 rounded-2xl border border-dashed border-stone-800">
          <i className="fas fa-sparkles text-stone-800 text-5xl mb-4"></i>
          <p className="text-stone-600 italic">"The arcane atmosphere is currently stable."</p>
        </div>
      )}
    </div>
  );
};

export default WildMagicGenerator;
