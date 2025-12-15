import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import type { VerseCategory } from "@shared/schema";

const validCategories = ["hope", "love", "faith", "comfort", "joy", "peace", "strength", "guidance", "blessing", "christmas"];

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.get("/api/verse/random", async (req, res) => {
    try {
      const category = req.query.category as string | undefined;
      
      if (category && !validCategories.includes(category)) {
        return res.status(400).json({ error: "Invalid category" });
      }
      
      const verse = await storage.getRandomVerse(category as VerseCategory | undefined);
      res.json({ verse });
    } catch (error) {
      res.status(500).json({ error: "Failed to get random verse" });
    }
  });

  app.get("/api/verse/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id, 10);
      if (isNaN(id)) {
        return res.status(400).json({ error: "Invalid verse ID" });
      }
      
      const verse = await storage.getVerseById(id);
      if (!verse) {
        return res.status(404).json({ error: "Verse not found" });
      }
      
      res.json({ verse });
    } catch (error) {
      res.status(500).json({ error: "Failed to get verse" });
    }
  });

  app.get("/api/verses", async (req, res) => {
    try {
      const category = req.query.category as string | undefined;
      
      if (category && !validCategories.includes(category)) {
        return res.status(400).json({ error: "Invalid category" });
      }
      
      let verses;
      if (category) {
        verses = await storage.getVersesByCategory(category as VerseCategory);
      } else {
        verses = await storage.getAllVerses();
      }
      
      res.json({ verses, total: verses.length });
    } catch (error) {
      res.status(500).json({ error: "Failed to get verses" });
    }
  });

  app.get("/api/categories", async (_req, res) => {
    try {
      const categories = await storage.getCategories();
      res.json({ categories });
    } catch (error) {
      res.status(500).json({ error: "Failed to get categories" });
    }
  });

  return httpServer;
}
