import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ArrowDownLeft,
  ArrowUpRight,
  Bot,
  CheckCircle2,
  Clock,
  Edit,
  Eye,
  Mail,
  MailOpen,
  MousePointerClick,
  Plus,
  Send,
  Settings,
  User,
} from "lucide-react";

export default function AIEmail() {
  const emailStats = {
    totalToday: 156,
    inbound: 89,
    outbound: 67,
    opened: 52,
    clicked: 23,
    aiDrafted: 45,
    humanOverride: 8,
  };

  const recentEmails = [
    {
      id: 1,
      direction: "inbound",
      from: "john.smith@example.com",
      subject: "Re: Proposal for Q4 Partnership",
      status: "responded",
      priority: "high",
      classification: "sales",
      aiDraft: true,
      time: "5 min ago",
    },
    {
      id: 2,
      direction: "outbound",
      to: "sarah.j@company.com",
      subject: "Follow-up: Meeting Scheduled for Tomorrow",
      status: "delivered",
      priority: "normal",
      classification: "follow_up",
      aiDraft: true,
      time: "15 min ago",
    },
    {
      id: 3,
      direction: "inbound",
      from: "support@vendor.com",
      subject: "Invoice #12345 - Payment Confirmation",
      status: "triaged",
      priority: "low",
      classification: "billing",
      aiDraft: false,
      time: "1 hour ago",
    },
    {
      id: 4,
      direction: "outbound",
      to: "leads@prospects.com",
      subject: "Introducing Infinity X AI Solutions",
      status: "opened",
      priority: "normal",
      classification: "outreach",
      aiDraft: true,
      time: "2 hours ago",
    },
  ];

  const emailSequences = [
    { name: "New Lead Welcome", steps: 5, active: 12, completed: 156, status: "active" },
    { name: "Follow-up Nurture", steps: 7, active: 45, completed: 234, status: "active" },
    { name: "Appointment Reminder", steps: 3, active: 8, completed: 89, status: "active" },
    { name: "Re-engagement Campaign", steps: 4, active: 0, completed: 67, status: "paused" },
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "border-destructive/50 text-destructive";
      case "urgent":
        return "border-destructive text-destructive";
      default:
        return "border-muted";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">AI Email System</h1>
          <p className="text-muted-foreground">
            Vertex AI Gemini powered email triage and automation
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Settings className="mr-2 h-4 w-4" />
            Configure
          </Button>
          <Button className="glow-blue">
            <Plus className="mr-2 h-4 w-4" />
            New Sequence
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="card-electric">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Emails Today
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{emailStats.totalToday}</div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <span className="flex items-center text-success">
                <ArrowDownLeft className="h-3 w-3 mr-1" />
                {emailStats.inbound}
              </span>
              <span className="flex items-center text-primary">
                <ArrowUpRight className="h-3 w-3 mr-1" />
                {emailStats.outbound}
              </span>
            </div>
          </CardContent>
        </Card>
        <Card className="card-electric">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Open Rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-success">
              {Math.round((emailStats.opened / emailStats.outbound) * 100)}%
            </div>
            <p className="text-xs text-muted-foreground">
              {emailStats.opened} opened
            </p>
          </CardContent>
        </Card>
        <Card className="card-electric">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Click Rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">
              {Math.round((emailStats.clicked / emailStats.opened) * 100)}%
            </div>
            <p className="text-xs text-muted-foreground">
              {emailStats.clicked} clicked
            </p>
          </CardContent>
        </Card>
        <Card className="card-electric">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              AI Drafted
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-accent">{emailStats.aiDrafted}</div>
            <p className="text-xs text-muted-foreground">
              {emailStats.humanOverride} overrides
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="inbox" className="space-y-4">
        <TabsList>
          <TabsTrigger value="inbox">Email Activity</TabsTrigger>
          <TabsTrigger value="sequences">Sequences</TabsTrigger>
          <TabsTrigger value="settings">Email Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="inbox" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mail className="h-5 w-5 text-primary" />
                Recent Emails
              </CardTitle>
              <CardDescription>AI-triaged and processed emails</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentEmails.map((email) => (
                  <div
                    key={email.id}
                    className="flex items-center justify-between p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`h-10 w-10 rounded-full flex items-center justify-center ${
                          email.direction === "inbound"
                            ? "bg-success/10"
                            : "bg-primary/10"
                        }`}
                      >
                        {email.direction === "inbound" ? (
                          <ArrowDownLeft className="h-5 w-5 text-success" />
                        ) : (
                          <Send className="h-5 w-5 text-primary" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium">
                          {email.direction === "inbound" ? email.from : email.to}
                        </p>
                        <p className="text-sm text-muted-foreground truncate max-w-[300px]">
                          {email.subject}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Badge variant="outline" className={getPriorityColor(email.priority)}>
                        {email.priority}
                      </Badge>
                      <Badge variant="outline">{email.classification}</Badge>
                      <div className="flex items-center gap-1">
                        {email.status === "opened" && (
                          <MailOpen className="h-4 w-4 text-success" />
                        )}
                        {email.status === "delivered" && (
                          <CheckCircle2 className="h-4 w-4 text-primary" />
                        )}
                        {email.aiDraft && <Bot className="h-4 w-4 text-accent" />}
                      </div>
                      <span className="text-xs text-muted-foreground w-20 text-right">
                        {email.time}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="sequences" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-accent" />
                Email Sequences
              </CardTitle>
              <CardDescription>Automated email workflows using Cloud Tasks</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {emailSequences.map((sequence) => (
                  <div
                    key={sequence.name}
                    className="p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <p className="font-medium">{sequence.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {sequence.steps} steps • {sequence.active} active •{" "}
                          {sequence.completed} completed
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge
                          variant="outline"
                          className={
                            sequence.status === "active"
                              ? "border-success/50 text-success"
                              : "border-muted"
                          }
                        >
                          {sequence.status}
                        </Badge>
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    <Progress
                      value={
                        (sequence.completed / (sequence.completed + sequence.active)) * 100
                      }
                      className="h-1"
                    />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Email Authentication</CardTitle>
                <CardDescription>SPF/DKIM/DMARC configuration</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { name: "SPF", status: "configured" },
                    { name: "DKIM", status: "configured" },
                    { name: "DMARC", status: "configured" },
                  ].map((auth) => (
                    <div key={auth.name} className="flex items-center justify-between">
                      <span>{auth.name}</span>
                      <Badge
                        variant="outline"
                        className="border-success/50 text-success"
                      >
                        <CheckCircle2 className="mr-1 h-3 w-3" />
                        {auth.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Human Override Controls</CardTitle>
                <CardDescription>Manual intervention settings</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span>Review before send</span>
                    <Badge variant="outline">High priority only</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Auto-respond</span>
                    <Badge variant="outline" className="border-success/50 text-success">
                      Enabled
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Escalation threshold</span>
                    <Badge variant="outline">Negative sentiment</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
