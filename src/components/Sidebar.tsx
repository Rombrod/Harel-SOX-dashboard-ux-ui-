import { useState } from "react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Card, CardContent } from "./ui/card";
import { Separator } from "./ui/separator";
import { 
  LayoutDashboard, 
  Shield, 
  Building2, 
  Calendar, 
  AlertTriangle, 
  FileText, 
  TrendingUp, 
  Users, 
  Settings,
  ChevronRight,
  Server,
  DollarSign,
  Clock,
  Target
} from "lucide-react";

const navigationItems = [
  {
    title: "Overview",
    icon: LayoutDashboard,
    id: "overview",
    badge: null
  },
  {
    title: "IT General Controls",
    icon: Server,
    id: "itgc",
    badge: { text: "23", variant: "destructive" as const }
  },
  {
    title: "Business Controls",
    icon: Building2,
    id: "business",
    badge: { text: "7", variant: "secondary" as const }
  },
  {
    title: "Testing Calendar",
    icon: Calendar,
    id: "testing",
    badge: { text: "Due", variant: "outline" as const }
  },
  {
    title: "Risk Assessment",
    icon: AlertTriangle,
    id: "risk",
    badge: { text: "High", variant: "destructive" as const }
  },
  {
    title: "Reports",
    icon: FileText,
    id: "reports",
    badge: null
  }
];

const quickActions = [
  {
    title: "Create Control",
    icon: Shield,
    action: "create-control"
  },
  {
    title: "Schedule Test",
    icon: Clock,
    action: "schedule-test"
  },
  {
    title: "Risk Review",
    icon: Target,
    action: "risk-review"
  }
];

const complianceAreas = [
  {
    name: "Financial Reporting",
    controls: 45,
    status: "good",
    risk: "Low"
  },
  {
    name: "IT Security",
    controls: 28,
    status: "attention",
    risk: "High"
  },
  {
    name: "Data Privacy",
    controls: 12,
    status: "good",
    risk: "Medium"
  },
  {
    name: "Access Management",
    controls: 19,
    status: "critical",
    risk: "High"
  }
];

interface SidebarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

export function Sidebar({ activeSection, onSectionChange }: SidebarProps) {
  return (
    <aside className="w-80 bg-sidebar border-r border-sidebar-border flex flex-col h-full">
      {/* Navigation */}
      <div className="p-6 space-y-4">
        <div>
          <h3 className="text-sidebar-foreground mb-3">Navigation</h3>
          <nav className="space-y-1">
            {navigationItems.map((item) => (
              <Button
                key={item.id}
                variant={activeSection === item.id ? "default" : "ghost"}
                className={`w-full justify-between h-10 ${
                  activeSection === item.id 
                    ? "bg-sidebar-primary text-sidebar-primary-foreground" 
                    : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                }`}
                onClick={() => onSectionChange(item.id)}
              >
                <div className="flex items-center space-x-3">
                  <item.icon className="w-4 h-4" />
                  <span>{item.title}</span>
                </div>
                {item.badge && (
                  <Badge variant={item.badge.variant} className="ml-auto">
                    {item.badge.text}
                  </Badge>
                )}
              </Button>
            ))}
          </nav>
        </div>

        <Separator className="bg-sidebar-border" />

        {/* Quick Actions */}
        <div>
          <h3 className="text-sidebar-foreground mb-3">Quick Actions</h3>
          <div className="space-y-2">
            {quickActions.map((action) => (
              <Button
                key={action.action}
                variant="outline"
                size="sm"
                className="w-full justify-start border-sidebar-border text-sidebar-foreground hover:bg-sidebar-accent"
              >
                <action.icon className="w-4 h-4 mr-2" />
                {action.title}
              </Button>
            ))}
          </div>
        </div>

        <Separator className="bg-sidebar-border" />

        {/* Compliance Areas Summary */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sidebar-foreground">Compliance Areas</h3>
            <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
              <ChevronRight className="w-3 h-3" />
            </Button>
          </div>
          <div className="space-y-3">
            {complianceAreas.map((area) => (
              <Card key={area.name} className="bg-sidebar-accent border-sidebar-border">
                <CardContent className="p-3">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-sidebar-accent-foreground">{area.name}</span>
                      <Badge 
                        variant={
                          area.status === "good" ? "secondary" : 
                          area.status === "attention" ? "outline" : 
                          "destructive"
                        }
                        className={`text-xs ${
                          area.status === "attention" ? "text-orange-600 border-orange-600" : ""
                        }`}
                      >
                        {area.risk}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-sidebar-accent-foreground">{area.controls} controls</span>
                      <div className={`w-2 h-2 rounded-full ${
                        area.status === "good" ? "bg-green-500" :
                        area.status === "attention" ? "bg-orange-500" :
                        "bg-red-500"
                      }`} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="mt-auto p-6 border-t border-sidebar-border">
        <Button variant="ghost" className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent">
          <Settings className="w-4 h-4 mr-2" />
          Settings
        </Button>
      </div>
    </aside>
  );
}