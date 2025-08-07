import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Search, Filter, MoreHorizontal, Eye, Edit, Trash2, Download } from "lucide-react";

const entriesData = [
  {
    id: "CTRL-001",
    name: "User Access Review",
    type: "IT General Controls",
    owner: "Sarah Chen",
    status: "Effective",
    lastTested: "2025-07-15",
    nextTest: "2025-10-15",
    risk: "High",
    frequency: "Quarterly"
  },
  {
    id: "CTRL-002", 
    name: "Revenue Recognition Controls",
    type: "Financial Reporting",
    owner: "Mike Johnson",
    status: "Needs Attention",
    lastTested: "2025-07-01",
    nextTest: "2025-08-01",
    risk: "Medium",
    frequency: "Monthly"
  },
  {
    id: "CTRL-003",
    name: "Inventory Valuation",
    type: "Financial Reporting", 
    owner: "Alex Rodriguez",
    status: "Effective",
    lastTested: "2025-07-20",
    nextTest: "2025-09-20",
    risk: "Medium",
    frequency: "Quarterly"
  },
  {
    id: "CTRL-004",
    name: "Database Access Controls",
    type: "IT General Controls",
    owner: "Emily Watson",
    status: "Deficient",
    lastTested: "2025-06-30",
    nextTest: "2025-08-10",
    risk: "High", 
    frequency: "Monthly"
  },
  {
    id: "CTRL-005",
    name: "Journal Entry Review",
    type: "Financial Reporting",
    owner: "David Kim",
    status: "Effective",
    lastTested: "2025-07-25",
    nextTest: "2025-08-25",
    risk: "Low",
    frequency: "Monthly"
  },
  {
    id: "CTRL-006",
    name: "Segregation of Duties",
    type: "Process Controls",
    owner: "Lisa Park",
    status: "Needs Attention",
    lastTested: "2025-07-10",
    nextTest: "2025-08-15",
    risk: "Medium",
    frequency: "Quarterly"
  }
];

export function EntriesTable() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");

  const filteredEntries = entriesData.filter(entry => {
    const matchesSearch = entry.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         entry.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         entry.owner.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || entry.status.toLowerCase() === statusFilter.toLowerCase();
    const matchesType = typeFilter === "all" || entry.type === typeFilter;
    
    return matchesSearch && matchesStatus && matchesType;
  });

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
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>SOX Control Entries</CardTitle>
          <Button>Add New Control</Button>
        </div>
        
        {/* Filters and Search */}
        <div className="flex items-center space-x-4 pt-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Search controls..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="effective">Effective</SelectItem>
              <SelectItem value="needs attention">Needs Attention</SelectItem>
              <SelectItem value="deficient">Deficient</SelectItem>
            </SelectContent>
          </Select>

          <Select value={typeFilter} onValueChange={setTypeFilter}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="IT General Controls">IT General Controls</SelectItem>
              <SelectItem value="Financial Reporting">Financial Reporting</SelectItem>
              <SelectItem value="Process Controls">Process Controls</SelectItem>
            </SelectContent>
          </Select>

          <Button variant="outline" size="icon">
            <Filter className="w-4 h-4" />
          </Button>

          <Button variant="outline" size="icon">
            <Download className="w-4 h-4" />
          </Button>
        </div>
      </CardHeader>
      
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Control ID</TableHead>
              <TableHead>Control Name</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Owner</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Risk Level</TableHead>
              <TableHead>Last Tested</TableHead>
              <TableHead>Next Test</TableHead>
              <TableHead>Frequency</TableHead>
              <TableHead className="w-[100px]">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredEntries.map((entry) => (
              <TableRow key={entry.id}>
                <TableCell className="font-medium">{entry.id}</TableCell>
                <TableCell>{entry.name}</TableCell>
                <TableCell>{entry.type}</TableCell>
                <TableCell>{entry.owner}</TableCell>
                <TableCell>{getStatusBadge(entry.status)}</TableCell>
                <TableCell>{getRiskBadge(entry.risk)}</TableCell>
                <TableCell>{entry.lastTested}</TableCell>
                <TableCell>{entry.nextTest}</TableCell>
                <TableCell>{entry.frequency}</TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="h-8 w-8 p-0">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>
                        <Eye className="mr-2 h-4 w-4" />
                        View Details
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Edit className="mr-2 h-4 w-4" />
                        Edit Control
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive">
                        <Trash2 className="mr-2 h-4 w-4" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        
        {filteredEntries.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            No controls found matching your criteria
          </div>
        )}
      </CardContent>
    </Card>
  );
}