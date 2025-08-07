import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { 
  LayoutDashboard, 
  Grid3x3, 
  Terminal, 
  SplitSquareHorizontal,
  Sidebar
} from "lucide-react";

const designOptions = [
  {
    id: "sidebar",
    name: "Sidebar Navigation",
    description: "Traditional dashboard with left sidebar navigation",
    icon: Sidebar,
    features: ["Fixed navigation", "Organized sections", "Clean hierarchy"],
    recommended: true
  },
  {
    id: "tabs",
    name: "Tab-Based Layout",
    description: "Modern horizontal tab navigation",
    icon: LayoutDashboard,
    features: ["Clean interface", "Easy switching", "Mobile friendly"],
    recommended: false
  },
  {
    id: "widgets",
    name: "Widget Dashboard",
    description: "Customizable widget-based interface",
    icon: Grid3x3,
    features: ["Customizable layout", "Drag & drop", "Personalized view"],
    recommended: false
  },
  {
    id: "command",
    name: "Command-Driven",
    description: "Search and command palette focused",
    icon: Terminal,
    features: ["Keyboard shortcuts", "Quick actions", "Power user friendly"],
    recommended: false
  },
  {
    id: "splitpane",
    name: "Split Pane View",
    description: "Multi-panel analysis interface",
    icon: SplitSquareHorizontal,
    features: ["Detailed analysis", "Resizable panels", "Data comparison"],
    recommended: false
  }
];

interface DesignSelectorProps {
  currentDesign: string;
  onDesignChange: (design: string) => void;
}

export function DesignSelector({ currentDesign, onDesignChange }: DesignSelectorProps) {
  return (
    <div className="space-y-6">
      <div>
        <h1>Design Options</h1>
        <p className="text-muted-foreground">
          Choose your preferred dashboard layout and navigation style
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {designOptions.map((option) => (
          <Card 
            key={option.id}
            className={`cursor-pointer transition-all hover:shadow-md ${
              currentDesign === option.id ? 'ring-2 ring-primary' : ''
            }`}
            onClick={() => onDesignChange(option.id)}
          >
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <option.icon className="w-6 h-6" />
                  <span>{option.name}</span>
                </div>
                {option.recommended && (
                  <Badge variant="secondary" className="bg-green-100 text-green-800">
                    Recommended
                  </Badge>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                {option.description}
              </p>
              <div className="space-y-2">
                {option.features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </div>
              <Button 
                variant={currentDesign === option.id ? "default" : "outline"}
                size="sm" 
                className="w-full mt-4"
                onClick={(e) => {
                  e.stopPropagation();
                  onDesignChange(option.id);
                }}
              >
                {currentDesign === option.id ? "Current Design" : "Use This Design"}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}