import { Badge } from "./ui/badge";
import { Tabs, TabsList, TabsTrigger } from "./ui/tabs";
import { 
  LayoutDashboard, 
  Server, 
  Building2, 
  Calendar, 
  AlertTriangle, 
  FileText 
} from "lucide-react";

const navigationTabs = [
  {
    id: "overview",
    label: "Overview",
    icon: LayoutDashboard,
    badge: null
  },
  {
    id: "itgc",
    label: "IT Controls",
    icon: Server,
    badge: { text: "23", variant: "destructive" as const }
  },
  {
    id: "business",
    label: "Business Controls", 
    icon: Building2,
    badge: { text: "7", variant: "secondary" as const }
  },
  {
    id: "testing",
    label: "Testing Calendar",
    icon: Calendar,
    badge: { text: "Due", variant: "outline" as const }
  },
  {
    id: "risk",
    label: "Risk Assessment",
    icon: AlertTriangle,
    badge: { text: "High", variant: "destructive" as const }
  },
  {
    id: "reports",
    label: "Reports",
    icon: FileText,
    badge: null
  }
];

interface TabNavigationProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

export function TabNavigation({ activeSection, onSectionChange }: TabNavigationProps) {
  return (
    <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-6">
        <Tabs value={activeSection} onValueChange={onSectionChange}>
          <TabsList className="h-auto bg-transparent p-0 w-full justify-start">
            {navigationTabs.map((tab) => (
              <TabsTrigger
                key={tab.id}
                value={tab.id}
                className="relative h-14 rounded-none border-b-2 border-transparent bg-transparent px-6 pb-3 pt-3 data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none"
              >
                <div className="flex items-center space-x-2">
                  <tab.icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{tab.label}</span>
                  {tab.badge && (
                    <Badge variant={tab.badge.variant} className="ml-2">
                      {tab.badge.text}
                    </Badge>
                  )}
                </div>
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>
    </div>
  );
}