import { useQuery } from "@tanstack/react-query";
import type { Category } from "@shared/schema";

export function useCategories() {
  return useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });
}

export function useCategoryMap(categories: Category[] = []) {
  const categoryMap = new Map<string, Category>();
  categories.forEach(category => {
    categoryMap.set(category.id, category);
  });
  
  return {
    getCategoryById: (id: string) => categoryMap.get(id),
    getCategoryName: (id: string) => categoryMap.get(id)?.name || '',
    getCategoriesByIds: (ids: string[] = []) => ids.map(id => categoryMap.get(id)).filter(Boolean) as Category[],
  };
}