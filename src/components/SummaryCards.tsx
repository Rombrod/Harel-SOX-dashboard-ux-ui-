import { useTranslation } from "react-i18next";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { Calendar, FileText, Users, Target, AlertCircle, CheckCircle2 } from "lucide-react";

const summaryData = [
  {
    title: "Upcoming Deadlines",
    icon: Calendar,
    items: [
      { name: "Q2 Testing Phase", date: "Aug 15, 2025", status: "urgent" },
      { name: "IT General Controls Review", date: "Aug 20, 2025", status: "warning" },
      { name: "Financial Close Controls", date: "Aug 31, 2025", status: "normal" },
    ]
  },
  {
    title: "Recent Activities",
    icon: FileText,
    items: [
      { name: "Control AC-001 updated", time: "2 hours ago", user: "Sarah Chen" },
      { name: "Testing completed for Rev-Cycle", time: "4 hours ago", user: "Mike Johnson" },
      { name: "New deficiency reported", time: "1 day ago", user: "Alex Rodriguez" },
    ]
  },
  {
    title: "Team Performance",
    icon: Users,
    metrics: [
      { label: "Tests Completed", value: 156, target: 180, percentage: 87 },
      { label: "Controls Reviewed", value: 89, target: 100, percentage: 89 },
      { label: "Issues Resolved", value: 34, target: 40, percentage: 85 },
    ]
  },
  {
    title: "Risk Areas",
    icon: Target,
    risks: [
      { area: "IT Security Controls", level: "High", issues: 3 },
      { area: "Revenue Recognition", level: "Medium", issues: 2 },
      { area: "Inventory Management", level: "Low", issues: 1 },
    ]
  }
];

export function SummaryCards() {
  const { t } = useTranslation();
  
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2>{t('Summary_Overview')}</h2>
        <Button variant="outline" size="sm">{t('View_All')}</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Upcoming Deadlines */}
        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              <span>{t('Upcoming_Deadlines')}</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {summaryData[0].items.map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <div>
                  <p className="text-sm">{item.name}</p>
                  <p className="text-xs text-muted-foreground">{item.date}</p>
                </div>
                <Badge 
                  variant={item.status === 'urgent' ? 'destructive' : item.status === 'warning' ? 'outline' : 'secondary'}
                  className={item.status === 'warning' ? 'text-orange-600 border-orange-600' : ''}
                >
                  {item.status === 'urgent' ? t('Urgent') : item.status === 'warning' ? t('Soon') : t('Normal')}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Recent Activities */}
        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5" />
              <span>{t('Recent_Activities')}</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {summaryData[1].items.map((item, index) => (
              <div key={index}>
                <p className="text-sm">{item.name}</p>
                <p className="text-xs text-muted-foreground">{item.time} by {item.user}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Team Performance */}
        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              <span>{t('Team_Performance')}</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {summaryData[2].metrics.map((metric, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>{metric.label}</span>
                  <span>{metric.value}/{metric.target}</span>
                </div>
                <Progress value={metric.percentage} />
                <p className="text-xs text-muted-foreground">{metric.percentage}% {t('complete')}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Risk Areas */}
        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5" />
              <span>{t('Risk_Areas')}</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {summaryData[3].risks.map((risk, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {risk.level === 'High' ? (
                    <AlertCircle className="w-4 h-4 text-red-500" />
                  ) : risk.level === 'Medium' ? (
                    <AlertCircle className="w-4 h-4 text-orange-500" />
                  ) : (
                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                  )}
                  <div>
                    <p className="text-sm">{risk.area}</p>
                    <p className="text-xs text-muted-foreground">{risk.issues} {t('issues')}</p>
                  </div>
                </div>
                <Badge 
                  variant={risk.level === 'High' ? 'destructive' : risk.level === 'Medium' ? 'outline' : 'secondary'}
                  className={risk.level === 'Medium' ? 'text-orange-600 border-orange-600' : ''}
                >
                  {t(risk.level)}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}