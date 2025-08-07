import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { 
  Grid3x3, 
  Settings, 
  Plus, 
  Maximize2, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle, 
  Clock,
  DollarSign,
  Server,
  Building2,
  Calendar
} from "lucide-react";

const widgets = [
  {
    id: "compliance-overview",
    title: "Compliance Overview",
    type: "metric",
    size: "small",
    data: {
      value: "96%",
      trend: "+2.1%",
      icon: CheckCircle,
      color: "green"
    }
  },
  {
    id: "active-controls",
    title: "Active Controls",
    type: "metric", 
    size: "small",
    data: {
      value: "847",
      trend: "+12",
      icon: Server,
      color: "blue"
    }
  },
  {
    id: "pending-tests",
    title: "Pending Tests",
    type: "metric",
    size: "small", 
    data: {
      value: "23",
      trend: "Due Soon",
      icon: Clock,
      color: "orange"
    }
  },
  {
    id: "risk-issues",
    title: "Risk Issues",
    type: "metric",
    size: "small",
    data: {
      value: "7",
      trend: "High Priority", 
      icon: AlertTriangle,
      color: "red"
    }
  },
  {
    id: "compliance-trend",
    title: "Compliance Trend",
    type: "chart",
    size: "large",
    data: [
      { month: 'Jan', value: 85 },
      { month: 'Feb', value: 88 },
      { month: 'Mar', value: 87 },
      { month: 'Apr', value: 91 },
      { month: 'May', value: 94 },
      { month: 'Jun', value: 96 }
    ]
  },
  {
    id: "control-distribution",
    title: "Control Distribution", 
    type: "pie",
    size: "medium",
    data: [
      { name: 'ITGC', value: 35, color: '#3b82f6' },
      { name: 'Business', value: 40, color: '#22c55e' },
      { name: 'Manual', value: 25, color: '#f59e0b' }
    ]
  },
  {
    id: "upcoming-deadlines",
    title: "Upcoming Deadlines",
    type: "list",
    size: "medium",
    data: [
      { name: "Q2 Testing Phase", date: "Aug 15", status: "urgent" },
      { name: "IT Controls Review", date: "Aug 20", status: "warning" },
      { name: "Financial Close", date: "Aug 31", status: "normal" }
    ]
  },
  {
    id: "risk-areas",
    title: "Top Risk Areas",
    type: "progress",
    size: "medium",
    data: [
      { area: "IT Security", risk: 85, color: "red" },
      { area: "Revenue Recognition", risk: 60, color: "orange" },
      { area: "Inventory", risk: 30, color: "green" }
    ]
  }
];

interface WidgetDashboardProps {
  activeSection: string;
}

export function WidgetDashboard({ activeSection }: WidgetDashboardProps) {
  const [editMode, setEditMode] = useState(false);

  const renderWidget = (widget: any) => {
    const getWidgetSize = (size: string) => {
      switch (size) {
        case "small": return "col-span-1";
        case "medium": return "col-span-2";
        case "large": return "col-span-3";
        default: return "col-span-1";
      }
    };

    return (
      <Card key={widget.id} className={`${getWidgetSize(widget.size)} relative group`}>
        {editMode && (
          <div className="absolute top-2 right-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <Settings className="w-4 h-4" />
            </Button>
          </div>
        )}
        
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center justify-between">
            <span>{widget.title}</span>
            {widget.type === "metric" && (
              <Button variant="ghost" size="icon" className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-3 h-3" />
              </Button>
            )}
          </CardTitle>
        </CardHeader>
        
        <CardContent>
          {widget.type === "metric" && (
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center space-x-2">
                  <span className="text-2xl font-medium">{widget.data.value}</span>
                  <Badge variant={widget.data.color === "green" ? "secondary" : "outline"}
                         className={widget.data.color === "green" ? "bg-green-100 text-green-800" : 
                                  widget.data.color === "orange" ? "text-orange-600 border-orange-600" :
                                  widget.data.color === "red" ? "text-red-600 border-red-600" : ""}>
                    {widget.data.trend.startsWith('+') && <TrendingUp className="w-3 h-3 mr-1" />}
                    {widget.data.trend}
                  </Badge>
                </div>
              </div>
              <widget.data.icon className={`w-8 h-8 ${
                widget.data.color === 'green' ? 'text-green-500' :
                widget.data.color === 'blue' ? 'text-blue-500' :
                widget.data.color === 'orange' ? 'text-orange-500' :
                'text-red-500'
              }`} />
            </div>
          )}

          {widget.type === "chart" && (
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={widget.data}>
                <XAxis dataKey="month" />
                <YAxis />
                <Bar dataKey="value" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          )}

          {widget.type === "pie" && (
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={widget.data}
                  cx="50%"
                  cy="50%"
                  outerRadius={60}
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}%`}
                >
                  {widget.data.map((entry: any, index: number) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          )}

          {widget.type === "list" && (
            <div className="space-y-3">
              {widget.data.map((item: any, index: number) => (
                <div key={index} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm">{item.name}</p>
                    <p className="text-xs text-muted-foreground">{item.date}</p>
                  </div>
                  <Badge variant={item.status === 'urgent' ? 'destructive' : 
                                item.status === 'warning' ? 'outline' : 'secondary'}
                         className={item.status === 'warning' ? 'text-orange-600 border-orange-600' : ''}>
                    {item.status === 'urgent' ? 'Urgent' : 
                     item.status === 'warning' ? 'Soon' : 'Normal'}
                  </Badge>
                </div>
              ))}
            </div>
          )}

          {widget.type === "progress" && (
            <div className="space-y-4">
              {widget.data.map((item: any, index: number) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>{item.area}</span>
                    <span>{item.risk}% Risk</span>
                  </div>
                  <Progress value={item.risk} className="h-2" />
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    );
  };

  const filteredWidgets = activeSection === "overview" ? widgets : 
                         widgets.filter(w => w.id.includes(activeSection.toLowerCase()));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1>{activeSection === "overview" ? "Dashboard Overview" : `${activeSection.toUpperCase()} Dashboard`}</h1>
          <p className="text-muted-foreground">
            Customize your dashboard by adding, removing, or rearranging widgets
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" onClick={() => setEditMode(!editMode)}>
            <Grid3x3 className="w-4 h-4 mr-2" />
            {editMode ? "Done" : "Customize"}
          </Button>
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Add Widget
          </Button>
        </div>
      </div>

      <div className="grid gap-6 grid-cols-[repeat(auto-fit,minmax(260px,1fr))]">
        {filteredWidgets.map(renderWidget)}
        
        {editMode && (
          <Card className="col-span-1 border-dashed border-2 flex items-center justify-center min-h-[200px]">
            <Button variant="ghost" className="h-full w-full">
              <Plus className="w-8 h-8 text-muted-foreground" />
            </Button>
          </Card>
        )}
      </div>
    </div>
  );
}