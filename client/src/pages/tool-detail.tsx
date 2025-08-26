import { useRoute, Link } from "wouter";
import { ArrowLeft, ExternalLink, Bookmark, Share2 } from "lucide-react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useTool, useTools } from "@/hooks/use-tools";

export default function ToolDetailPage() {
  const [, params] = useRoute("/tools/:id");
  const toolId = params?.id || "";
  
  const { data: tool, isLoading: toolLoading } = useTool(toolId);
  const { data: allTools = [] } = useTools();

  const relatedTools = allTools
    .filter(t => t.id !== toolId && t.categories.some(cat => tool?.categories.includes(cat)))
    .slice(0, 3);

  const getPricingColor = (pricing: string) => {
    switch (pricing) {
      case "free":
        return "bg-green-100 text-green-800";
      case "freemium":
        return "bg-yellow-100 text-yellow-800";
      case "paid":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getIconForTool = (name: string) => {
    const iconMap: Record<string, string> = {
      ChatGPT: "💬",
      MidJourney: "🎨",
      "Perplexity AI": "🔍",
      Jasper: "✍️",
      "Notion AI": "📝",
      "Runway ML": "🎬",
      Canva: "🎨",
      Grammarly: "📝",
      Descript: "🎙️",
      Ideogram: "🖼️",
    };
    return iconMap[name] || "🤖";
  };

  if (toolLoading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">Loading...</div>
        </div>
      </div>
    );
  }

  if (!tool) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-slate-900 mb-4">Tool Not Found</h1>
            <p className="text-slate-600 mb-8">The requested AI tool could not be found.</p>
            <Link href="/">
              <Button>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Go Home
              </Button>
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <ol className="flex items-center space-x-2 text-sm text-slate-600">
            <li><Link href="/" className="hover:text-slate-900">Home</Link></li>
            <li>/</li>
            <li><Link href="/tools" className="hover:text-slate-900">Tools</Link></li>
            <li>/</li>
            <li className="text-slate-900">{tool.name}</li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <Card className="mb-8">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl flex items-center justify-center mr-4 text-white text-2xl">
                      {getIconForTool(tool.name)}
                    </div>
                    <div>
                      <CardTitle className="text-3xl mb-2">{tool.name}</CardTitle>
                      <div className="flex items-center space-x-3">
                        <span className="text-slate-600">{tool.categories[0] || 'Uncategorized'}</span>
                        <Badge className={getPricingColor(tool.pricing)} variant="secondary">
                          {tool.pricing}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm">
                      <Share2 className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Bookmark className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-3">Description</h3>
                    <p className="text-slate-600 leading-relaxed">{tool.description}</p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-3">Categories</h3>
                    <div className="flex flex-wrap gap-2">
                      {tool.categories.map((category) => (
                        <Badge key={category} variant="secondary">
                          {category}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 border-t border-slate-200">
                    <Button asChild size="lg" className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700">
                      <a href={tool.website} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="mr-2 h-5 w-5" />
                        Visit {tool.name}
                      </a>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>Tool Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <span className="text-sm font-medium text-slate-500">Primary Category</span>
                  <p className="text-slate-900">{tool.categories[0] || 'Uncategorized'}</p>
                </div>
                <div>
                  <span className="text-sm font-medium text-slate-500">Pricing Model</span>
                  <div className="mt-1">
                    <Badge className={getPricingColor(tool.pricing)} variant="secondary">
                      {tool.pricing}
                    </Badge>
                  </div>
                </div>
                <div>
                  <span className="text-sm font-medium text-slate-500">Website</span>
                  <a 
                    href={tool.website} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="block text-blue-600 hover:text-blue-700 text-sm mt-1 break-all"
                  >
                    {tool.website}
                  </a>
                </div>
              </CardContent>
            </Card>

            {/* Related Tools */}
            {relatedTools.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Related Tools</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {relatedTools.map((relatedTool) => (
                    <Link
                      key={relatedTool.id}
                      href={`/tools/${relatedTool.id}`}
                      className="block p-3 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
                    >
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center mr-3 text-white text-sm">
                          {relatedTool.name.charAt(0)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-slate-900 truncate">
                            {relatedTool.name}
                          </p>
                          <p className="text-sm text-slate-600 truncate">
                            {relatedTool.description}
                          </p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
