import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertCategorySchema, updateCategorySchema, insertToolSchema, updateToolSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // API routes for tools and categories
  app.get("/api/tools", async (req, res) => {
    try {
      const tools = await storage.getAllTools();
      res.json(tools);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch tools" });
    }
  });

  app.get("/api/tools/:id", async (req, res) => {
    try {
      const tool = await storage.getToolById(req.params.id);
      if (!tool) {
        return res.status(404).json({ error: "Tool not found" });
      }
      res.json(tool);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch tool" });
    }
  });

  app.get("/api/categories", async (req, res) => {
    try {
      const categories = await storage.getAllCategories();
      res.json(categories);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch categories" });
    }
  });

  app.get("/api/categories/:slug/tools", async (req, res) => {
    try {
      const tools = await storage.getToolsByCategory(req.params.slug);
      res.json(tools);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch category tools" });
    }
  });

  // Category management routes
  app.post("/api/categories", async (req, res) => {
    try {
      const categoryData = insertCategorySchema.parse(req.body);
      const newCategory = await storage.createCategory(categoryData);
      res.status(201).json(newCategory);
    } catch (error) {
      res.status(400).json({ error: "Invalid category data" });
    }
  });

  app.put("/api/categories/:id", async (req, res) => {
    try {
      const categoryData = updateCategorySchema.parse({ ...req.body, id: req.params.id });
      const updatedCategory = await storage.updateCategory(categoryData);
      if (!updatedCategory) {
        return res.status(404).json({ error: "Category not found" });
      }
      res.json(updatedCategory);
    } catch (error) {
      res.status(400).json({ error: "Invalid category data" });
    }
  });

  app.delete("/api/categories/:id", async (req, res) => {
    try {
      const success = await storage.deleteCategory(req.params.id);
      if (!success) {
        return res.status(404).json({ error: "Category not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete category" });
    }
  });

  // Tool management routes
  app.post("/api/tools", async (req, res) => {
    try {
      const toolData = insertToolSchema.parse(req.body);
      const newTool = await storage.createTool(toolData);
      res.status(201).json(newTool);
    } catch (error) {
      res.status(400).json({ error: "Invalid tool data" });
    }
  });

  app.put("/api/tools/:id", async (req, res) => {
    try {
      const toolData = updateToolSchema.parse({ ...req.body, id: req.params.id });
      const updatedTool = await storage.updateTool(toolData);
      if (!updatedTool) {
        return res.status(404).json({ error: "Tool not found" });
      }
      res.json(updatedTool);
    } catch (error) {
      res.status(400).json({ error: "Invalid tool data" });
    }
  });

  app.delete("/api/tools/:id", async (req, res) => {
    try {
      const success = await storage.deleteTool(req.params.id);
      if (!success) {
        return res.status(404).json({ error: "Tool not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete tool" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
