import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Calendar } from "./ui/calendar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { 
  Calendar as CalendarIcon, 
  Clock, 
  AlertTriangle, 
  CheckCircle, 
  Filter,
  Download,
  Plus
} from "lucide-react";

const testingEvents = [
  {
    id: "TEST-001",
    controlId: "CTRL-001",
    controlName: "User Access Review",
    type: "ITGC",
    owner: "Sarah Chen",
    scheduledDate: "2025-08-10",
    status: "scheduled",
    priority: "high",
    estimatedHours: 8,
    cycle: "Q3 2025"
  },
  {
    id: "TEST-002",
    controlId: "BIZ-001",
    controlName: "Revenue Recognition Controls",
    type: "Business",
    owner: "Mike Johnson",
    scheduledDate: "2025-08-01",
    status: "in-progress",
    priority: "high",
    estimatedHours: 12,
    cycle: "Monthly"
  },
  {
    id: "TEST-003",
    controlId: "CTRL-004",
    controlName: "Database Access Controls",
    type: "ITGC",
    owner: "Emily Watson",
    scheduledDate: "2025-08-10",
    status: "overdue",
    priority: "critical",
    estimatedHours: 6,
    cycle: "Monthly"
  },
  {
    id: "TEST-004",
    controlId: "BIZ-004",
    controlName: "Segregation of Duties",
    type: "Business",
    owner: "Lisa Park",
    scheduledDate: "2025-08-15",
    status: "scheduled",
    priority: "medium",
    estimatedHours: 4,
    cycle: "Quarterly"
  },
  {
    id: "TEST-005",
    controlId: "BIZ-005",
    controlName: "Expense Approval Workflow",
    type: "Business",
    owner: "Robert Chen",
    scheduledDate: "2025-08-05",
    status: "overdue",
    priority: "critical",
    estimatedHours: 10,
    cycle: "Monthly"
  }
];

const upcomingCycles = [
  {
    cycle: "Q3 2025 ITGC Review",
    startDate: "2025-08-15",
    endDate: "2025-09-30",
    controlsCount: 28,
    status: "upcoming",
    progress: 15
  },
  {
    cycle: "August Financial Close",
    startDate: "2025-08-01",
    endDate: "2025-08-31",
    controlsCount: 12,
    status: "active",
    progress: 67
  },
  {
    cycle: "Q4 2025 Business Controls",
    startDate: "2025-10-01",
    endDate: "2025-12-31",
    controlsCount: 45,
    status: "planned",
    progress: 0
  }
];

