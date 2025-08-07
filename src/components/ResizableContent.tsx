import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from "./ui/resizable";
import { ScrollArea } from "./ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { 
  PanelRight, 
  PanelRightOpen, 
  MoreHorizontal, 
  Eye,
  Edit,
  Calendar,
  AlertTriangle,
  CheckCircle,
  Clock,
  FileText,
  TrendingUp
} from "lucide-react";

interface Control {
  id: string;
  name: string;
  type: string;
  status: string;
  risk: string;
  owner: string;
  lastTested: string;
  nextTest: string;
  description?: string;
  frequency?: string;
}

interface ResizableContentProps {
  children: React.ReactNode;
  selectedControl?: Control | null;
  onControlSelect?: (control: Control | null) => void;
}

export function ResizableContent({ children, selectedControl, onControlSelect }: ResizableContentProps) {
  const [rightPanelOpen, setRightPanelOpen] = useState(!!selectedControl);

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

  const testingHistory = [
    { date: "2025-07-15", result: "Passed", tester: "John Doe", notes: "All access controls functioning properly" },
    { date: "2025-04-15", result: "Passed", tester: "Jane Smith", notes: "Minor documentation updates needed" },
    { date: "2025-01-15", result: "Failed", tester: "Bob Wilson", notes: "Access review process incomplete" },
  ];

  const upcomingTasks = [
    { task: "Quarterly testing due", date: "2025-10-15", priority: "high" },
    { task: "Documentation review", date: "2025-09-01", priority: "medium" },
    { task: "Owner approval required", date: "2025-08-20", priority: "low" },
  ];

  return (
    <div className="h-full">
      <ResizablePanelGroup direction="horizontal">
        {/* Main Content Area */}
        <ResizablePanel defaultSize={rightPanelOpen ? 70 : 100} minSize={50}>
          <div className="h-full p-6 overflow-auto min-w-0">
            <div className="flex items-center justify-between mb-6">
              <div className="flex-1">{/* This will contain the page title from children */}</div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setRightPanelOpen(!rightPanelOpen);
                  if (!rightPanelOpen && !selectedControl) {
                    // If opening panel but no control selected, you might want to select a default one
                  }
                }}
              >
                {rightPanelOpen ? (
                  <>
                    <PanelRight className="w-4 h-4 me-2" />
                    Hide Details
                  </>
                ) : (
                  <>
                    <PanelRightOpen className="w-4 h-4 me-2" />
                    Show Details
                  </>
                )}
              </Button>
            </div>
            {children}
          </div>
        </ResizablePanel>

        {/* Detail Panel */}
        {rightPanelOpen && (
          <>
            <ResizableHandle />
            <ResizablePanel defaultSize={30} minSize={25} maxSize={50}>
              <div className="h-full bg-muted/20">
                <ScrollArea className="h-full">
                  <div className="p-6">
                    {selectedControl ? (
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
                                {selectedControl.frequency && (
                                  <div className="flex justify-between">
                                    <span className="text-sm">Frequency:</span>
                                    <span className="text-sm">{selectedControl.frequency}</span>
                                  </div>
                                )}
                              </div>

                              <div className="flex gap-2 pt-4">
                                <Button size="sm" className="flex-1">
                                  <Edit className="w-4 h-4 me-2" />
                                  Edit
                                </Button>
                                <Button variant="outline" size="sm" className="flex-1">
                                  <Eye className="w-4 h-4 me-2" />
                                  View
                                </Button>
                              </div>
                            </TabsContent>
                            
                            <TabsContent value="testing" className="space-y-4 mt-4">
                              <div className="space-y-4">
                                <div>
                                  <h4>Upcoming Tasks</h4>
                                  <div className="space-y-2 mt-2">
                                    {upcomingTasks.map((task, index) => (
                                      <div key={index} className="flex items-center justify-between p-2 border rounded">
                                        <div>
                                          <p className="text-sm">{task.task}</p>
                                          <p className="text-xs text-muted-foreground">{task.date}</p>
                                        </div>
                                        <Badge variant={
                                          task.priority === "high" ? "destructive" :
                                          task.priority === "medium" ? "outline" : "secondary"
                                        }>
                                          {task.priority}
                                        </Badge>
                                      </div>
                                    ))}
                                  </div>
                                </div>

                                <Button size="sm" className="w-full">
                                  <Calendar className="w-4 h-4 me-2" />
                                  Schedule Test
                                </Button>
                              </div>
                            </TabsContent>
                            
                            <TabsContent value="history" className="space-y-4 mt-4">
                              <div className="space-y-3">
                                <h4>Testing History</h4>
                                <div className="space-y-2">
                                  {testingHistory.map((test, index) => (
                                    <div key={index} className="border rounded p-3">
                                      <div className="flex items-center justify-between">
                                        <span className="text-sm font-medium">{test.date}</span>
                                        <Badge variant={test.result === "Passed" ? "secondary" : "destructive"}>
                                          {test.result}
                                        </Badge>
                                      </div>
                                      <p className="text-xs text-muted-foreground mt-1">
                                        Tested by: {test.tester}
                                      </p>
                                      <p className="text-xs mt-1">{test.notes}</p>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </TabsContent>
                          </Tabs>
                        </CardContent>
                      </Card>
                    ) : (
                      <Card className="h-full">
                        <CardContent className="flex items-center justify-center h-full">
                          <div className="text-center">
                            <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                            <h4>No Control Selected</h4>
                            <p className="text-sm text-muted-foreground">
                              Select a control from the main table to view detailed information
                            </p>
                          </div>
                        </CardContent>
                      </Card>
                    )}
                  </div>
                </ScrollArea>
              </div>
            </ResizablePanel>
          </>
        )}
      </ResizablePanelGroup>
    </div>
  );
}