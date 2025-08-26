import type { Tool, Category } from "@shared/schema";

export function searchTools(tools: Tool[], query: string, categories: Category[] = []): Tool[] {
  if (!query.trim()) return tools;
  
  const searchTerm = query.toLowerCase().trim();
  
  return tools.filter((tool) => {
    // Get category names for this tool
    const toolCategoryNames = tool.categoryIds.map(id => 
      categories.find(cat => cat.id === id)?.name || ''
    );
    
    const searchableText = [
      tool.name,
      tool.description,
      ...toolCategoryNames,
      ...tool.tags,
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
      const hasSelectedCategory = tool.categoryIds.some(id => filters.categories!.includes(id));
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
        const aCategoryName = a.categoryIds[0] ? 
          categories.find(cat => cat.id === a.categoryIds[0])?.name || '' : '';
        const bCategoryName = b.categoryIds[0] ? 
          categories.find(cat => cat.id === b.categoryIds[0])?.name || '' : '';
        return aCategoryName.localeCompare(bCategoryName);
      });
    default:
      return sorted;
  }
}
