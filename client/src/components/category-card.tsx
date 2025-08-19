import { Link } from "wouter";
import { ArrowRight, ServerCog, Palette, Gamepad2, GraduationCap, TrendingUp, Code } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import type { Category } from "@shared/schema";

interface CategoryCardProps {
  category: Category;
}

const iconMap = {
  ServerCog,
  Palette,
  Gamepad2,
  GraduationCap,
  TrendingUp,
  Code,
};

const colorMap = {
  blue: "bg-blue-500 bg-opacity-10 text-blue-600",
  emerald: "bg-emerald-500 bg-opacity-10 text-emerald-600",
  purple: "bg-purple-500 bg-opacity-10 text-purple-600",
  orange: "bg-orange-500 bg-opacity-10 text-orange-600",
  green: "bg-green-500 bg-opacity-10 text-green-600",
};

export function CategoryCard({ category }: CategoryCardProps) {
  const IconComponent = iconMap[category.icon as keyof typeof iconMap] || ServerCog;
  const colorClass = colorMap[category.color as keyof typeof colorMap] || colorMap.blue;

  return (
    <Link href={`/categories/${category.slug}`}>
      <Card className="hover:shadow-md transition-shadow cursor-pointer group">
        <CardContent className="p-6">
          <div className="flex items-center mb-3">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center mr-3 ${colorClass}`}>
              <IconComponent className="h-5 w-5" />
            </div>
            <h4 className="font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">
              {category.name}
            </h4>
          </div>
          <p className="text-slate-600 text-sm mb-3">
            {category.description}
          </p>
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-500">
              {category.toolCount} tools
            </span>
            <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-blue-600 transition-colors" />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
