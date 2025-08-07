import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Button } from "./ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, LineChart, Line } from "recharts";
import { 
  Server, 
  Shield, 
  Database, 
  Network, 
  Lock, 
  AlertTriangle, 
  CheckCircle, 
  Clock,
  TrendingUp,
  Calendar
} from "lucide-react";

const itgcMetrics = [
  {
    title: "Access Controls",
    value: "89%",
    trend: "+3.2%",
    icon: Lock,
    status: "good"
  },
  {
    title: "Change Management",
    value: "94%",
    trend: "+1.8%",
    icon: Server,
    status: "good"
  },
  {
    title: "Data Security",
    value: "76%",
    trend: "-2.1%",
    icon: Shield,
    status: "attention"
  },
  {
    title: "System Monitoring",
    value: "68%",
    trend: "-5.3%",
    icon: Network,
    status: "critical"
  }
];

const itgcControls = [
  {
    id: "ITGC-001",
    name: "User Access Review",
    category: "Access Management",
    owner: "Sarah Chen",
    status: "Effective",
    lastTested: "2025-07-15",
    nextTest: "2025-10-15",
    risk: "High",
    testingCycle: "Q3 2025",
    daysUntilTest: 68
  },
  {
    id: "ITGC-002",
    name: "Database Access Controls",
    category: "Data Security",
    owner: "Emily Watson",
    status: "Deficient",
    lastTested: "2025-06-30",
    nextTest: "2025-08-10",
    risk: "High",
    testingCycle: "Q3 2025",
    daysUntilTest: 3
  },
  {
    id: "ITGC-003",
    name: "Change Management Process",
    category: "Change Management",
    owner: "Alex Rodriguez",
    status: "Effective",
    lastTested: "2025-07-20",
    nextTest: "2025-09-20",
    risk: "Medium",
    testingCycle: "Q3 2025",
    daysUntilTest: 43
  },
  {
    id: "ITGC-004",
    name: "Privileged User Monitoring",
    category: "Access Management",
    owner: "Mike Johnson",
    status: "Needs Attention",
    lastTested: "2025-07-01",
    nextTest: "2025-08-15",
    risk: "High",
    testingCycle: "Q3 2025",
    daysUntilTest: 8
  }
];

const testingSchedule = [
  { week: "Week 1", scheduled: 12, completed: 8, overdue: 2 },
  { week: "Week 2", scheduled: 15, completed: 12, overdue: 1 },
  { week: "Week 3", scheduled: 18, completed: 16, overdue: 0 },
  { week: "Week 4", scheduled: 14, completed: 10, overdue: 3 },
];

const riskTrend = [
  { month: "Mar", highRisk: 8, mediumRisk: 12, lowRisk: 15 },
  { month: "Apr", highRisk: 6, mediumRisk: 14, lowRisk: 18 },
  { month: "May", highRisk: 9, mediumRisk: 11, lowRisk: 16 },
  { month: "Jun", highRisk: 7, mediumRisk: 13, lowRisk: 19 },
];

