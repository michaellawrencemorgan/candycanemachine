import type { BibleVerse, VerseCategory } from "@shared/schema";
import { bibleVerses, getRandomVerse, getVerseById, getVersesWithCategories } from "./data/bible-verses";

export interface IStorage {
  getRandomVerse(category?: VerseCategory): Promise<BibleVerse>;
  getVerseById(id: number): Promise<BibleVerse | undefined>;
  getAllVerses(): Promise<BibleVerse[]>;
  getVersesByCategory(category: VerseCategory): Promise<BibleVerse[]>;
  getCategories(): Promise<VerseCategory[]>;
}

export class MemStorage implements IStorage {
  async getRandomVerse(category?: VerseCategory): Promise<BibleVerse> {
    const verses = getVersesWithCategories();
    
    if (category) {
      const filtered = verses.filter(v => v.categories?.includes(category));
      if (filtered.length === 0) {
        return getRandomVerse();
      }
      return filtered[Math.floor(Math.random() * filtered.length)];
    }
    
    return verses[Math.floor(Math.random() * verses.length)];
  }

  async getVerseById(id: number): Promise<BibleVerse | undefined> {
    const verses = getVersesWithCategories();
    return verses.find(v => v.id === id);
  }

  async getAllVerses(): Promise<BibleVerse[]> {
    return getVersesWithCategories();
  }

  async getVersesByCategory(category: VerseCategory): Promise<BibleVerse[]> {
    const verses = getVersesWithCategories();
    return verses.filter(v => v.categories?.includes(category));
  }

  async getCategories(): Promise<VerseCategory[]> {
    return ["hope", "love", "faith", "comfort", "joy", "peace", "strength", "guidance", "blessing", "christmas"];
  }
}

export const storage = new MemStorage();
