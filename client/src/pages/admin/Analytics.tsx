import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  Calendar,
  DollarSign,
  Download,
  LineChart,
  PieChart,
  TrendingUp,
  Users,
} from "lucide-react";

export default function Analytics() {
  const kpis = [
    {
      title: "Total Revenue",
      value: "$124,500",
      change: 12.5,
      trend: "up",
      period: "vs last month",
    },
    {
      title: "Leads Generated",
      value: "1,247",
      change: 8.3,
      trend: "up",
      period: "vs last month",
    },
    {
      title: "Conversion Rate",
      value: "24.5%",
      change: 2.1,
      trend: "up",
      period: "vs last month",
    },
    {
      title: "Avg Deal Size",
      value: "$4,850",
      change: -3.2,
      trend: "down",
      period: "vs last month",
    },
  ];

  const channelPerformance = [
    { channel: "Website", leads: 456, conversion: 28, revenue: 45000 },
    { channel: "Email", leads: 312, conversion: 22, revenue: 32000 },
    { channel: "Voice", leads: 234, conversion: 35, revenue: 28000 },
    { channel: "Referral", leads: 156, conversion: 42, revenue: 19500 },
    { channel: "Social", leads: 89, conversion: 15, revenue: 8000 },
  ];

  const moduleMetrics = [
    { name: "Lead Management", tasks: 1247, success: 98.5, time: "2.3s" },
    { name: "AI Voice", tasks: 892, success: 95.2, time: "4.5m" },
    { name: "AI Email", tasks: 2156, success: 99.1, time: "1.2s" },
    { name: "DocSync", tasks: 567, success: 97.8, time: "3.4s" },
    { name: "Garage Sale", tasks: 234, success: 94.5, time: "8.2s" },
    { name: "Real Estate Intel", tasks: 456, success: 96.3, time: "5.1s" },
    { name: "Loan Intel", tasks: 189, success: 98.2, time: "4.8s" },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Analytics</h1>
          <p className="text-muted-foreground">
            System-wide performance metrics and business intelligence
          </p>
        </div>
        <div className="flex gap-2">
          <Select defaultValue="30d">
            <SelectTrigger className="w-32">
              <Calendar className="mr-2 h-4 w-4" />
              <SelectValue placeholder="Period" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 90 days</SelectItem>
              <SelectItem value="1y">Last year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid gap-4 md:grid-cols-4">
        {kpis.map((kpi) => (
          <Card key={kpi.title} className="card-electric">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {kpi.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{kpi.value}</div>
              <div className="flex items-center gap-1 text-xs">
                {kpi.trend === "up" ? (
                  <ArrowUpRight className="h-3 w-3 text-success" />
                ) : (
                  <ArrowDownRight className="h-3 w-3 text-destructive" />
                )}
                <span
                  className={
                    kpi.trend === "up" ? "text-success" : "text-destructive"
                  }
                >
                  {kpi.change > 0 ? "+" : ""}
                  {kpi.change}%
                </span>
                <span className="text-muted-foreground">{kpi.period}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Revenue Trend */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <LineChart className="h-5 w-5 text-primary" />
              Revenue Trend
            </CardTitle>
            <CardDescription>Monthly revenue over time</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[250px] flex items-center justify-center text-muted-foreground">
              <div className="text-center">
                <TrendingUp className="h-12 w-12 mx-auto mb-2" />
                <p>Revenue chart visualization</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Channel Performance */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PieChart className="h-5 w-5 text-accent" />
              Channel Performance
            </CardTitle>
            <CardDescription>Lead sources and conversion rates</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {channelPerformance.map((channel) => (
                <div
                  key={channel.channel}
                  className="flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-24 font-medium">{channel.channel}</div>
                    <div className="text-sm text-muted-foreground">
                      {channel.leads} leads
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <Badge variant="outline" className="border-success/50 text-success">
                      {channel.conversion}% conv
                    </Badge>
                    <span className="text-sm font-medium w-20 text-right">
                      ${channel.revenue.toLocaleString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Module Performance */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-primary" />
            Module Performance
          </CardTitle>
          <CardDescription>
            Task completion and success rates by system module
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4">Module</th>
                  <th className="text-right py-3 px-4">Tasks</th>
                  <th className="text-right py-3 px-4">Success Rate</th>
                  <th className="text-right py-3 px-4">Avg Time</th>
                  <th className="text-right py-3 px-4">Status</th>
                </tr>
              </thead>
              <tbody>
                {moduleMetrics.map((module) => (
                  <tr
                    key={module.name}
                    className="border-b border-border/50 hover:bg-muted/30"
                  >
                    <td className="py-3 px-4 font-medium">{module.name}</td>
                    <td className="py-3 px-4 text-right">
                      {module.tasks.toLocaleString()}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <span
                        className={
                          module.success >= 98
                            ? "text-success"
                            : module.success >= 95
                              ? "text-warning"
                              : "text-destructive"
                        }
                      >
                        {module.success}%
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right text-muted-foreground">
                      {module.time}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <Badge
                        variant="outline"
                        className="border-success/50 text-success"
                      >
                        Healthy
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Users
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-primary" />
              <span className="text-2xl font-bold">1,247</span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Active Workflows
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-accent" />
              <span className="text-2xl font-bold">24</span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              API Calls Today
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-success" />
              <span className="text-2xl font-bold">45.2K</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
