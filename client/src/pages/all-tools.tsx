import { useState, useMemo } from "react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { SearchBar } from "@/components/search-bar";
import { ToolCard } from "@/components/tool-card";
import { Filters } from "@/components/filters";
import { useTools } from "@/hooks/use-tools";
import { useCategories } from "@/hooks/use-categories";
import { searchTools, filterTools, sortTools } from "@/lib/search-utils";

export default function AllToolsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedPricing, setSelectedPricing] = useState("all");
  const [sortBy, setSortBy] = useState("name");

  const { data: tools = [], isLoading } = useTools();
  const { data: categories = [] } = useCategories();

  const filteredTools = useMemo(() => {
    let result = [...tools];
    
    if (searchQuery) {
      result = searchTools(result, searchQuery, categories);
    }
    
    result = filterTools(result, {
      categories: selectedCategories,
      pricing: selectedPricing,
    });
    
    result = sortTools(result, sortBy, categories);
    
    return result;
  }, [tools, searchQuery, selectedCategories, selectedPricing, sortBy, categories]);

  const handleSearch = () => {
    // Search is handled by the search query state
  };

  const handleClearFilters = () => {
    setSearchQuery("");
    setSelectedCategories([]);
    setSelectedPricing("all");
    setSortBy("name");
  };

  if (isLoading) {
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
          <div className="text-center">
            <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl mb-4">
              All AI Tools
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-8">
              Explore our complete collection of AI tools. Search, filter, and discover 
              the perfect tools for your workflow.
            </p>
            
            <div className="max-w-2xl mx-auto">
              <SearchBar
                value={searchQuery}
                onChange={setSearchQuery}
                onSearch={handleSearch}
              />
            </div>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters */}
        <Filters
          selectedCategories={selectedCategories}
          selectedPricing={selectedPricing}
          sortBy={sortBy}
          filteredCount={filteredTools.length}
          onCategoryChange={setSelectedCategories}
          onPricingChange={setSelectedPricing}
          onSortChange={setSortBy}
          onClearFilters={handleClearFilters}
        />

        {/* Tools Grid */}
        <section>
          {filteredTools.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTools.map((tool) => (
                <ToolCard key={tool.id} tool={tool} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <h3 className="text-lg font-semibold text-slate-900 mb-2">No tools found</h3>
              <p className="text-slate-600 mb-4">
                Try adjusting your search or filters to find what you're looking for.
              </p>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}