export function TestingCalendar() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [filterType, setFilterType] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");

  const filteredEvents = testingEvents.filter(event => {
    const matchesType = filterType === "all" || event.type.toLowerCase() === filterType.toLowerCase();
    const matchesStatus = filterStatus === "all" || event.status === filterStatus;
    return matchesType && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-green-100 text-green-800">Completed</Badge>;
      case "in-progress":
        return <Badge className="bg-blue-100 text-blue-800">In Progress</Badge>;
      case "scheduled":
        return <Badge className="bg-gray-100 text-gray-800">Scheduled</Badge>;
      case "overdue":
        return <Badge variant="destructive">Overdue</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "critical":
        return <Badge variant="destructive">Critical</Badge>;
      case "high":
        return <Badge className="bg-orange-100 text-orange-800">High</Badge>;
      case "medium":
        return <Badge variant="secondary">Medium</Badge>;
      case "low":
        return <Badge variant="outline">Low</Badge>;
      default:
        return <Badge variant="secondary">{priority}</Badge>;
    }
  };

  const getCycleStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-blue-100 text-blue-800">Active</Badge>;
      case "upcoming":
        return <Badge className="bg-orange-100 text-orange-800">Upcoming</Badge>;
      case "planned":
        return <Badge variant="outline">Planned</Badge>;
      case "completed":
        return <Badge className="bg-green-100 text-green-800">Completed</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1>Testing Calendar & Cycles</h1>
          <p className="text-muted-foreground">
            Manage testing schedules and compliance cycles across all control areas
          </p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Schedule Test
        </Button>
      </div>

      {/* Testing Cycles Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Active Testing Cycles</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {upcomingCycles.map((cycle, index) => (
              <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center space-x-4">
                  <CalendarIcon className="w-5 h-5 text-blue-500" />
                  <div>
                    <p className="font-medium">{cycle.cycle}</p>
                    <p className="text-sm text-muted-foreground">
                      {cycle.startDate} - {cycle.endDate} | {cycle.controlsCount} controls
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <p className="text-sm font-medium">{cycle.progress}% Complete</p>
                    <div className="w-24 bg-gray-200 rounded-full h-2 mt-1">
                      <div 
                        className="bg-blue-600 h-2 rounded-full" 
                        style={{ width: `${cycle.progress}%` }}
                      />
                    </div>
                  </div>
                  {getCycleStatusBadge(cycle.status)}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar View */}
        <Card>
          <CardHeader>
            <CardTitle>Testing Calendar</CardTitle>
          </CardHeader>
          <CardContent>
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={setSelectedDate}
              className="rounded-md border"
            />
            <div className="mt-4 space-y-2">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-red-500 rounded-full" />
                <span className="text-sm">Overdue Tests</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-orange-500 rounded-full" />
                <span className="text-sm">Due This Week</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-blue-500 rounded-full" />
                <span className="text-sm">Scheduled</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full" />
                <span className="text-sm">Completed</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Testing Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-red-50 dark:bg-red-950 rounded-lg">
                <AlertTriangle className="w-8 h-8 text-red-500 mx-auto mb-2" />
                <p className="text-2xl font-medium text-red-600">3</p>
                <p className="text-sm text-red-600">Overdue</p>
              </div>
              <div className="text-center p-4 bg-orange-50 dark:bg-orange-950 rounded-lg">
                <Clock className="w-8 h-8 text-orange-500 mx-auto mb-2" />
                <p className="text-2xl font-medium text-orange-600">7</p>
                <p className="text-sm text-orange-600">This Week</p>
              </div>
              <div className="text-center p-4 bg-blue-50 dark:bg-blue-950 rounded-lg">
                <CalendarIcon className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                <p className="text-2xl font-medium text-blue-600">23</p>
                <p className="text-sm text-blue-600">Scheduled</p>
              </div>
              <div className="text-center p-4 bg-green-50 dark:bg-green-950 rounded-lg">
                <CheckCircle className="w-8 h-8 text-green-500 mx-auto mb-2" />
                <p className="text-2xl font-medium text-green-600">156</p>
                <p className="text-sm text-green-600">Completed</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Testing Schedule Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Scheduled Tests</CardTitle>
            <div className="flex items-center space-x-2">
              <Select value={filterType} onValueChange={setFilterType}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="itgc">ITGC</SelectItem>
                  <SelectItem value="business">Business</SelectItem>
                </SelectContent>
              </Select>
              
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="scheduled">Scheduled</SelectItem>
                  <SelectItem value="in-progress">In Progress</SelectItem>
                  <SelectItem value="overdue">Overdue</SelectItem>
                </SelectContent>
              </Select>

              <Button variant="outline" size="icon">
                <Filter className="w-4 h-4" />
              </Button>

              <Button variant="outline" size="icon">
                <Download className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Test ID</TableHead>
                <TableHead>Control Name</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Owner</TableHead>
                <TableHead>Scheduled Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Est. Hours</TableHead>
                <TableHead>Testing Cycle</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredEvents.map((event) => (
                <TableRow key={event.id}>
                  <TableCell className="font-medium">{event.id}</TableCell>
                  <TableCell>{event.controlName}</TableCell>
                  <TableCell>
                    <Badge variant={event.type === "ITGC" ? "outline" : "secondary"}>
                      {event.type}
                    </Badge>
                  </TableCell>
                  <TableCell>{event.owner}</TableCell>
                  <TableCell>{event.scheduledDate}</TableCell>
                  <TableCell>{getStatusBadge(event.status)}</TableCell>
                  <TableCell>{getPriorityBadge(event.priority)}</TableCell>
                  <TableCell>{event.estimatedHours}h</TableCell>
                  <TableCell>{event.cycle}</TableCell>
                  <TableCell>
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}