import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Card, CardContent } from "./ui/card";
import { Separator } from "./ui/separator";
import { ScrollArea } from "./ui/scroll-area";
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
  Target,
  CheckCircle,
  Bell,
  Activity
} from "lucide-react";

const navigationItems = [
  {
    titleKey: "Overview",
    icon: LayoutDashboard,
    id: "overview",
    badge: null
  },
  {
    titleKey: "IT_General_Controls",
    icon: Server,
    id: "itgc",
    badge: { text: "23", variant: "destructive" as const }
  },
  {
    titleKey: "Business_Controls",
    icon: Building2,
    id: "business",
    badge: { text: "7", variant: "secondary" as const }
  },
  {
    titleKey: "Testing_Calendar",
    icon: Calendar,
    id: "testing",
    badge: { textKey: "Due", variant: "outline" as const }
  },
  {
    titleKey: "Risk_Assessment",
    icon: AlertTriangle,
    id: "risk",
    badge: { textKey: "High", variant: "destructive" as const }
  },
  {
    titleKey: "Reports",
    icon: FileText,
    id: "reports",
    badge: null
  }
];

const quickActions = [
  {
    titleKey: "Create_Control",
    icon: Shield,
    action: "create-control",
    shortcut: "Ctrl+N"
  },
  {
    titleKey: "Schedule_Test",
    icon: Clock,
    action: "schedule-test",
    shortcut: "Ctrl+T"
  },
  {
    titleKey: "Risk_Review",
    icon: Target,
    action: "risk-review",
    shortcut: "Ctrl+R"
  }
];

const recentActivity = [
  {
    id: 1,
    title: "Control AC-001 updated",
    time: "2 hours ago",
    user: "Sarah Chen",
    type: "update",
    icon: FileText
  },
  {
    id: 2,
    title: "Testing completed for Rev-Cycle",
    time: "4 hours ago", 
    user: "Mike Johnson",
    type: "test",
    icon: CheckCircle
  },
  {
    id: 3,
    title: "New deficiency reported",
    time: "1 day ago",
    user: "Alex Rodriguez", 
    type: "alert",
    icon: AlertTriangle
  },
  {
    id: 4,
    title: "Q3 cycle planning started",
    time: "2 days ago",
    user: "Emily Watson",
    type: "planning",
    icon: Calendar
  }
];

