import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertBookListingSchema, insertAdRequestSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Book Listings API
  app.get("/api/books", async (req, res) => {
    try {
      const books = await storage.getAllBookListings();
      res.json(books);
    } catch (error) {
      console.error("Error fetching books:", error);
      res.status(500).json({ error: "Failed to fetch books" });
    }
  });

  app.post("/api/books", async (req, res) => {
    try {
      const validatedData = insertBookListingSchema.parse(req.body);
      const newBook = await storage.createBookListing(validatedData);
      res.status(201).json(newBook);
    } catch (error) {
      console.error("Error creating book listing:", error);
      res.status(400).json({ error: "Invalid book listing data" });
    }
  });

  app.delete("/api/books/:id", async (req, res) => {
    try {
      await storage.deleteBookListing(req.params.id);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting book:", error);
      res.status(500).json({ error: "Failed to delete book" });
    }
  });

  // Ad Requests API
  app.get("/api/ads", async (req, res) => {
    try {
      const ads = await storage.getAllAdRequests();
      res.json(ads);
    } catch (error) {
      console.error("Error fetching ads:", error);
      res.status(500).json({ error: "Failed to fetch ads" });
    }
  });

  app.post("/api/ads", async (req, res) => {
    try {
      const validatedData = insertAdRequestSchema.parse(req.body);
      const newAd = await storage.createAdRequest(validatedData);
      res.status(201).json(newAd);
    } catch (error) {
      console.error("Error creating ad request:", error);
      res.status(400).json({ error: "Invalid ad request data" });
    }
  });

  app.delete("/api/ads/:id", async (req, res) => {
    try {
      await storage.deleteAdRequest(req.params.id);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting ad:", error);
      res.status(500).json({ error: "Failed to delete ad" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
