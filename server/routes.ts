import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertWhitelistEntrySchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/whitelist", async (req, res) => {
    try {
      const { wallet } = insertWhitelistEntrySchema.parse(req.body);

      if (!wallet || !wallet.trim()) {
        return res.status(400).json({ message: "Wallet address is required" });
      }

      const existingEntry = await storage.getWhitelistEntry(wallet);
      if (existingEntry) {
        return res.status(400).json({ message: "Wallet address already registered" });
      }

      const entry = await storage.createWhitelistEntry({ wallet });
      
      return res.status(200).json({ 
        message: "Wallet added successfully!",
        entry 
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          message: "Invalid wallet address format",
          errors: error.errors 
        });
      }
      
      console.error("Error adding wallet to whitelist:", error);
      return res.status(500).json({ message: "Failed to add wallet to whitelist" });
    }
  });

  app.get("/api/whitelist", async (req, res) => {
    try {
      const entries = await storage.getAllWhitelistEntries();
      return res.status(200).json({ entries });
    } catch (error) {
      console.error("Error fetching whitelist entries:", error);
      return res.status(500).json({ message: "Failed to fetch whitelist entries" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
