import { useTranslation } from "react-i18next";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { ArrowRight } from "lucide-react";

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
  }
];



export function TestingCalendarSummary() {
  const { t } = useTranslation();
  
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-green-100 text-green-800">{t('Completed')}</Badge>;
      case "in-progress":
        return <Badge className="bg-blue-100 text-blue-800">{t('In_Progress')}</Badge>;
      case "scheduled":
        return <Badge className="bg-gray-100 text-gray-800">{t('Scheduled')}</Badge>;
      case "overdue":
        return <Badge variant="destructive">{t('Overdue')}</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "critical":
        return <Badge variant="destructive">{t('Critical')}</Badge>;
      case "high":
        return <Badge className="bg-orange-100 text-orange-800">{t('High')}</Badge>;
      case "medium":
        return <Badge variant="secondary">{t('Medium')}</Badge>;
      case "low":
        return <Badge variant="outline">{t('Low')}</Badge>;
      default:
        return <Badge variant="secondary">{priority}</Badge>;
    }
  };
  
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>{t('Upcoming_Tests')}</CardTitle>
        <Button variant="outline" size="sm">
          {t('View_Calendar')}
          <ArrowRight className="w-4 h-4 ms-2" />
        </Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{t('Control_Name')}</TableHead>
              <TableHead>{t('Scheduled_Date')}</TableHead>
              <TableHead>{t('Priority')}</TableHead>
              <TableHead>{t('Status')}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {testingEvents.slice(0, 4).map((event) => (
              <TableRow key={event.id}>
                <TableCell className="font-medium">{event.controlName}</TableCell>
                <TableCell>{event.scheduledDate}</TableCell>
                <TableCell>{getPriorityBadge(event.priority)}</TableCell>
                <TableCell>{getStatusBadge(event.status)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}