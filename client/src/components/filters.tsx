import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useCategories } from "@/hooks/use-categories";

interface FiltersProps {
  selectedCategories: string[];
  selectedPricing: string;
  sortBy: string;
  filteredCount: number;
  onCategoryChange: (categoryNames: string[]) => void;
  onPricingChange: (value: string) => void;
  onSortChange: (value: string) => void;
  onClearFilters: () => void;
}

export function Filters({
  selectedCategories,
  selectedPricing,
  sortBy,
  filteredCount,
  onCategoryChange,
  onPricingChange,
  onSortChange,
  onClearFilters,
}: FiltersProps) {
  const { data: categories = [] } = useCategories();
  
  const handleCategoryToggle = (categoryName: string, checked: boolean) => {
    const currentCategories = selectedCategories || [];
    if (checked) {
      onCategoryChange([...currentCategories, categoryName]);
    } else {
      onCategoryChange(currentCategories.filter(name => name !== categoryName));
    }
  };
  
  return (
    <Card className="mb-8">
      <CardContent className="p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex flex-col sm:flex-row gap-4 flex-1">
            <div className="min-w-0 flex-1">
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Categories ({selectedCategories?.length || 0} selected)
              </label>
              <Card className="p-3 max-h-48 overflow-y-auto">
                <div className="space-y-2">
                  {categories.map((category) => (
                    <div key={category.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={category.id}
                        checked={selectedCategories?.includes(category.name) || false}
                        onCheckedChange={(checked) => handleCategoryToggle(category.name, checked as boolean)}
                      />
                      <label
                        htmlFor={category.id}
                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                      >
                        {category.name}
                      </label>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            <div className="min-w-0 flex-1">
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Pricing
              </label>
              <Select value={selectedPricing} onValueChange={onPricingChange}>
                <SelectTrigger>
                  <SelectValue placeholder="All Pricing" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Pricing</SelectItem>
                  <SelectItem value="free">Free</SelectItem>
                  <SelectItem value="freemium">Freemium</SelectItem>
                  <SelectItem value="paid">Paid</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="min-w-0 flex-1">
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Sort By
              </label>
              <Select value={sortBy} onValueChange={onSortChange}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="name">Alphabetical</SelectItem>
                  <SelectItem value="newest">Newest</SelectItem>
                  <SelectItem value="category">Category</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm text-slate-600">
              {filteredCount} tools found
            </span>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={onClearFilters}
              className="text-blue-600 hover:text-blue-700"
            >
              Clear filters
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
