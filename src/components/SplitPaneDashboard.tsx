import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from "./ui/resizable";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { ScrollArea } from "./ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { 
  Maximize2, 
  Minimize2, 
  PanelLeft, 
  PanelRight, 
  Filter,
  Search,
  MoreHorizontal,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock
} from "lucide-react";

const controls = [
  {
    id: "CTRL-001",
    name: "User Access Review",
    type: "ITGC",
    status: "Effective",
    risk: "High",
    owner: "Sarah Chen",
    lastTested: "2025-07-15",
    nextTest: "2025-10-15"
  },
  {
    id: "BIZ-001", 
    name: "Revenue Recognition",
    type: "Business",
    status: "Needs Attention",
    risk: "Medium",
    owner: "Mike Johnson",
    lastTested: "2025-07-01",
    nextTest: "2025-08-01"
  },
  {
    id: "CTRL-004",
    name: "Database Access Controls",
    type: "ITGC",
    status: "Deficient",
    risk: "High",
    owner: "Emily Watson",
    lastTested: "2025-06-30",
    nextTest: "2025-08-10"
  }
];

const metrics = [
  { label: "Overall Compliance", value: "96%", trend: "+2.1%", color: "green" },
  { label: "Active Controls", value: "847", trend: "+12", color: "blue" },
  { label: "Pending Tests", value: "23", trend: "Due Soon", color: "orange" },
  { label: "Risk Issues", value: "7", trend: "High Priority", color: "red" }
];

interface SplitPaneDashboardProps {
  activeSection: string;
}

