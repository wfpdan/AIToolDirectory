import { Link } from "wouter";
import { ExternalLink } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Tool } from "@shared/schema";
import { useState } from "react";
import { ToolModal } from "./tool-modal";
import { useCategories, useCategoryMap } from "@/hooks/use-categories";

interface ToolCardProps {
  tool: Tool;
  showModal?: boolean;
}

export function ToolCard({ tool, showModal = false }: ToolCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { data: categories = [] } = useCategories();
  const { getCategoriesByIds } = useCategoryMap(categories);
  
  const toolCategories = tool.categories.slice(0, 3); // Show first 3 categories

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
    // Simple icon mapping based on tool name/category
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

  const handleCardClick = () => {
    if (showModal) {
      setIsModalOpen(true);
    }
  };

  const cardContent = (
    <Card 
      className="overflow-hidden hover:shadow-lg transition-shadow group cursor-pointer"
      onClick={handleCardClick}
    >
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl flex items-center justify-center mr-3 text-white text-lg">
              {getIconForTool(tool.name)}
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">
                {tool.name}
              </h4>
              <div className="flex flex-wrap gap-1 mt-1">
                {toolCategories.slice(0, 2).map((category) => (
                  <Badge key={category} variant="outline" className="text-xs">
                    {category}
                  </Badge>
                ))}
                {toolCategories.length > 2 && (
                  <Badge variant="outline" className="text-xs">
                    +{toolCategories.length - 2}
                  </Badge>
                )}
              </div>
            </div>
          </div>
          <Badge className={getPricingColor(tool.pricing)} variant="secondary">
            {tool.pricing}
          </Badge>
        </div>
        
        <p className="text-slate-600 text-sm mb-4 line-clamp-2">
          {tool.description}
        </p>
        
        <div className="flex items-center justify-between">
          <div className="flex flex-wrap gap-1">
            {tool.categories.slice(3, 6).map((category) => (
              <Badge key={category} variant="secondary" className="text-xs">
                {category}
              </Badge>
            ))}
          </div>
          <ExternalLink className="h-4 w-4 text-slate-400 group-hover:text-blue-600 transition-colors" />
        </div>
      </CardContent>
    </Card>
  );

  return (
    <>
      {showModal ? (
        cardContent
      ) : (
        <Link href={`/tools/${tool.id}`}>
          {cardContent}
        </Link>
      )}
      
      {showModal && (
        <ToolModal 
          tool={tool} 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)} 
        />
      )}
    </>
  );
}
