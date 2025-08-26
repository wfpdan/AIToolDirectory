import { type Tool, type Category, type InsertCategory, type UpdateCategory, type InsertTool, type UpdateTool } from "@shared/schema";
import fs from "fs/promises";
import path from "path";

export interface IStorage {
  getAllTools(): Promise<Tool[]>;
  getToolById(id: string): Promise<Tool | undefined>;
  getAllCategories(): Promise<Category[]>;
  getToolsByCategory(categorySlug: string): Promise<Tool[]>;
  createCategory(category: InsertCategory): Promise<Category>;
  updateCategory(category: UpdateCategory): Promise<Category | undefined>;
  deleteCategory(id: string): Promise<boolean>;
  createTool(tool: InsertTool): Promise<Tool>;
  updateTool(tool: UpdateTool): Promise<Tool | undefined>;
  deleteTool(id: string): Promise<boolean>;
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
    // Update tool counts based on current tool-category relationships
    const categoriesWithCounts = this.categories.map(category => ({
      ...category,
      toolCount: this.tools.filter(tool => tool.categories.includes(category.name)).length
    }));
    return categoriesWithCounts;
  }

  async getToolsByCategory(categorySlug: string): Promise<Tool[]> {
    await this.initialize();
    const category = this.categories.find(cat => cat.slug === categorySlug);
    if (!category) return [];
    
    return this.tools.filter(tool => 
      tool.categories.includes(category.name)
    );
  }

  async createCategory(categoryData: InsertCategory): Promise<Category> {
    await this.initialize();
    const newCategory: Category = {
      ...categoryData,
      id: (this.categories.length + 1).toString(),
      toolCount: 0,
    };
    this.categories.push(newCategory);
    await this.saveCategories();
    return newCategory;
  }

  async updateCategory(categoryData: UpdateCategory): Promise<Category | undefined> {
    await this.initialize();
    const index = this.categories.findIndex(cat => cat.id === categoryData.id);
    if (index === -1) return undefined;
    
    this.categories[index] = { ...this.categories[index], ...categoryData };
    await this.saveCategories();
    return this.categories[index];
  }

  async deleteCategory(id: string): Promise<boolean> {
    await this.initialize();
    const index = this.categories.findIndex(cat => cat.id === id);
    if (index === -1) return false;
    
    this.categories.splice(index, 1);
    await this.saveCategories();
    return true;
  }

  async createTool(toolData: InsertTool): Promise<Tool> {
    await this.initialize();
    const newTool: Tool = {
      ...toolData,
      id: (this.tools.length + 1).toString(),
    };
    this.tools.push(newTool);
    await this.saveTools();
    return newTool;
  }

  async updateTool(toolData: UpdateTool): Promise<Tool | undefined> {
    await this.initialize();
    const index = this.tools.findIndex(tool => tool.id === toolData.id);
    if (index === -1) return undefined;
    
    this.tools[index] = { ...this.tools[index], ...toolData };
    await this.saveTools();
    return this.tools[index];
  }

  async deleteTool(id: string): Promise<boolean> {
    await this.initialize();
    const index = this.tools.findIndex(tool => tool.id === id);
    if (index === -1) return false;
    
    this.tools.splice(index, 1);
    await this.saveTools();
    return true;
  }

  private async saveCategories() {
    try {
      const categoriesPath = path.resolve(process.cwd(), "client/src/data/categories.json");
      await fs.writeFile(categoriesPath, JSON.stringify(this.categories, null, 2));
    } catch (error) {
      console.error("Failed to save categories:", error);
    }
  }

  private async saveTools() {
    try {
      const toolsPath = path.resolve(process.cwd(), "client/src/data/tools.json");
      await fs.writeFile(toolsPath, JSON.stringify(this.tools, null, 2));
    } catch (error) {
      console.error("Failed to save tools:", error);
    }
  }
}

export const storage = new MemStorage();
