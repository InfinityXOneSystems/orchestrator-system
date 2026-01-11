import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ArrowDownLeft,
  ArrowUpRight,
  Bot,
  Clock,
  Mic,
  Phone,
  PhoneCall,
  PhoneIncoming,
  PhoneOutgoing,
  Play,
  Settings,
  TrendingUp,
  User,
} from "lucide-react";

export default function AIVoice() {
  const callStats = {
    totalToday: 38,
    inbound: 24,
    outbound: 14,
    avgDuration: "4:32",
    aiHandled: 35,
    transferred: 3,
    qualifiedLeads: 8,
  };

  const recentCalls = [
    {
      id: 1,
      direction: "inbound",
      from: "+1 (555) 123-4567",
      to: "Main Line",
      duration: "5:23",
      status: "completed",
      aiHandled: true,
      sentiment: "positive",
      score: 85,
      time: "10 min ago",
    },
    {
      id: 2,
      direction: "outbound",
      from: "AI Agent",
      to: "+1 (555) 234-5678",
      duration: "3:45",
      status: "completed",
      aiHandled: true,
      sentiment: "neutral",
      score: 72,
      time: "25 min ago",
    },
    {
      id: 3,
      direction: "inbound",
      from: "+1 (555) 345-6789",
      to: "Support Line",
      duration: "8:12",
      status: "transferred",
      aiHandled: false,
      sentiment: "negative",
      score: 45,
      time: "1 hour ago",
    },
    {
      id: 4,
      direction: "outbound",
      from: "AI Agent",
      to: "+1 (555) 456-7890",
      duration: "2:18",
      status: "no_answer",
      aiHandled: true,
      sentiment: null,
      score: null,
      time: "2 hours ago",
    },
  ];

  const voiceScripts = [
    { name: "Inbound Receptionist", type: "receptionist", calls: 156, active: true },
    { name: "Cold Call - Real Estate", type: "cold_call", calls: 89, active: true },
    { name: "Appointment Setter", type: "appointment", calls: 67, active: true },
    { name: "Follow-up Sequence", type: "follow_up", calls: 45, active: false },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">AI Voice System</h1>
          <p className="text-muted-foreground">
            Dialogflow CX powered inbound/outbound voice automation
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Settings className="mr-2 h-4 w-4" />
            Configure
          </Button>
          <Button className="glow-green">
            <PhoneCall className="mr-2 h-4 w-4" />
            Test Call
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="card-electric">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Calls Today
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{callStats.totalToday}</div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <span className="flex items-center text-success">
                <ArrowDownLeft className="h-3 w-3 mr-1" />
                {callStats.inbound}
              </span>
              <span className="flex items-center text-primary">
                <ArrowUpRight className="h-3 w-3 mr-1" />
                {callStats.outbound}
              </span>
            </div>
          </CardContent>
        </Card>
        <Card className="card-electric">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              AI Handled
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-success">{callStats.aiHandled}</div>
            <p className="text-xs text-muted-foreground">
              {Math.round((callStats.aiHandled / callStats.totalToday) * 100)}% automation rate
            </p>
          </CardContent>
        </Card>
        <Card className="card-electric">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Avg Duration
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{callStats.avgDuration}</div>
            <p className="text-xs text-muted-foreground">Minutes per call</p>
          </CardContent>
        </Card>
        <Card className="card-electric">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Qualified Leads
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-accent">{callStats.qualifiedLeads}</div>
            <p className="text-xs text-muted-foreground">From voice interactions</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="calls" className="space-y-4">
        <TabsList>
          <TabsTrigger value="calls">Recent Calls</TabsTrigger>
          <TabsTrigger value="scripts">Voice Scripts</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="calls" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Phone className="h-5 w-5 text-primary" />
                Call Log
              </CardTitle>
              <CardDescription>Recent voice interactions and transcriptions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentCalls.map((call) => (
                  <div
                    key={call.id}
                    className="flex items-center justify-between p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`h-10 w-10 rounded-full flex items-center justify-center ${
                          call.direction === "inbound"
                            ? "bg-success/10"
                            : "bg-primary/10"
                        }`}
                      >
                        {call.direction === "inbound" ? (
                          <PhoneIncoming className="h-5 w-5 text-success" />
                        ) : (
                          <PhoneOutgoing className="h-5 w-5 text-primary" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium">
                          {call.direction === "inbound" ? call.from : call.to}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {call.direction === "inbound" ? "Inbound" : "Outbound"} •{" "}
                          {call.duration}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      {call.score !== null && (
                        <div className="text-right hidden md:block">
                          <p
                            className={`text-sm font-bold ${
                              call.score >= 70
                                ? "text-success"
                                : call.score >= 50
                                  ? "text-warning"
                                  : "text-destructive"
                            }`}
                          >
                            {call.score}
                          </p>
                          <p className="text-xs text-muted-foreground">Score</p>
                        </div>
                      )}
                      <div className="text-right hidden md:block">
                        <p className="text-sm">{call.time}</p>
                      </div>
                      <Badge
                        variant="outline"
                        className={
                          call.status === "completed"
                            ? "border-success/50 text-success"
                            : call.status === "transferred"
                              ? "border-warning/50 text-warning"
                              : "border-muted"
                        }
                      >
                        {call.aiHandled ? (
                          <Bot className="mr-1 h-3 w-3" />
                        ) : (
                          <User className="mr-1 h-3 w-3" />
                        )}
                        {call.status}
                      </Badge>
                      <Button variant="ghost" size="icon">
                        <Play className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="scripts" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mic className="h-5 w-5 text-accent" />
                Voice Scripts
              </CardTitle>
              <CardDescription>Dialogflow CX conversation flows</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                {voiceScripts.map((script) => (
                  <div
                    key={script.name}
                    className="p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                          <Mic className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium">{script.name}</p>
                          <p className="text-xs text-muted-foreground">{script.type}</p>
                        </div>
                      </div>
                      <Badge
                        variant="outline"
                        className={
                          script.active
                            ? "border-success/50 text-success"
                            : "border-muted"
                        }
                      >
                        {script.active ? "Active" : "Inactive"}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">
                        {script.calls} calls this month
                      </span>
                      <Button variant="ghost" size="sm">
                        Edit
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Call Volume Trend</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[200px] flex items-center justify-center text-muted-foreground">
                  <TrendingUp className="h-12 w-12" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Sentiment Analysis</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Positive</span>
                      <span className="text-success">68%</span>
                    </div>
                    <Progress value={68} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Neutral</span>
                      <span className="text-muted-foreground">24%</span>
                    </div>
                    <Progress value={24} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Negative</span>
                      <span className="text-destructive">8%</span>
                    </div>
                    <Progress value={8} className="h-2" />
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
