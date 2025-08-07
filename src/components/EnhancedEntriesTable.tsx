import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Search, Filter, MoreHorizontal, Eye, Edit, Trash2, Download, Calendar, AlertTriangle } from "lucide-react";

interface Control {
  id: string;
  name: string;
  type: string;
  owner: string;
  status: string;
  lastTested: string;
  nextTest: string;
  risk: string;
  frequency: string;
  description?: string;
}

const entriesData: Control[] = [
  {
    id: "CTRL-001",
    name: "User Access Review",
    type: "IT General Controls",
    owner: "Sarah Chen",
    status: "Effective",
    lastTested: "2025-07-15",
    nextTest: "2025-10-15",
    risk: "High",
    frequency: "Quarterly",
    description: "Regular review of user access permissions and roles"
  },
  {
    id: "BIZ-002", 
    name: "Revenue Recognition Controls",
    type: "Financial Reporting",
    owner: "Mike Johnson",
    status: "Needs Attention",
    lastTested: "2025-07-01",
    nextTest: "2025-08-01",
    risk: "Medium",
    frequency: "Monthly",
    description: "Controls ensuring proper revenue recognition in accordance with accounting standards"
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
    frequency: "Quarterly",
    description: "Controls for accurate inventory valuation and reporting"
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
    frequency: "Monthly",
    description: "Controls governing database access and security"
  },
  {
    id: "BIZ-005",
    name: "Journal Entry Review",
    type: "Financial Reporting",
    owner: "David Kim",
    status: "Effective",
    lastTested: "2025-07-25",
    nextTest: "2025-08-25",
    risk: "Low",
    frequency: "Monthly",
    description: "Review and approval of manual journal entries"
  },
  {
    id: "BIZ-006",
    name: "Segregation of Duties",
    type: "Process Controls",
    owner: "Lisa Park",
    status: "Needs Attention",
    lastTested: "2025-07-10",
    nextTest: "2025-08-15",
    risk: "Medium",
    frequency: "Quarterly",
    description: "Ensuring proper segregation of duties in critical processes"
  }
];

interface EnhancedEntriesTableProps {
  onControlSelect?: (control: Control) => void;
  selectedControlId?: string;
}

export function EnhancedEntriesTable({ onControlSelect, selectedControlId }: EnhancedEntriesTableProps) {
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

  const getDaysUntilTest = (nextTestDate: string) => {
    const today = new Date();
    const testDate = new Date(nextTestDate);
    const diffTime = testDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getUrgencyIndicator = (nextTestDate: string) => {
    const days = getDaysUntilTest(nextTestDate);
    if (days < 0) return <AlertTriangle className="w-4 h-4 text-red-500" />;
    if (days <= 7) return <AlertTriangle className="w-4 h-4 text-orange-500" />;
    return null;
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>SOX Control Entries</CardTitle>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm">
              <Calendar className="w-4 h-4 mr-2" />
              Testing Calendar
            </Button>
            <Button>Add New Control</Button>
          </div>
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
              <TableRow 
                key={entry.id}
                className={`cursor-pointer ${selectedControlId === entry.id ? 'bg-muted' : ''}`}
                onClick={() => onControlSelect?.(entry)}
              >
                <TableCell className="font-medium">{entry.id}</TableCell>
                <TableCell>
                  <div className="flex items-center space-x-2">
                    <span>{entry.name}</span>
                    {getUrgencyIndicator(entry.nextTest)}
                  </div>
                </TableCell>
                <TableCell>{entry.type}</TableCell>
                <TableCell>{entry.owner}</TableCell>
                <TableCell>{getStatusBadge(entry.status)}</TableCell>
                <TableCell>{getRiskBadge(entry.risk)}</TableCell>
                <TableCell>{entry.lastTested}</TableCell>
                <TableCell>
                  <div className="flex items-center space-x-2">
                    <span>{entry.nextTest}</span>
                    {getDaysUntilTest(entry.nextTest) <= 7 && (
                      <Badge variant="outline" className="text-xs">
                        {getDaysUntilTest(entry.nextTest) < 0 ? 'Overdue' : `${getDaysUntilTest(entry.nextTest)}d`}
                      </Badge>
                    )}
                  </div>
                </TableCell>
                <TableCell>{entry.frequency}</TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="h-8 w-8 p-0" onClick={(e) => e.stopPropagation()}>
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => onControlSelect?.(entry)}>
                        <Eye className="mr-2 h-4 w-4" />
                        View Details
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Edit className="mr-2 h-4 w-4" />
                        Edit Control
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Calendar className="mr-2 h-4 w-4" />
                        Schedule Test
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