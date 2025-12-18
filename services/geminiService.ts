
import { GoogleGenAI, Type } from "@google/genai";
import { LootItem, ShopItem, LootSource, ShopType, MagicItemType, PotionSource } from "../types";

const getThematicInstruction = () => {
  return `WORLD THEME: 
  A traditional Dungeons & Dragons high-fantasy setting currently undergoing an industrial revolution. 
  - MIX: Provide a healthy mix of classic arcane/mundane fantasy (40%), emerging clockwork/mechanical technology (40%), and remnants of a recent continental war (20%).
  - TONE: Adventurous, discovery-focused, and slightly soot-stained, but NOT purely grim-noir.
  - RELEVANCE: Items MUST make logical sense for the location they are found in (e.g., a "Trash" source should contain junk, while a "Royal Treasury" contains opulence).`;
};

const getDiverseInstruction = () => {
  return `ANTI-REPETITION PROTOCOL: 
  - Avoid generic "Longsword +1" or "Potion of Healing".
  - Use evocative, sensory-rich names (e.g., "Silver-Threaded Ledger" or "Steam-Whistle Dagger").
  - Mention materials: mithral, cold iron, brass, etched mahogany, alchemically-treated glass, or repurposed dragon scale.`;
};

const getMechanicalInstruction = () => {
  return `MECHANICAL DETAIL PROTOCOL:
  - Provide concrete D&D-style mechanics. 
  - Use specific bonuses (e.g., +1 to AC, +2 to Stealth), spell-like abilities (e.g., "Allows the casting of Mage Hand at will"), or attribute modifications.
  - Describe charges (e.g., 3 charges per dawn) or usage limits.`;
};

const getCurseInstruction = () => {
  return `CURSE PROTOCOL:
  - There is a 10% chance an item is CURSED. 
  - If cursed, set "isCursed" to true and provide a "curseDescription".
  - Curses range from minor (cannot be unequipped, user sneezes when near gold) to major (disadvantage on attack rolls, drains 1d4 HP every time a spell is cast, or whispers disturbing truths in the user's mind).`;
};

export const generateLootItems = async (source: LootSource, count: number, seed?: number): Promise<LootItem[]> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `Generate ${count} unique D&D items found in: ${source}.
  Rarity Tiers: Common, Uncommon, Rare, Exotic, Legendary.
  
  ${getThematicInstruction()}
  ${getDiverseInstruction()}
  ${getMechanicalInstruction()}
  ${getCurseInstruction()}
  
  Return purely valid JSON.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      seed: seed,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        required: ["items"],
        properties: {
          items: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              required: ["name", "description", "rarity", "estimatedValue", "type"],
              properties: {
                name: { type: Type.STRING },
                description: { type: Type.STRING },
                rarity: { type: Type.STRING },
                estimatedValue: { type: Type.STRING },
                type: { type: Type.STRING },
                isCursed: { type: Type.BOOLEAN },
                curseDescription: { type: Type.STRING }
              }
            }
          }
        }
      }
    }
  });

  try {
    const data = JSON.parse(response.text);
    return data.items || [];
  } catch (e) {
    console.error("Failed to parse Gemini response", e);
    return [];
  }
};

export const generateShopInventory = async (shopType: ShopType, count: number, seed?: number): Promise<ShopItem[]> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `Generate ${count} items for sale at a ${shopType}.
  
  ${getThematicInstruction()}
  ${getDiverseInstruction()}
  
  Ensure prices are realistic for a D&D economy (gp, sp, cp). Include a mix of essential professional gear and interesting curios.
  
  Return purely valid JSON.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      seed: seed,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        required: ["items"],
        properties: {
          items: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              required: ["name", "description", "price", "category"],
              properties: {
                name: { type: Type.STRING },
                description: { type: Type.STRING },
                price: { type: Type.STRING },
                category: { type: Type.STRING }
              }
            }
          }
        }
      }
    }
  });

  try {
    const data = JSON.parse(response.text);
    return data.items || [];
  } catch (e) {
    console.error("Failed to parse Gemini response", e);
    return [];
  }
};

export const generatePowerfulMagic = async (type: MagicItemType, count: number, seed?: number): Promise<LootItem[]> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `Generate ${count} powerful magic items of type: ${type}.
  
  ${getThematicInstruction()}
  ${getDiverseInstruction()}
  ${getMechanicalInstruction()}
  ${getCurseInstruction()}
  
  Avoid simple math bonuses. Focus on items that alter gameplay or provide unique utility (e.g., a cloak that turns into smoke once per day).
  
  Return purely valid JSON.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      seed: seed,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        required: ["items"],
        properties: {
          items: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              required: ["name", "description", "rarity", "estimatedValue", "type"],
              properties: {
                name: { type: Type.STRING },
                description: { type: Type.STRING },
                rarity: { type: Type.STRING },
                estimatedValue: { type: Type.STRING },
                type: { type: Type.STRING },
                isCursed: { type: Type.BOOLEAN },
                curseDescription: { type: Type.STRING }
              }
            }
          }
        }
      }
    }
  });

  try {
    const data = JSON.parse(response.text);
    return data.items || [];
  } catch (e) {
    console.error("Failed to parse Gemini response", e);
    return [];
  }
};

export const generatePotions = async (source: PotionSource, count: number, seed?: number): Promise<LootItem[]> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `Generate ${count} potions or alchemical substances from: ${source}.
  
  ${getThematicInstruction()}
  ${getMechanicalInstruction()}
  
  Describe the physical container (e.g., "A ceramic flask with a lead stopper" or "A glass bulb with a brass valve"). 
  Some should be classic magical potions, others alchemical compounds or industrial solvents.
  
  Return purely valid JSON.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      seed: seed,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        required: ["items"],
        properties: {
          items: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              required: ["name", "description", "rarity", "estimatedValue", "type"],
              properties: {
                name: { type: Type.STRING },
                description: { type: Type.STRING },
                rarity: { type: Type.STRING },
                estimatedValue: { type: Type.STRING },
                type: { type: Type.STRING }
              }
            }
          }
        }
      }
    }
  });

  try {
    const data = JSON.parse(response.text);
    return data.items || [];
  } catch (e) {
    console.error("Failed to parse Gemini response", e);
    return [];
  }
};

export const generateWildMagic = async (roll: number, seed?: number): Promise<{ name: string; description: string; intensity: string }[]> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `Generate 3 Wild Magic effects for a roll of ${roll} on a d100.
  
  THEME: Pure arcane chaos interacting with a slightly industrialized world.
  - Low (1-20): Harmful or highly disruptive.
  - Moderate (21-80): Strange, cosmetic, or neutral.
  - High (81-100): Beneficial or spectacular.
  
  Return purely valid JSON.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      seed: seed,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        required: ["effects"],
        properties: {
          effects: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              required: ["name", "description", "intensity"],
              properties: {
                name: { type: Type.STRING },
                description: { type: Type.STRING },
                intensity: { type: Type.STRING }
              }
            }
          }
        }
      }
    }
  });

  try {
    const data = JSON.parse(response.text);
    return data.effects || [];
  } catch (e) {
    console.error("Failed to parse Gemini response", e);
    return [];
  }
};