export function SplitPaneDashboard({ activeSection }: SplitPaneDashboardProps) {
  const [selectedControl, setSelectedControl] = useState(controls[0]);
  const [rightPanelCollapsed, setRightPanelCollapsed] = useState(false);
  const [leftPanelCollapsed, setLeftPanelCollapsed] = useState(false);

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

  return (
    <div className="h-[calc(100vh-8rem)] space-y-4">
      {/* Header with Controls */}
      <div className="flex items-center justify-between">
        <div>
          <h1>SOX Controls Analysis</h1>
          <p className="text-muted-foreground">
            Multi-panel view for detailed control analysis and comparison
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm" onClick={() => setLeftPanelCollapsed(!leftPanelCollapsed)}>
            <PanelLeft className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="sm" onClick={() => setRightPanelCollapsed(!rightPanelCollapsed)}>
            <PanelRight className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Main Resizable Layout */}
      <ResizablePanelGroup direction="horizontal" className="h-full border rounded-lg">
        {/* Left Panel - Metrics & Filters */}
        {!leftPanelCollapsed && (
          <>
            <ResizablePanel defaultSize={25} minSize={20} maxSize={35}>
              <div className="p-4 h-full">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3>Key Metrics</h3>
                    <Button variant="ghost" size="icon" className="h-6 w-6">
                      <Filter className="w-3 h-3" />
                    </Button>
                  </div>
                  
                  {/* Metrics Cards */}
                  <div className="space-y-3">
                    {metrics.map((metric, index) => (
                      <Card key={index}>
                        <CardContent className="p-4">
                          <div className="space-y-2">
                            <p className="text-sm text-muted-foreground">{metric.label}</p>
                            <div className="flex items-center justify-between">
                              <span className="text-lg font-medium">{metric.value}</span>
                              <Badge variant={metric.color === "green" ? "secondary" : "outline"}
                                     className={metric.color === "green" ? "bg-green-100 text-green-800" : 
                                              metric.color === "orange" ? "text-orange-600 border-orange-600" :
                                              metric.color === "red" ? "text-red-600 border-red-600" : ""}>
                                {metric.trend.startsWith('+') && <TrendingUp className="w-3 h-3 mr-1" />}
                                {metric.trend}
                              </Badge>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  {/* Quick Filters */}
                  <div className="space-y-3">
                    <h4>Quick Filters</h4>
                    <div className="space-y-2">
                      <Button variant="outline" size="sm" className="w-full justify-start">
                        <AlertTriangle className="w-4 h-4 mr-2 text-red-500" />
                        High Risk (7)
                      </Button>
                      <Button variant="outline" size="sm" className="w-full justify-start">
                        <Clock className="w-4 h-4 mr-2 text-orange-500" />
                        Due Soon (23)
                      </Button>
                      <Button variant="outline" size="sm" className="w-full justify-start">
                        <CheckCircle className="w-4 h-4 mr-2 text-green-500" />
                        Effective (817)
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </ResizablePanel>
            <ResizableHandle />
          </>
        )}

        {/* Center Panel - Controls List */}
        <ResizablePanel defaultSize={rightPanelCollapsed ? 75 : 45} minSize={30}>
          <div className="p-4 h-full">
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Controls Overview</span>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="icon" className="h-8 w-8">
                      <Search className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="icon" className="h-8 w-8">
                      <Filter className="w-4 h-4" />
                    </Button>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <ScrollArea className="h-[calc(100%-5rem)]">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Control ID</TableHead>
                        <TableHead>Name</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Risk</TableHead>
                        <TableHead>Owner</TableHead>
                        <TableHead>Next Test</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {controls.map((control) => (
                        <TableRow 
                          key={control.id}
                          className={`cursor-pointer ${selectedControl.id === control.id ? 'bg-muted' : ''}`}
                          onClick={() => setSelectedControl(control)}
                        >
                          <TableCell className="font-medium">{control.id}</TableCell>
                          <TableCell>{control.name}</TableCell>
                          <TableCell>
                            <Badge variant={control.type === "ITGC" ? "outline" : "secondary"}>
                              {control.type}
                            </Badge>
                          </TableCell>
                          <TableCell>{getStatusBadge(control.status)}</TableCell>
                          <TableCell>{getRiskBadge(control.risk)}</TableCell>
                          <TableCell>{control.owner}</TableCell>
                          <TableCell>{control.nextTest}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </ScrollArea>
              </CardContent>
            </Card>
          </div>
        </ResizablePanel>

        {/* Right Panel - Control Details */}
        {!rightPanelCollapsed && (
          <>
            <ResizableHandle />
            <ResizablePanel defaultSize={30} minSize={25} maxSize={40}>
              <div className="p-4 h-full">
                <Card className="h-full">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span>Control Details</span>
                      <Button variant="ghost" size="icon" className="h-6 w-6">
                        <MoreHorizontal className="w-3 h-3" />
                      </Button>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Tabs defaultValue="overview" className="h-full">
                      <TabsList className="grid w-full grid-cols-3">
                        <TabsTrigger value="overview">Overview</TabsTrigger>
                        <TabsTrigger value="testing">Testing</TabsTrigger>
                        <TabsTrigger value="history">History</TabsTrigger>
                      </TabsList>
                      
                      <TabsContent value="overview" className="space-y-4 mt-4">
                        <div>
                          <h4>{selectedControl.name}</h4>
                          <p className="text-sm text-muted-foreground">{selectedControl.id}</p>
                        </div>
                        
                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <span className="text-sm">Type:</span>
                            <Badge variant={selectedControl.type === "ITGC" ? "outline" : "secondary"}>
                              {selectedControl.type}
                            </Badge>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm">Status:</span>
                            {getStatusBadge(selectedControl.status)}
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm">Risk Level:</span>
                            {getRiskBadge(selectedControl.risk)}
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm">Owner:</span>
                            <span className="text-sm">{selectedControl.owner}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm">Last Tested:</span>
                            <span className="text-sm">{selectedControl.lastTested}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm">Next Test:</span>
                            <span className="text-sm">{selectedControl.nextTest}</span>
                          </div>
                        </div>
                      </TabsContent>
                      
                      <TabsContent value="testing" className="space-y-4 mt-4">
                        <div className="space-y-3">
                          <h4>Testing Information</h4>
                          <p className="text-sm text-muted-foreground">
                            Testing schedule and requirements for this control.
                          </p>
                          <Button size="sm" className="w-full">
                            Schedule Test
                          </Button>
                        </div>
                      </TabsContent>
                      
                      <TabsContent value="history" className="space-y-4 mt-4">
                        <div className="space-y-3">
                          <h4>Audit History</h4>
                          <p className="text-sm text-muted-foreground">
                            Historical test results and changes.
                          </p>
                        </div>
                      </TabsContent>
                    </Tabs>
                  </CardContent>
                </Card>
              </div>
            </ResizablePanel>
          </>
        )}
      </ResizablePanelGroup>
    </div>
  );
}