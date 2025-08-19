import { type Tool, type Category } from "@shared/schema";
import fs from "fs/promises";
import path from "path";

export interface IStorage {
  getAllTools(): Promise<Tool[]>;
  getToolById(id: string): Promise<Tool | undefined>;
  getAllCategories(): Promise<Category[]>;
  getToolsByCategory(categorySlug: string): Promise<Tool[]>;
}

export class MemStorage implements IStorage {
  private tools: Tool[] = [];
  private categories: Category[] = [];
  private initialized = false;

  async initialize() {
    if (this.initialized) return;

    try {
      // Load tools data
      const toolsPath = path.resolve(process.cwd(), "client/src/data/tools.json");
      const toolsData = await fs.readFile(toolsPath, "utf-8");
      this.tools = JSON.parse(toolsData);

      // Load categories data
      const categoriesPath = path.resolve(process.cwd(), "client/src/data/categories.json");
      const categoriesData = await fs.readFile(categoriesPath, "utf-8");
      this.categories = JSON.parse(categoriesData);

      this.initialized = true;
    } catch (error) {
      console.error("Failed to initialize storage:", error);
      // Use empty arrays as fallback
      this.tools = [];
      this.categories = [];
    }
  }

  async getAllTools(): Promise<Tool[]> {
    await this.initialize();
    return this.tools;
  }

  async getToolById(id: string): Promise<Tool | undefined> {
    await this.initialize();
    return this.tools.find(tool => tool.id === id);
  }

  async getAllCategories(): Promise<Category[]> {
    await this.initialize();
    return this.categories;
  }

  async getToolsByCategory(categorySlug: string): Promise<Tool[]> {
    await this.initialize();
    const category = this.categories.find(cat => cat.slug === categorySlug);
    if (!category) return [];
    
    return this.tools.filter(tool => 
      tool.category.toLowerCase().replace(/\s+/g, '-').replace(/&/g, 'and') === categorySlug
    );
  }
}

export const storage = new MemStorage();