export function ITGCDashboard() {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Effective":
        return <Badge className="bg-green-100 text-green-800">Effective</Badge>;
      case "Needs Attention":
        return <Badge className="bg-orange-100 text-orange-800">Needs Attention</Badge>;
      case "Deficient":
        return <Badge variant="destructive">Deficient</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getRiskBadge = (risk: string) => {
    switch (risk) {
      case "High":
        return <Badge variant="destructive">High</Badge>;
      case "Medium":
        return <Badge className="bg-orange-100 text-orange-800">Medium</Badge>;
      case "Low":
        return <Badge className="bg-green-100 text-green-800">Low</Badge>;
      default:
        return <Badge variant="secondary">{risk}</Badge>;
    }
  };

  const getUrgencyBadge = (days: number) => {
    if (days <= 7) return <Badge variant="destructive">Urgent</Badge>;
    if (days <= 30) return <Badge className="bg-orange-100 text-orange-800">Soon</Badge>;
    return <Badge variant="secondary">Scheduled</Badge>;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1>IT General Controls (ITGC)</h1>
          <p className="text-muted-foreground">
            Monitor and manage IT infrastructure controls for SOX compliance
          </p>
        </div>
        <Button>
          <Calendar className="w-4 h-4 mr-2" />
          Schedule ITGC Review
        </Button>
      </div>

      {/* ITGC Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {itgcMetrics.map((metric) => (
          <Card key={metric.title}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground">{metric.title}</p>
                  <div className="flex items-center space-x-2 mt-2">
                    <span className="text-2xl font-medium">{metric.value}</span>
                    <Badge 
                      variant={metric.trend.startsWith('+') ? "secondary" : "outline"}
                      className={metric.trend.startsWith('+') ? "bg-green-100 text-green-800" : "text-red-600 border-red-600"}
                    >
                      {metric.trend.startsWith('+') ? <TrendingUp className="w-3 h-3 mr-1" /> : null}
                      {metric.trend}
                    </Badge>
                  </div>
                </div>
                <metric.icon className={`w-8 h-8 ${
                  metric.status === 'good' ? 'text-green-500' :
                  metric.status === 'attention' ? 'text-orange-500' :
                  'text-red-500'
                }`} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Testing Schedule (Next 4 Weeks)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={testingSchedule}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="week" />
                <YAxis />
                <Bar dataKey="completed" fill="#22c55e" name="Completed" />
                <Bar dataKey="scheduled" fill="#3b82f6" name="Scheduled" />
                <Bar dataKey="overdue" fill="#ef4444" name="Overdue" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Risk Level Trends</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={riskTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Line type="monotone" dataKey="highRisk" stroke="#ef4444" strokeWidth={2} name="High Risk" />
                <Line type="monotone" dataKey="mediumRisk" stroke="#f59e0b" strokeWidth={2} name="Medium Risk" />
                <Line type="monotone" dataKey="lowRisk" stroke="#22c55e" strokeWidth={2} name="Low Risk" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* ITGC Controls Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>ITGC Controls & Testing Cycles</CardTitle>
            <Button variant="outline" size="sm">Export ITGC Report</Button>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Control ID</TableHead>
                <TableHead>Control Name</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Owner</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Risk Level</TableHead>
                <TableHead>Testing Cycle</TableHead>
                <TableHead>Next Test</TableHead>
                <TableHead>Urgency</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {itgcControls.map((control) => (
                <TableRow key={control.id}>
                  <TableCell className="font-medium">{control.id}</TableCell>
                  <TableCell>{control.name}</TableCell>
                  <TableCell>{control.category}</TableCell>
                  <TableCell>{control.owner}</TableCell>
                  <TableCell>{getStatusBadge(control.status)}</TableCell>
                  <TableCell>{getRiskBadge(control.risk)}</TableCell>
                  <TableCell>{control.testingCycle}</TableCell>
                  <TableCell>{control.nextTest}</TableCell>
                  <TableCell>{getUrgencyBadge(control.daysUntilTest)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Upcoming Critical Tasks */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <AlertTriangle className="w-5 h-5 text-orange-500" />
            <span>Critical ITGC Tasks (Next 30 Days)</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {itgcControls
              .filter(control => control.daysUntilTest <= 30)
              .sort((a, b) => a.daysUntilTest - b.daysUntilTest)
              .map((control) => (
                <div key={control.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className={`w-3 h-3 rounded-full ${
                      control.daysUntilTest <= 7 ? 'bg-red-500' :
                      control.daysUntilTest <= 14 ? 'bg-orange-500' :
                      'bg-yellow-500'
                    }`} />
                    <div>
                      <p className="font-medium">{control.name}</p>
                      <p className="text-sm text-muted-foreground">
                        Due: {control.nextTest} ({control.daysUntilTest} days)
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {getRiskBadge(control.risk)}
                    <Button variant="outline" size="sm">
                      Schedule Test
                    </Button>
                  </div>
                </div>
              ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}