import { useState, useMemo } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Pencil, Trash2, Plus } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTools } from "@/hooks/use-tools";
import { useCategories, useCategoryMap } from "@/hooks/use-categories";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import type { Tool, Category, InsertTool, UpdateTool } from "@shared/schema";
import { insertToolSchema, updateToolSchema } from "@shared/schema";

export default function AdminPage() {
  const [selectedTool, setSelectedTool] = useState<Tool | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  
  const { data: tools = [], isLoading: toolsLoading } = useTools();
  const { data: categories = [], isLoading: categoriesLoading } = useCategories();
  const { getCategoriesByIds } = useCategoryMap(categories);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Create tool mutation
  const createToolMutation = useMutation({
    mutationFn: async (data: InsertTool) => {
      return apiRequest("POST", "/api/tools", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tools"] });
      queryClient.invalidateQueries({ queryKey: ["/api/categories"] });
      setIsCreateModalOpen(false);
      toast({ title: "Tool created successfully" });
    },
    onError: () => {
      toast({ title: "Failed to create tool", variant: "destructive" });
    },
  });

  // Update tool mutation
  const updateToolMutation = useMutation({
    mutationFn: async (data: UpdateTool) => {
      return apiRequest("PUT", `/api/tools/${data.id}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tools"] });
      queryClient.invalidateQueries({ queryKey: ["/api/categories"] });
      setIsEditModalOpen(false);
      setSelectedTool(null);
      toast({ title: "Tool updated successfully" });
    },
    onError: () => {
      toast({ title: "Failed to update tool", variant: "destructive" });
    },
  });

  // Delete tool mutation
  const deleteToolMutation = useMutation({
    mutationFn: async (id: string) => {
      return apiRequest("DELETE", `/api/tools/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tools"] });
      queryClient.invalidateQueries({ queryKey: ["/api/categories"] });
      toast({ title: "Tool deleted successfully" });
    },
    onError: () => {
      toast({ title: "Failed to delete tool", variant: "destructive" });
    },
  });

  const handleEditTool = (tool: Tool) => {
    setSelectedTool(tool);
    setIsEditModalOpen(true);
  };

  const handleDeleteTool = (id: string) => {
    if (confirm("Are you sure you want to delete this tool?")) {
      deleteToolMutation.mutate(id);
    }
  };

  if (toolsLoading || categoriesLoading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">Loading...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <Header />
      
      {/* Page Header */}
      <section className="bg-white py-12 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl mb-4">
                Tool Management
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl">
                Manage AI tools, their categories, and tags. Create, edit, and organize 
                your tool directory.
              </p>
            </div>
            <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
              <DialogTrigger asChild>
                <Button className="bg-blue-600 hover:bg-blue-700">
                  <Plus className="mr-2 h-4 w-4" />
                  Add New Tool
                </Button>
              </DialogTrigger>
              <ToolFormModal
                mode="create"
                categories={categories}
                onSubmit={(data) => createToolMutation.mutate(data as InsertTool)}
                isLoading={createToolMutation.isPending}
              />
            </Dialog>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tools Grid */}
        <section>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tools.map((tool) => {
              const toolCategories = tool.categories.slice(0, 3); // Show first 3 categories
              
              return (
                <Card key={tool.id} className="overflow-hidden">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-lg">{tool.name}</CardTitle>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {toolCategories.map((category) => (
                            <Badge key={category} variant="outline" className="text-xs">
                              {category}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleEditTool(tool)}
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleDeleteTool(tool.id)}
                          disabled={deleteToolMutation.isPending}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-600 text-sm mb-3 line-clamp-2">
                      {tool.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex flex-wrap gap-1">
                        {tool.categories.slice(3, 6).map((category) => (
                          <Badge key={category} variant="secondary" className="text-xs">
                            {category}
                          </Badge>
                        ))}
                        {tool.categories.length > 6 && (
                          <Badge variant="secondary" className="text-xs">
                            +{tool.categories.length - 6} more
                          </Badge>
                        )}
                      </div>
                      <Badge 
                        variant="secondary" 
                        className={
                          tool.pricing === "free" 
                            ? "bg-green-100 text-green-800" 
                            : tool.pricing === "freemium"
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-red-100 text-red-800"
                        }
                      >
                        {tool.pricing}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>
      </main>

      {/* Edit Modal */}
      <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
        {selectedTool && (
          <ToolFormModal
            mode="edit"
            tool={selectedTool}
            categories={categories}
            onSubmit={(data) => updateToolMutation.mutate(data as UpdateTool)}
            isLoading={updateToolMutation.isPending}
          />
        )}
      </Dialog>

      <Footer />
    </div>
  );
}

interface ToolFormModalProps {
  mode: "create" | "edit";
  tool?: Tool;
  categories: Category[];
  onSubmit: (data: any) => void;
  isLoading: boolean;
}

function ToolFormModal({ mode, tool, categories, onSubmit, isLoading }: ToolFormModalProps) {
  const form = useForm({
    resolver: zodResolver(mode === "create" ? insertToolSchema : updateToolSchema),
    defaultValues: mode === "edit" && tool ? {
      id: tool.id,
      name: tool.name,
      description: tool.description,
      categories: tool.categories || [],
      pricing: tool.pricing,
      website: tool.website,
      addedAt: tool.addedAt,
    } : {
      name: "",
      description: "",
      categories: [],
      pricing: "free" as const,
      website: "",
      addedAt: new Date().toISOString().split('T')[0],
    },
  });

  const [categoryInput, setCategoryInput] = useState("");

  const watchedCategories = form.watch("categories") || [];

  const handleExistingCategoryToggle = (categoryName: string, checked: boolean) => {
    const currentCategories = form.getValues("categories") || [];
    if (checked) {
      form.setValue("categories", [...currentCategories, categoryName]);
    } else {
      form.setValue("categories", currentCategories.filter(name => name !== categoryName));
    }
  };

  const addCustomCategory = () => {
    const trimmedCategory = categoryInput.trim();
    if (trimmedCategory && !(watchedCategories as string[]).includes(trimmedCategory)) {
      form.setValue("categories", [...(watchedCategories as string[]), trimmedCategory]);
      setCategoryInput("");
    }
  };

  const removeCategory = (categoryToRemove: string) => {
    form.setValue("categories", (watchedCategories as string[]).filter(cat => cat !== categoryToRemove));
  };

  const handleSubmit = (data: any) => {
    onSubmit(data);
  };

  return (
    <DialogContent className="max-w-2xl max-h-screen overflow-y-auto">
      <DialogHeader>
        <DialogTitle>
          {mode === "create" ? "Add New Tool" : "Edit Tool"}
        </DialogTitle>
        <DialogDescription>
          {mode === "create" 
            ? "Create a new AI tool entry with categories and tags."
            : "Update tool information, categories, and tags."
          }
        </DialogDescription>
      </DialogHeader>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Tool Name</FormLabel>
                <FormControl>
                  <Input placeholder="Enter tool name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Description</FormLabel>
                <FormControl>
                  <Textarea 
                    placeholder="Describe what this tool does" 
                    rows={3}
                    {...field} 
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="website"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Website URL</FormLabel>
                <FormControl>
                  <Input 
                    placeholder="https://example.com" 
                    type="url"
                    {...field} 
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="pricing"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Pricing Model</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select pricing model" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="free">Free</SelectItem>
                    <SelectItem value="freemium">Freemium</SelectItem>
                    <SelectItem value="paid">Paid</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <div>
            <FormLabel>Categories ({(watchedCategories as string[]).length} selected)</FormLabel>
            <Card className="p-3 mt-2 max-h-48 overflow-y-auto">
              <div className="space-y-2">
                {categories.map((category) => (
                  <div key={category.id} className="flex items-center space-x-2">
                    <Checkbox
                      id={`cat-${category.id}`}
                      checked={(watchedCategories as string[]).includes(category.name)}
                      onCheckedChange={(checked) => 
                        handleExistingCategoryToggle(category.name, checked as boolean)
                      }
                    />
                    <label
                      htmlFor={`cat-${category.id}`}
                      className="text-sm font-medium leading-none cursor-pointer"
                    >
                      {category.name}
                    </label>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <div>
            <FormLabel>Add Custom Categories</FormLabel>
            <div className="space-y-2 mt-2">
              <div className="flex space-x-2">
                <Input
                  placeholder="Enter custom category"
                  value={categoryInput}
                  onChange={(e) => setCategoryInput(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addCustomCategory())}
                />
                <Button type="button" onClick={addCustomCategory} variant="outline">
                  Add
                </Button>
              </div>
              <div className="flex flex-wrap gap-2">
                {(watchedCategories as string[]).map((category) => (
                  <Badge 
                    key={category} 
                    variant="secondary" 
                    className="cursor-pointer"
                    onClick={() => removeCategory(category)}
                  >
                    {category} ×
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          <div className="flex justify-end space-x-2 pt-4">
            <Button type="submit" disabled={isLoading}>
              {isLoading ? "Saving..." : mode === "create" ? "Create Tool" : "Update Tool"}
            </Button>
          </div>
        </form>
      </Form>
    </DialogContent>
  );
}