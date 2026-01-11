import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ArrowRight,
  Banknote,
  Building,
  Calculator,
  CheckCircle2,
  CreditCard,
  DollarSign,
  FileCheck,
  FileText,
  Percent,
  Plus,
  TrendingDown,
  TrendingUp,
  User,
} from "lucide-react";

export default function LoanIntel() {
  const stats = {
    activeApplications: 28,
    preApproved: 15,
    inReview: 8,
    approved: 5,
    avgRate: 6.75,
    totalVolume: 4250000,
  };

  const applications = [
    {
      id: 1,
      applicant: "John Smith",
      type: "Business",
      amount: 250000,
      status: "pre_approved",
      score: 92,
      rate: 6.5,
      term: 60,
      progress: 75,
    },
    {
      id: 2,
      applicant: "Sarah Johnson",
      type: "Personal",
      amount: 50000,
      status: "in_review",
      score: 78,
      rate: 8.2,
      term: 36,
      progress: 45,
    },
    {
      id: 3,
      applicant: "Tech Solutions Inc",
      type: "Business",
      amount: 500000,
      status: "documents",
      score: 85,
      rate: 6.8,
      term: 84,
      progress: 30,
    },
    {
      id: 4,
      applicant: "Michael Brown",
      type: "Personal",
      amount: 25000,
      status: "approved",
      score: 88,
      rate: 7.5,
      term: 24,
      progress: 100,
    },
  ];

  const rateComparison = [
    { lender: "Bank of America", business: 6.5, personal: 8.0, sba: 5.5 },
    { lender: "Chase", business: 6.75, personal: 8.25, sba: 5.75 },
    { lender: "Wells Fargo", business: 6.25, personal: 7.75, sba: 5.25 },
    { lender: "US Bank", business: 6.8, personal: 8.5, sba: 5.8 },
    { lender: "Capital One", business: 7.0, personal: 8.0, sba: 6.0 },
  ];

  const getStatusBadge = (status: string) => {
    const styles: Record<string, string> = {
      pre_approved: "border-success/50 text-success",
      in_review: "border-primary/50 text-primary",
      documents: "border-warning/50 text-warning",
      approved: "border-accent/50 text-accent",
      denied: "border-destructive/50 text-destructive",
    };
    return styles[status] || "border-muted";
  };

  const getStatusLabel = (status: string) => {
    const labels: Record<string, string> = {
      pre_approved: "Pre-Approved",
      in_review: "In Review",
      documents: "Documents Needed",
      approved: "Approved",
      denied: "Denied",
    };
    return labels[status] || status;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Loan Intelligence</h1>
          <p className="text-muted-foreground">
            AI-powered qualification analysis and rate comparison
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Calculator className="mr-2 h-4 w-4" />
            Calculator
          </Button>
          <Button className="glow-blue">
            <Plus className="mr-2 h-4 w-4" />
            New Application
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-6">
        <Card className="card-electric">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Active
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.activeApplications}</div>
          </CardContent>
        </Card>
        <Card className="card-electric">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Pre-Approved
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">{stats.preApproved}</div>
          </CardContent>
        </Card>
        <Card className="card-electric">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              In Review
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{stats.inReview}</div>
          </CardContent>
        </Card>
        <Card className="card-electric">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Approved
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-accent">{stats.approved}</div>
          </CardContent>
        </Card>
        <Card className="card-electric">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Avg Rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.avgRate}%</div>
          </CardContent>
        </Card>
        <Card className="card-electric">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Volume
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${(stats.totalVolume / 1000000).toFixed(1)}M
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="applications" className="space-y-4">
        <TabsList>
          <TabsTrigger value="applications">Applications</TabsTrigger>
          <TabsTrigger value="rates">Rate Comparison</TabsTrigger>
          <TabsTrigger value="workflow">Workflow</TabsTrigger>
        </TabsList>

        <TabsContent value="applications" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-primary" />
                Loan Applications
              </CardTitle>
              <CardDescription>AI-scored qualification analysis</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {applications.map((app) => (
                  <div
                    key={app.id}
                    className="p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-4">
                        <div
                          className={`h-12 w-12 rounded-lg flex items-center justify-center ${
                            app.type === "Business" ? "bg-primary/10" : "bg-accent/10"
                          }`}
                        >
                          {app.type === "Business" ? (
                            <Building className="h-6 w-6 text-primary" />
                          ) : (
                            <User className="h-6 w-6 text-accent" />
                          )}
                        </div>
                        <div>
                          <p className="font-medium">{app.applicant}</p>
                          <p className="text-sm text-muted-foreground">
                            {app.type} Loan • ${app.amount.toLocaleString()} • {app.term} months
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right hidden md:block">
                          <p className="text-lg font-bold">{app.rate}%</p>
                          <p className="text-xs text-muted-foreground">Rate</p>
                        </div>
                        <div className="text-right hidden md:block">
                          <p
                            className={`text-lg font-bold ${
                              app.score >= 85
                                ? "text-success"
                                : app.score >= 70
                                  ? "text-warning"
                                  : "text-destructive"
                            }`}
                          >
                            {app.score}
                          </p>
                          <p className="text-xs text-muted-foreground">Score</p>
                        </div>
                        <Badge variant="outline" className={getStatusBadge(app.status)}>
                          {getStatusLabel(app.status)}
                        </Badge>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Progress value={app.progress} className="flex-1 h-2" />
                      <span className="text-xs text-muted-foreground w-12">
                        {app.progress}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="rates" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Percent className="h-5 w-5 text-accent" />
                Rate Comparison
              </CardTitle>
              <CardDescription>Current rates across major lenders</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4">Lender</th>
                      <th className="text-center py-3 px-4">Business</th>
                      <th className="text-center py-3 px-4">Personal</th>
                      <th className="text-center py-3 px-4">SBA</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rateComparison.map((lender) => (
                      <tr
                        key={lender.lender}
                        className="border-b border-border/50 hover:bg-muted/30"
                      >
                        <td className="py-3 px-4 font-medium">{lender.lender}</td>
                        <td className="py-3 px-4 text-center">
                          <span className="text-primary font-bold">{lender.business}%</span>
                        </td>
                        <td className="py-3 px-4 text-center">
                          <span className="text-accent font-bold">{lender.personal}%</span>
                        </td>
                        <td className="py-3 px-4 text-center">
                          <span className="text-success font-bold">{lender.sba}%</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="workflow" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Approval Workflow Automation</CardTitle>
              <CardDescription>
                AI-powered document preparation and approval process
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap items-center justify-center gap-4">
                {[
                  { name: "Application", icon: FileText, status: "complete" },
                  { name: "AI Analysis", icon: Calculator, status: "complete" },
                  { name: "Document Prep", icon: FileCheck, status: "active" },
                  { name: "Lender Match", icon: Building, status: "pending" },
                  { name: "Approval", icon: CheckCircle2, status: "pending" },
                  { name: "Funding", icon: Banknote, status: "pending" },
                ].map((step, index) => (
                  <div key={step.name} className="flex items-center gap-2">
                    <div className="text-center">
                      <div
                        className={`h-16 w-16 rounded-xl flex items-center justify-center mx-auto ${
                          step.status === "complete"
                            ? "bg-success/20"
                            : step.status === "active"
                              ? "bg-primary/20 glow-blue"
                              : "bg-muted"
                        }`}
                      >
                        <step.icon
                          className={`h-8 w-8 ${
                            step.status === "complete"
                              ? "text-success"
                              : step.status === "active"
                                ? "text-primary"
                                : "text-muted-foreground"
                          }`}
                        />
                      </div>
                      <p className="text-xs mt-2 text-muted-foreground">{step.name}</p>
                    </div>
                    {index < 5 && (
                      <ArrowRight className="hidden md:block h-5 w-5 text-muted-foreground" />
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
