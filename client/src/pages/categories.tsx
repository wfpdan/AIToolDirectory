import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { CategoryCard } from "@/components/category-card";
import { useCategories } from "@/hooks/use-tools";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Plus } from "lucide-react";

export default function CategoriesPage() {
  const { data: categories = [], isLoading } = useCategories();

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
              Browse Categories
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-8">
              Explore AI tools organized by category. Each category contains curated tools 
              specifically designed for different use cases and workflows.
            </p>
            
            <div className="flex justify-center">
              <Button asChild className="bg-blue-600 hover:bg-blue-700">
                <Link href="/manage-categories">
                  <Plus className="mr-2 h-4 w-4" />
                  Manage Categories
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Categories Grid */}
        <section>
          {categories.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {categories.map((category) => (
                <CategoryCard key={category.id} category={category} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <h3 className="text-lg font-semibold text-slate-900 mb-2">No categories found</h3>
              <p className="text-slate-600 mb-4">
                Get started by creating your first category.
              </p>
              <Button asChild>
                <Link href="/manage-categories">
                  <Plus className="mr-2 h-4 w-4" />
                  Create Category
                </Link>
              </Button>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}