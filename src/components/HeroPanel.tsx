import { useTranslation } from "react-i18next";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from "recharts";
import { TrendingUp, AlertTriangle, CheckCircle, Clock } from "lucide-react";

const complianceData = [
  { month: 'Jan', completed: 85, pending: 15, failed: 5 },
  { month: 'Feb', completed: 90, pending: 10, failed: 3 },
  { month: 'Mar', completed: 88, pending: 12, failed: 4 },
  { month: 'Apr', completed: 92, pending: 8, failed: 2 },
  { month: 'May', completed: 95, pending: 5, failed: 1 },
  { month: 'Jun', completed: 93, pending: 7, failed: 2 },
];

const controlStatusData = [
  { name: 'Effective', value: 78, color: '#22c55e' },
  { name: 'Needs Attention', value: 15, color: '#f59e0b' },
  { name: 'Deficient', value: 7, color: '#ef4444' },
];

const trendData = [
  { month: 'Jan', score: 85 },
  { month: 'Feb', score: 88 },
  { month: 'Mar', score: 87 },
  { month: 'Apr', score: 91 },
  { month: 'May', score: 94 },
  { month: 'Jun', score: 96 },
];

export function HeroPanel() {
  const { t } = useTranslation();
  
  return (
    <div className="space-y-6">
      {/* Key Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground">{t('Overall_Compliance')}</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-2xl font-medium">96%</span>
                  <Badge variant="secondary" className="bg-green-100 text-green-800">
                    <TrendingUp className="w-3 h-3 me-1" />
                    +2.1%
                  </Badge>
                </div>
              </div>
              <CheckCircle className="w-8 h-8 text-green-500" />
            </div>
            <Progress value={96} className="mt-3" />
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground">{t('Active_Controls')}</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-2xl font-medium">847</span>
                  <Badge variant="secondary">
                    +12 {t('this_month')}
                  </Badge>
                </div>
              </div>
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <div className="w-4 h-4 bg-blue-500 rounded-full" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground">{t('Pending_Tests')}</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-2xl font-medium">23</span>
                  <Badge variant="outline" className="text-orange-600 border-orange-600">
                    {t('Due_Soon')}
                  </Badge>
                </div>
              </div>
              <Clock className="w-8 h-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground">{t('Risk_Issues')}</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-2xl font-medium">7</span>
                  <Badge variant="destructive">
                    {t('High_Priority')}
                  </Badge>
                </div>
              </div>
              <AlertTriangle className="w-8 h-8 text-red-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>{t('Compliance_Trend')}</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={complianceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Bar dataKey="completed" fill="#22c55e" name="Completed" />
                <Bar dataKey="pending" fill="#f59e0b" name="Pending" />
                <Bar dataKey="failed" fill="#ef4444" name="Failed" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{t('Control_Status')}</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={controlStatusData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}`}
                >
                  {controlStatusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Compliance Score Trend */}
      <Card>
        <CardHeader>
                      <CardTitle>{t('Compliance_Score_Trend')}</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Line type="monotone" dataKey="score" stroke="#3b82f6" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}