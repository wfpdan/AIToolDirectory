import { useState, useMemo } from "react";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { SearchBar } from "@/components/search-bar";
import { ToolCard } from "@/components/tool-card";
import { CategoryCard } from "@/components/category-card";
import { useTools } from "@/hooks/use-tools";
import { useCategories, useCategoryMap } from "@/hooks/use-categories";
import { searchTools, sortTools } from "@/lib/search-utils";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink } from "lucide-react";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const { data: tools = [], isLoading: toolsLoading } = useTools();
  const { data: categories = [], isLoading: categoriesLoading } = useCategories();
  const { getCategoriesByIds } = useCategoryMap(categories);

  const featuredTools = useMemo(() => {
    if (!tools.length) return [];
    return tools.slice(0, 6);
  }, [tools]);

  const recentTools = useMemo(() => {
    if (!tools.length) return [];
    return sortTools(tools, "newest", categories).slice(0, 3);
  }, [tools, categories]);

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    return searchTools(tools, searchQuery, categories);
  }, [tools, searchQuery, categories]);

  const handleSearch = () => {
    if (searchQuery.trim()) {
      // In a real app, you might navigate to a search results page
      console.log("Searching for:", searchQuery);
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
      
      {/* Hero Section */}
      <section className="bg-white py-12 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl mb-4">
              Discover the Best AI Tools
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-8">
              Browse, search, and find the perfect AI tools for your needs. 
              From productivity to creativity, we've got you covered.
            </p>
            
            <div className="max-w-2xl mx-auto">
              <SearchBar
                value={searchQuery}
                onChange={setSearchQuery}
                onSearch={handleSearch}
              />
              
              {/* Search Results Preview */}
              {searchQuery && searchResults.length > 0 && (
                <div className="mt-4 bg-white border border-slate-200 rounded-lg shadow-sm max-h-64 overflow-y-auto">
                  {searchResults.slice(0, 5).map((tool) => (
                    <Link
                      key={tool.id}
                      href={`/tools/${tool.id}`}
                      className="flex items-center p-3 hover:bg-slate-50 border-b border-slate-100 last:border-b-0"
                    >
                      <div className="flex-1">
                        <div className="font-medium text-slate-900">{tool.name}</div>
                        <div className="text-sm text-slate-600">
                          {getCategoriesByIds(tool.categoryIds || []).map(cat => cat.name).join(', ')}
                        </div>
                      </div>
                      <Badge variant="secondary" className="ml-2">
                        {tool.pricing}
                      </Badge>
                    </Link>
                  ))}
                  {searchResults.length > 5 && (
                    <div className="p-3 text-center text-sm text-slate-500">
                      +{searchResults.length - 5} more results
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Category Grid */}
        <section className="mb-12">
          <h3 className="text-2xl font-semibold text-slate-900 mb-6">
            Browse by Category
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </section>

        {/* Featured Tools */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-semibold text-slate-900">
              Featured AI Tools
            </h3>
            <Link href="/tools" className="text-blue-600 hover:text-blue-700 font-medium">
              View all <ArrowRight className="inline h-4 w-4 ml-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} showModal />
            ))}
          </div>
        </section>

        {/* Recently Added */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-semibold text-slate-900">
              Recently Added
            </h3>
            <Link href="/tools" className="text-blue-600 hover:text-blue-700 font-medium">
              View all <ArrowRight className="inline h-4 w-4 ml-1" />
            </Link>
          </div>

          <Card>
            <CardContent className="p-0 divide-y divide-slate-200">
              {recentTools.map((tool) => (
                <Link
                  key={tool.id}
                  href={`/tools/${tool.id}`}
                  className="block p-6 hover:bg-slate-50 transition-colors group"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-teal-700 rounded-lg flex items-center justify-center mr-4 text-white">
                        {tool.name.charAt(0)}
                      </div>
                      <div>
                        <h4 className="font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">
                          {tool.name}
                        </h4>
                        <p className="text-slate-600 text-sm">{tool.description}</p>
                        <div className="flex items-center mt-1 space-x-2">
                          <span className="text-xs text-slate-500">
                            {getCategoriesByIds(tool.categoryIds || []).map(cat => cat.name).join(', ')}
                          </span>
                          <span className="text-slate-300">•</span>
                          <Badge variant="secondary" className="text-xs">
                            {tool.pricing}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="flex space-x-1">
                        {tool.tags.slice(0, 2).map((tag) => (
                          <Badge key={tag} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      <ExternalLink className="h-4 w-4 text-slate-400 group-hover:text-blue-600 transition-colors" />
                    </div>
                  </div>
                </Link>
              ))}
            </CardContent>
          </Card>
        </section>
      </main>

      <Footer />
    </div>
  );
}