const alerts = [
  {
    id: 1,
    title: "3 controls overdue for testing",
    severity: "high",
    time: "2 hours ago",
    action: "View Controls"
  },
  {
    id: 2,
    title: "Q3 ITGC review cycle starting",
    severity: "medium", 
    time: "1 day ago",
    action: "Review Schedule"
  },
  {
    id: 3,
    title: "Monthly compliance report ready",
    severity: "low",
    time: "3 days ago",
    action: "Download Report"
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

interface EnhancedSidebarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

export function EnhancedSidebar({ activeSection, onSectionChange }: EnhancedSidebarProps) {
  const { t } = useTranslation();
  const [showRecentActivity, setShowRecentActivity] = useState(true);
  const [showAlerts, setShowAlerts] = useState(true);

  return (
    <aside className="w-80 flex-shrink-0 bg-sidebar border-r border-sidebar-border flex flex-col h-full">
      <ScrollArea className="flex-1">
        <div className="p-6 space-y-6">
          {/* Navigation */}
          <div>
            <h3 className="text-sidebar-foreground mb-3">{t('Navigation')}</h3>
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
                  <div className="flex items-center gap-3">
                    <item.icon className="w-4 h-4" />
                    <span>{t(item.titleKey)}</span>
                  </div>
                  {item.badge && (
                    <Badge variant={item.badge.variant} className="ms-auto">
                      {item.badge.textKey ? t(item.badge.textKey) : item.badge.text}
                    </Badge>
                  )}
                </Button>
              ))}
            </nav>
          </div>

          <Separator className="bg-sidebar-border" />

          {/* Quick Actions */}
          <div>
            <h3 className="text-sidebar-foreground mb-3">{t('Quick_Actions')}</h3>
            <div className="space-y-2">
              {quickActions.map((action) => (
                <Button
                  key={action.action}
                  variant="outline"
                  size="sm"
                  className="w-full justify-between border-sidebar-border text-sidebar-foreground hover:bg-sidebar-accent"
                >
                  <div className="flex items-center gap-2">
                    <action.icon className="w-4 h-4" />
                    <span>{t(action.titleKey)}</span>
                  </div>
                  <kbd className="pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground opacity-100">
                    {action.shortcut}
                  </kbd>
                </Button>
              ))}
            </div>
          </div>

          <Separator className="bg-sidebar-border" />

          {/* Alerts */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sidebar-foreground flex items-center gap-2">
                <Bell className="w-4 h-4" />
                <span>{t('Alerts')}</span>
              </h3>
              <Button 
                variant="ghost" 
                size="sm" 
                className="h-6 w-6 p-0"
                onClick={() => setShowAlerts(!showAlerts)}
              >
                <ChevronRight className={`w-3 h-3 transition-transform ${showAlerts ? 'rotate-90' : ''}`} />
              </Button>
            </div>
            {showAlerts && (
              <div className="space-y-2">
                {alerts.slice(0, 3).map((alert) => (
                  <Card key={alert.id} className="bg-sidebar-accent border-sidebar-border">
                    <CardContent className="p-3">
                      <div className="space-y-2">
                        <div className="flex items-start gap-2">
                          <div className={`w-2 h-2 rounded-full mt-2 ${
                            alert.severity === "high" ? "bg-red-500" :
                            alert.severity === "medium" ? "bg-orange-500" : "bg-blue-500"
                          }`} />
                          <div className="flex-1">
                            <p className="text-xs text-sidebar-accent-foreground">{alert.title}</p>
                            <p className="text-xs text-muted-foreground">{alert.time}</p>
                          </div>
                        </div>
                        <Button variant="outline" size="sm" className="w-full h-6 text-xs">
                          {alert.action}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>

          <Separator className="bg-sidebar-border" />

          {/* Recent Activity */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sidebar-foreground flex items-center gap-2">
                <Activity className="w-4 h-4" />
                <span>{t('Recent_Activity')}</span>
              </h3>
              <Button 
                variant="ghost" 
                size="sm" 
                className="h-6 w-6 p-0"
                onClick={() => setShowRecentActivity(!showRecentActivity)}
              >
                <ChevronRight className={`w-3 h-3 transition-transform ${showRecentActivity ? 'rotate-90' : ''}`} />
              </Button>
            </div>
            {showRecentActivity && (
              <div className="space-y-2">
                {recentActivity.slice(0, 4).map((activity) => (
                  <div key={activity.id} className="flex items-start gap-3 p-2 rounded-md hover:bg-sidebar-accent cursor-pointer">
                    <activity.icon className={`w-4 h-4 mt-0.5 ${
                      activity.type === "alert" ? "text-red-500" :
                      activity.type === "test" ? "text-green-500" :
                      activity.type === "update" ? "text-blue-500" : "text-orange-500"
                    }`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-sidebar-accent-foreground truncate">{activity.title}</p>
                      <p className="text-xs text-muted-foreground">{activity.time} by {activity.user}</p>
                    </div>
                  </div>
                ))}
                <Button variant="ghost" size="sm" className="w-full h-6 text-xs">
                  {t('View_All_Activity')}
                </Button>
              </div>
            )}
          </div>

          <Separator className="bg-sidebar-border" />

          {/* Compliance Areas Summary */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sidebar-foreground">{t('Compliance_Areas')}</h3>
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
      </ScrollArea>

      {/* Bottom Section */}
      <div className="p-6 border-t border-sidebar-border">
        <Button variant="ghost" className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent">
          <Settings className="w-4 h-4 me-2" />
          {t('Settings')}
        </Button>
      </div>
    </aside>
  );
}