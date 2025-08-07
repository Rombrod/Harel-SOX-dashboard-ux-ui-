import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Command, CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator } from "./ui/command";
import { 
  Search, 
  Plus, 
  Filter, 
  MoreHorizontal, 
  Server, 
  Building2, 
  Calendar, 
  AlertTriangle,
  FileText,
  Clock,
  Target,
  CheckCircle,
  Zap
} from "lucide-react";

const quickActions = [
  { 
    id: "create-control", 
    label: "Create New Control", 
    icon: Plus, 
    category: "Actions",
    shortcut: "Ctrl+N"
  },
  { 
    id: "schedule-test", 
    label: "Schedule Testing", 
    icon: Calendar, 
    category: "Actions",
    shortcut: "Ctrl+T"
  },
  { 
    id: "risk-assessment", 
    label: "Risk Assessment", 
    icon: Target, 
    category: "Actions",
    shortcut: "Ctrl+R"
  },
  { 
    id: "itgc-controls", 
    label: "View ITGC Controls", 
    icon: Server, 
    category: "Navigation",
    shortcut: "Alt+I"
  },
  { 
    id: "business-controls", 
    label: "View Business Controls", 
    icon: Building2, 
    category: "Navigation",
    shortcut: "Alt+B"
  },
  { 
    id: "testing-calendar", 
    label: "Testing Calendar", 
    icon: Calendar, 
    category: "Navigation",
    shortcut: "Alt+C"
  }
];

const recentItems = [
  { id: "CTRL-001", name: "User Access Review", type: "ITGC", status: "Effective" },
  { id: "BIZ-002", name: "Revenue Recognition", type: "Business", status: "Needs Attention" },
  { id: "CTRL-004", name: "Database Access", type: "ITGC", status: "Deficient" },
  { id: "BIZ-005", name: "Expense Approval", type: "Business", status: "Overdue" }
];

const alerts = [
  { id: 1, title: "3 controls overdue for testing", severity: "high", time: "2 hours ago" },
  { id: 2, title: "Q3 ITGC review cycle starting", severity: "medium", time: "1 day ago" },
  { id: 3, title: "New compliance requirement published", severity: "low", time: "3 days ago" }
];

interface CommandDashboardProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

export function CommandDashboard({ activeSection, onSectionChange }: CommandDashboardProps) {
  const [open, setOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const handleCommand = (commandId: string) => {
    console.log(`Executing command: ${commandId}`);
    setOpen(false);
    
    // Handle navigation commands
    if (commandId === "itgc-controls") onSectionChange("itgc");
    if (commandId === "business-controls") onSectionChange("business");
    if (commandId === "testing-calendar") onSectionChange("testing");
  };

  return (
    <div className="space-y-6">
      {/* Command Bar */}
      <div className="sticky top-0 z-40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
        <div className="flex items-center space-x-4 p-6">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Search controls, tests, or type a command..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onFocus={() => setOpen(true)}
              className="pl-10"
            />
          </div>
          
          <Button variant="outline" onClick={() => setOpen(true)}>
            <Zap className="w-4 h-4 mr-2" />
            Quick Actions
          </Button>
        </div>
      </div>

      {/* Command Dialog */}
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Type a command or search..." />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          
          <CommandGroup heading="Quick Actions">
            {quickActions.map((action) => (
              <CommandItem key={action.id} onSelect={() => handleCommand(action.id)}>
                <action.icon className="mr-2 h-4 w-4" />
                <span>{action.label}</span>
                <span className="ml-auto text-xs text-muted-foreground">{action.shortcut}</span>
              </CommandItem>
            ))}
          </CommandGroup>
          
          <CommandSeparator />
          
          <CommandGroup heading="Recent Controls">
            {recentItems.map((item) => (
              <CommandItem key={item.id}>
                <FileText className="mr-2 h-4 w-4" />
                <span>{item.name}</span>
                <Badge variant="outline" className="ml-auto">
                  {item.type}
                </Badge>
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </CommandDialog>

      {/* Dashboard Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Stats */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5 text-green-500" />
              <span>Quick Overview</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm">Overall Compliance</span>
              <span className="font-medium text-green-600">96%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Active Controls</span>
              <span className="font-medium">847</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Pending Tests</span>
              <span className="font-medium text-orange-600">23</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Risk Issues</span>
              <span className="font-medium text-red-600">7</span>
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Clock className="w-5 h-5 text-blue-500" />
              <span>Recent Activity</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentItems.map((item) => (
                <div key={item.id} className="flex items-center space-x-3 p-2 hover:bg-muted rounded-md cursor-pointer">
                  <div className="w-2 h-2 bg-blue-500 rounded-full" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">{item.name}</p>
                    <p className="text-xs text-muted-foreground">{item.id}</p>
                  </div>
                  <Badge variant={item.status === "Effective" ? "secondary" : 
                                item.status === "Needs Attention" ? "outline" : "destructive"}
                         className={item.status === "Needs Attention" ? "text-orange-600 border-orange-600" : ""}>
                    {item.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Alerts */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <AlertTriangle className="w-5 h-5 text-orange-500" />
              <span>Alerts & Notifications</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {alerts.map((alert) => (
                <div key={alert.id} className="flex items-start space-x-3 p-3 border rounded-md">
                  <div className={`w-2 h-2 rounded-full mt-2 ${
                    alert.severity === "high" ? "bg-red-500" :
                    alert.severity === "medium" ? "bg-orange-500" : "bg-blue-500"
                  }`} />
                  <div className="flex-1">
                    <p className="text-sm">{alert.title}</p>
                    <p className="text-xs text-muted-foreground">{alert.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {quickActions.slice(0, 6).map((action) => (
          <Card key={action.id} className="cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => handleCommand(action.id)}>
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <action.icon className="w-8 h-8 text-primary" />
                <div>
                  <p className="font-medium">{action.label}</p>
                  <p className="text-sm text-muted-foreground">{action.shortcut}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}