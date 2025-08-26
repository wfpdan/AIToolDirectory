import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Bookmark } from "lucide-react";
import type { Tool } from "@shared/schema";
import { useCategories, useCategoryMap } from "@/hooks/use-categories";

interface ToolModalProps {
  tool: Tool;
  isOpen: boolean;
  onClose: () => void;
}

export function ToolModal({ tool, isOpen, onClose }: ToolModalProps) {
  const { data: categories = [] } = useCategories();
  const { getCategoriesByIds } = useCategoryMap(categories);
  
  // No need to get categories by ID anymore, use categories directly
  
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

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-screen overflow-y-auto">
        <DialogHeader>
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl flex items-center justify-center mr-4 text-white text-2xl">
                {getIconForTool(tool.name)}
              </div>
              <div>
                <DialogTitle className="text-2xl font-bold text-slate-900">
                  {tool.name}
                </DialogTitle>
                <DialogDescription className="text-slate-600">
                  {tool.categories.slice(0, 3).join(', ')}
                </DialogDescription>
              </div>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          <div>
            <h3 className="font-semibold text-slate-900 mb-2">Description</h3>
            <p className="text-slate-600">{tool.description}</p>
          </div>

          <div>
            <h3 className="font-semibold text-slate-900 mb-3">Details</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="text-sm text-slate-500">Categories</span>
                <div className="flex flex-wrap gap-1 mt-1">
                  {tool.categories.slice(0, 4).map((category) => (
                    <Badge key={category} variant="outline">
                      {category}
                    </Badge>
                  ))}
                </div>
              </div>
              <div>
                <span className="text-sm text-slate-500">Pricing</span>
                <div className="mt-1">
                  <Badge className={getPricingColor(tool.pricing)} variant="secondary">
                    {tool.pricing}
                  </Badge>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-slate-900 mb-3">All Categories</h3>
            <div className="flex flex-wrap gap-2">
              {tool.categories.map((category) => (
                <Badge key={category} variant="secondary">
                  {category}
                </Badge>
              ))}
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button asChild className="flex-1 bg-blue-600 hover:bg-blue-700">
              <a href={tool.website} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="mr-2 h-4 w-4" />
                Visit Website
              </a>
            </Button>
            <Button variant="outline" className="px-6">
              <Bookmark className="mr-2 h-4 w-4" />
              Save
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
