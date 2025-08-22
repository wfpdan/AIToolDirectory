import type { Tool } from "@shared/schema";

export function searchTools(tools: Tool[], query: string): Tool[] {
  if (!query.trim()) return tools;
  
  const searchTerm = query.toLowerCase().trim();
  
  return tools.filter((tool) => {
    const searchableText = [
      tool.name,
      tool.description,
      tool.category,
      ...tool.tags,
    ].join(" ").toLowerCase();
    
    return searchableText.includes(searchTerm);
  });
}

export function filterTools(
  tools: Tool[],
  filters: {
    category?: string;
    pricing?: string;
  }
): Tool[] {
  return tools.filter((tool) => {
    if (filters.category && filters.category !== "all" && tool.category !== filters.category) {
      return false;
    }
    if (filters.pricing && filters.pricing !== "all" && tool.pricing !== filters.pricing) {
      return false;
    }
    return true;
  });
}

export function sortTools(tools: Tool[], sortBy: string): Tool[] {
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
      return sorted.sort((a, b) => a.category.localeCompare(b.category));
    default:
      return sorted;
  }
}
