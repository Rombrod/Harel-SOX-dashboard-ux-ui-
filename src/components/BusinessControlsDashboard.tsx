import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Button } from "./ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts";
import { 
  DollarSign, 
  FileText, 
  TrendingUp, 
  Users, 
  Calendar, 
  AlertTriangle,
  Building2,
  Target,
  Clock,
  CheckCircle
} from "lucide-react";

const businessMetrics = [
  {
    title: "Revenue Controls",
    value: "98%",
    trend: "+1.5%",
    icon: DollarSign,
    status: "good"
  },
  {
    title: "Financial Close",
    value: "92%",
    trend: "+2.3%",
    icon: FileText,
    status: "good"
  },
  {
    title: "Procurement",
    value: "85%",
    trend: "-1.2%",
    icon: Building2,
    status: "attention"
  },
  {
    title: "HR Controls",
    value: "79%",
    trend: "-3.4%",
    icon: Users,
    status: "critical"
  }
];

const businessControls = [
  {
    id: "BIZ-001",
    name: "Revenue Recognition Controls",
    process: "Revenue Cycle",
    owner: "Mike Johnson",
    status: "Effective",
    lastTested: "2025-07-01",
    nextTest: "2025-08-01",
    risk: "Medium",
    testingCycle: "Monthly",
    daysUntilTest: 1,
    businessImpact: "High"
  },
  {
    id: "BIZ-002",
    name: "Inventory Valuation",
    process: "Inventory Management",
    owner: "Alex Rodriguez",
    status: "Effective",
    lastTested: "2025-07-20",
    nextTest: "2025-09-20",
    risk: "Medium",
    testingCycle: "Quarterly",
    daysUntilTest: 43,
    businessImpact: "Medium"
  },
  {
    id: "BIZ-003",
    name: "Journal Entry Review",
    process: "Financial Close",
    owner: "David Kim",
    status: "Effective",
    lastTested: "2025-07-25",
    nextTest: "2025-08-25",
    risk: "Low",
    testingCycle: "Monthly",
    daysUntilTest: 18,
    businessImpact: "High"
  },
  {
    id: "BIZ-004",
    name: "Segregation of Duties",
    process: "Process Controls",
    owner: "Lisa Park",
    status: "Needs Attention",
    lastTested: "2025-07-10",
    nextTest: "2025-08-15",
    risk: "Medium",
    testingCycle: "Quarterly",
    daysUntilTest: 8,
    businessImpact: "High"
  },
  {
    id: "BIZ-005",
    name: "Expense Approval Workflow",
    process: "Procurement",
    owner: "Robert Chen",
    status: "Deficient",
    lastTested: "2025-06-15",
    nextTest: "2025-08-05",
    risk: "High",
    testingCycle: "Monthly",
    daysUntilTest: -2,
    businessImpact: "Medium"
  }
];

const processDistribution = [
  { name: 'Revenue Cycle', value: 35, color: '#3b82f6' },
  { name: 'Financial Close', value: 25, color: '#22c55e' },
  { name: 'Procurement', value: 20, color: '#f59e0b' },
  { name: 'HR Processes', value: 12, color: '#ef4444' },
  { name: 'Other', value: 8, color: '#8b5cf6' },
];

const complianceByProcess = [
  { process: 'Revenue', effective: 28, attention: 3, deficient: 1 },
  { process: 'Financial', effective: 22, attention: 2, deficient: 1 },
  { process: 'Procurement', effective: 15, attention: 4, deficient: 3 },
  { process: 'HR', effective: 8, attention: 3, deficient: 2 },
];

export function BusinessControlsDashboard() {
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

  const getImpactBadge = (impact: string) => {
    switch (impact) {
      case "High":
        return <Badge variant="destructive">High Impact</Badge>;
      case "Medium":
        return <Badge className="bg-orange-100 text-orange-800">Medium Impact</Badge>;
      case "Low":
        return <Badge className="bg-green-100 text-green-800">Low Impact</Badge>;
      default:
        return <Badge variant="secondary">{impact}</Badge>;
    }
  };

  const getUrgencyBadge = (days: number) => {
    if (days < 0) return <Badge variant="destructive">Overdue</Badge>;
    if (days <= 7) return <Badge variant="destructive">Urgent</Badge>;
    if (days <= 30) return <Badge className="bg-orange-100 text-orange-800">Soon</Badge>;
    return <Badge variant="secondary">Scheduled</Badge>;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1>Business SOX Controls</h1>
          <p className="text-muted-foreground">
            Monitor financial reporting and operational controls for business processes
          </p>
        </div>
        <Button>
          <Target className="w-4 h-4 mr-2" />
          Business Risk Assessment
        </Button>
      </div>

      {/* Business Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {businessMetrics.map((metric) => (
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
              <Progress 
                value={parseInt(metric.value)} 
                className="mt-3"
              />
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Controls by Business Process</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={processDistribution}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}%`}
                >
                  {processDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Compliance Status by Process</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={complianceByProcess}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="process" />
                <YAxis />
                <Bar dataKey="effective" fill="#22c55e" name="Effective" />
                <Bar dataKey="attention" fill="#f59e0b" name="Needs Attention" />
                <Bar dataKey="deficient" fill="#ef4444" name="Deficient" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Business Controls Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Business Controls & Testing Cycles</CardTitle>
            <Button variant="outline" size="sm">Export Business Report</Button>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Control ID</TableHead>
                <TableHead>Control Name</TableHead>
                <TableHead>Business Process</TableHead>
                <TableHead>Owner</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Risk Level</TableHead>
                <TableHead>Business Impact</TableHead>
                <TableHead>Testing Cycle</TableHead>
                <TableHead>Next Test</TableHead>
                <TableHead>Urgency</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {businessControls.map((control) => (
                <TableRow key={control.id}>
                  <TableCell className="font-medium">{control.id}</TableCell>
                  <TableCell>{control.name}</TableCell>
                  <TableCell>{control.process}</TableCell>
                  <TableCell>{control.owner}</TableCell>
                  <TableCell>{getStatusBadge(control.status)}</TableCell>
                  <TableCell>{getRiskBadge(control.risk)}</TableCell>
                  <TableCell>{getImpactBadge(control.businessImpact)}</TableCell>
                  <TableCell>{control.testingCycle}</TableCell>
                  <TableCell>{control.nextTest}</TableCell>
                  <TableCell>{getUrgencyBadge(control.daysUntilTest)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Critical Business Processes Alert */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <AlertTriangle className="w-5 h-5 text-red-500" />
            <span>High-Impact Controls Requiring Attention</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {businessControls
              .filter(control => 
                (control.status !== "Effective" || control.daysUntilTest <= 7) && 
                control.businessImpact === "High"
              )
              .map((control) => (
                <div key={control.id} className="flex items-center justify-between p-4 border rounded-lg bg-red-50 dark:bg-red-950">
                  <div className="flex items-center space-x-4">
                    <AlertTriangle className="w-5 h-5 text-red-500" />
                    <div>
                      <p className="font-medium">{control.name}</p>
                      <p className="text-sm text-muted-foreground">
                        Process: {control.process} | Owner: {control.owner}
                      </p>
                      <p className="text-sm text-red-600">
                        {control.daysUntilTest < 0 ? "Overdue" : `Due in ${control.daysUntilTest} days`}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {getStatusBadge(control.status)}
                    {getRiskBadge(control.risk)}
                    <Button variant="destructive" size="sm">
                      Take Action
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