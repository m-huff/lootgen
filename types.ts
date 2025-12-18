
export type Rarity = 'Common' | 'Uncommon' | 'Rare' | 'Exotic' | 'Legendary';

export interface LootItem {
  name: string;
  description: string;
  rarity: Rarity;
  estimatedValue: string;
  type: string;
  isCursed?: boolean;
  curseDescription?: string;
}

export interface ShopItem {
  name: string;
  description: string;
  price: string;
  category: string;
  quantity?: number;
}

export type LootSource = 
  | 'Trash'
  | 'Trash Heap' 
  | 'Common Chest' 
  | 'Royal Treasury' 
  | 'Bandit Corpse' 
  | 'Ancient Sarcophagus' 
  | 'Wizard Lab' 
  | 'Goblin Den' 
  | 'Dragon Hoard'
  | 'Forgotten Cellar'
  | 'Battlefield Remains'
  | 'Sewer Grating'
  | 'Noble Nightstand'
  | 'Sunken Shipwreck'
  | 'Cultist Altar'
  | 'Abandoned Mine Cart'
  | 'Alchemist Shelf'
  | 'Orc War-wagon'
  | 'Smuggler Crate'
  | 'Abandoned Shrine'
  | 'Giant Pocket'
  | 'Thrown-away Satchel'
  | 'Dusty Library'
  | 'Apothecary Cabinet'
  | 'Guard Post Locker'
  | 'Secret Compartment'
  | 'Viking Longship'
  | 'Desecrated Grave'
  | 'Merchant Caravan'
  | 'Clockwork Workshop'
  | 'Confiscated Items - Prison'
  | 'Buried Civilization'
  | 'Sunken Laboratory'
  | 'Astral Drifter Corpse'
  | 'Mechanical Graveyard'
  | 'Abandoned Opera House'
  | 'Corrupted Grove'
  | 'Stolen Evidence Locker'
  | 'Sky-Pirate Wreckage'
  | 'Deserter\'s Camp'
  | 'Vampire\'s Vanity'
  | 'Old War Bunker'
  | 'Obsidian Quarry'
  | 'Frozen Explorer\'s Pack';

export type ShopType = 
  | 'Blacksmith' 
  | 'Armorer' 
  | 'General Store' 
  | 'Apothecary' 
  | 'Magic Emporium' 
  | 'Alchemist' 
  | 'Stable'
  | 'Fletcher'
  | 'Jeweler'
  | 'Bookbinder'
  | 'Tailor'
  | 'Curiosity Shop'
  | 'Tavern'
  | 'Herbalist'
  | 'Cobbler'
  | 'Wainwright'
  | 'Shipwright'
  | 'Mason Guild'
  | 'Mercenary Outpost'
  | 'Illegal Fence'
  | 'Exotic Menagerie'
  | 'Mapmaker'
  | 'Chandler'
  | 'Barber Surgeon'
  | 'Cooper'
  | 'Weaponsmith'
  | 'Tanner'
  | 'Milliner'
  | 'Locksmith'
  | 'Gun Shop'
  | 'Wunderkammer'
  | 'Component Specialist'
  | 'Relic Broker'
  | 'Tinkerer\'s Alley'
  | 'Taxidermist'
  | 'Tattooist (Magic)'
  | 'Aether-Fuel Depot'
  | 'Underground Newsstand'
  | 'Spy\'s Dead-Drop'
  | 'Planar Outpost'
  | 'Metamagic Rod Dealer';

export type MagicItemType = 
  | 'Martial Weapons'
  | 'Casting Weapons'
  | 'Armor'
  | 'Clothes'
  | 'Accessories'
  | 'Metamagic Rods'
  | 'Odds & Ends';

export type PotionSource =
  | "Apothecary's Backroom"
  | "Alchemist's Laboratory"
  | "Witch's Hut"
  | "Abandoned Hospital"
  | "Street Vendor's Cart"
  | "Industrial Chemical Vat"
  | "Battlefield Medic Bag"
  | "Hidden Moonshine Still"
  | "Ancient Alchemical Tomb"
  | "Distillery District Warehouse"
  | "Deep-Sea Vents"
  | "Elemental Forge"
  | "Void-Touched Wellspring"
  | "Mad Doctor's Surgery"
  | "Botanical Conservatory"
  | "Smuggled Goods - Port";
