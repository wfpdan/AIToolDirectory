import { useQuery } from "@tanstack/react-query";
import type { Tool, Category } from "@shared/schema";

export function useTools() {
  return useQuery<Tool[]>({
    queryKey: ["/api/tools"],
  });
}

export function useTool(id: string) {
  return useQuery<Tool>({
    queryKey: ["/api/tools", id],
    enabled: !!id,
  });
}

export function useCategories() {
  return useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });
}

export function useCategoryTools(categorySlug: string) {
  return useQuery<Tool[]>({
    queryKey: ["/api/categories", categorySlug, "tools"],
    enabled: !!categorySlug,
  });
}
