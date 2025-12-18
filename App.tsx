
import React, { useState } from 'react';
import Layout from './components/Layout';
import LootGenerator from './components/LootGenerator';
import ShopInventory from './components/ShopInventory';
import MagicItemGenerator from './components/MagicItemGenerator';
import PotionGenerator from './components/PotionGenerator';
import WildMagicGenerator from './components/WildMagicGenerator';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'loot' | 'shop' | 'magic' | 'potions' | 'wild'>('loot');
  const [seed, setSeed] = useState<number>(() => Math.floor(Math.random() * 1000000));

  return (
    <Layout activeTab={activeTab} onTabChange={setActiveTab} seed={seed} onSeedChange={setSeed}>
      <div className="transition-all duration-500">
        {activeTab === 'loot' && <LootGenerator seed={seed} />}
        {activeTab === 'shop' && <ShopInventory seed={seed} />}
        {activeTab === 'magic' && <MagicItemGenerator seed={seed} />}
        {activeTab === 'potions' && <PotionGenerator seed={seed} />}
        {activeTab === 'wild' && <WildMagicGenerator seed={seed} />}
      </div>
    </Layout>
  );
};

export default App;
