import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface FiltersProps {
  selectedCategory: string;
  selectedPricing: string;
  sortBy: string;
  filteredCount: number;
  onCategoryChange: (value: string) => void;
  onPricingChange: (value: string) => void;
  onSortChange: (value: string) => void;
  onClearFilters: () => void;
}

export function Filters({
  selectedCategory,
  selectedPricing,
  sortBy,
  filteredCount,
  onCategoryChange,
  onPricingChange,
  onSortChange,
  onClearFilters,
}: FiltersProps) {
  return (
    <Card className="mb-8">
      <CardContent className="p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex flex-col sm:flex-row gap-4 flex-1">
            <div className="min-w-0 flex-1">
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Category
              </label>
              <Select value={selectedCategory} onValueChange={onCategoryChange}>
                <SelectTrigger>
                  <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="Productivity & Workflows">Productivity & Workflows</SelectItem>
                  <SelectItem value="Content Creation">Content Creation</SelectItem>
                  <SelectItem value="Creative & Entertainment">Creative & Entertainment</SelectItem>
                  <SelectItem value="Education & Learning">Education & Learning</SelectItem>
                  <SelectItem value="Business & Marketing">Business & Marketing</SelectItem>
                  <SelectItem value="Developer & Technical Tools">Developer & Technical Tools</SelectItem>
                </SelectContent>
              </Select>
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
