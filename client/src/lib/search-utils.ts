import type { Tool, Category } from "@shared/schema";

export function searchTools(tools: Tool[], query: string, categories: Category[] = []): Tool[] {
  if (!query.trim()) return tools;
  
  const searchTerm = query.toLowerCase().trim();
  
  return tools.filter((tool) => {
    const searchableText = [
      tool.name,
      tool.description,
      ...tool.categories,
    ].join(" ").toLowerCase();
    
    return searchableText.includes(searchTerm);
  });
}

export function filterTools(
  tools: Tool[],
  filters: {
    categories?: string[];
    pricing?: string;
  }
): Tool[] {
  return tools.filter((tool) => {
    if (filters.categories && filters.categories.length > 0) {
      // Tool must have at least one of the selected categories
      const hasSelectedCategory = tool.categories.some(category => filters.categories!.includes(category));
      if (!hasSelectedCategory) {
        return false;
      }
    }
    if (filters.pricing && filters.pricing !== "all" && tool.pricing !== filters.pricing) {
      return false;
    }
    return true;
  });
}

export function sortTools(tools: Tool[], sortBy: string, categories: Category[] = []): Tool[] {
  const sorted = [...tools];
  
  switch (sortBy) {
    case "name":
      return sorted.sort((a, b) => a.name.localeCompare(b.name));
    case "newest":
      return sorted.sort((a, b) => {
        const dateA = new Date(a.addedAt || "2024-01-01");
        const dateB = new Date(b.addedAt || "2024-01-01");
        return dateB.getTime() - dateA.getTime();
      });
    case "category":
      return sorted.sort((a, b) => {
        const aCategoryName = a.categories[0] || '';
        const bCategoryName = b.categories[0] || '';
        return aCategoryName.localeCompare(bCategoryName);
      });
    default:
      return sorted;
  }
}
