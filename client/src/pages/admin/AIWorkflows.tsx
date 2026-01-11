import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Clock,
  GitBranch,
  Layers,
  Pause,
  Play,
  Plus,
  RefreshCw,
  Settings,
  Users,
  Workflow,
  Zap,
} from "lucide-react";

export default function AIWorkflows() {
  const workflows = [
    {
      id: 1,
      name: "Lead Capture → Qualification",
      description: "Capture leads from all sources and auto-qualify",
      status: "active",
      executions: 1247,
      successRate: 98.5,
      avgTime: "2.3s",
      steps: 5,
    },
    {
      id: 2,
      name: "Outreach Sequence",
      description: "Multi-channel outreach via email, voice, and SMS",
      status: "active",
      executions: 892,
      successRate: 95.2,
      avgTime: "45s",
      steps: 8,
    },
    {
      id: 3,
      name: "Document Generation",
      description: "Auto-generate contracts, proposals, and SOPs",
      status: "active",
      executions: 456,
      successRate: 99.1,
      avgTime: "12s",
      steps: 4,
    },
    {
      id: 4,
      name: "Billing & Invoicing",
      description: "Automated billing, invoicing, and payment collection",
      status: "paused",
      executions: 234,
      successRate: 97.8,
      avgTime: "5s",
      steps: 6,
    },
    {
      id: 5,
      name: "Client Retention",
      description: "Proactive engagement and satisfaction monitoring",
      status: "active",
      executions: 678,
      successRate: 94.5,
      avgTime: "30s",
      steps: 7,
    },
  ];

  const aiAgents = [
    {
      name: "Lead Qualifier",
      role: "Scores and qualifies incoming leads",
      status: "active",
      tasks: 156,
      assistant: "Lead Qualifier Assistant",
    },
    {
      name: "Outreach Specialist",
      role: "Manages multi-channel communication",
      status: "active",
      tasks: 89,
      assistant: "Outreach Assistant",
    },
    {
      name: "Document Analyst",
      role: "Generates and analyzes documents",
      status: "active",
      tasks: 45,
      assistant: "Document Assistant",
    },
    {
      name: "Billing Manager",
      role: "Handles invoicing and payments",
      status: "standby",
      tasks: 23,
      assistant: "Billing Assistant",
    },
    {
      name: "Retention Specialist",
      role: "Monitors client satisfaction",
      status: "active",
      tasks: 67,
      assistant: "Retention Assistant",
    },
    {
      name: "System Orchestrator",
      role: "Coordinates all AI agents",
      status: "active",
      tasks: 234,
      assistant: "Orchestrator Assistant",
    },
  ];

  const pipelineStages = [
    { name: "Capture", count: 12, color: "bg-primary" },
    { name: "Qualify", count: 8, color: "bg-blue-500" },
    { name: "Outreach", count: 15, color: "bg-purple-500" },
    { name: "Schedule", count: 5, color: "bg-accent" },
    { name: "Deliver", count: 3, color: "bg-success" },
    { name: "Bill", count: 2, color: "bg-warning" },
    { name: "Retain", count: 45, color: "bg-pink-500" },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">AI Workflows</h1>
          <p className="text-muted-foreground">
            Autonomous business process orchestration with Swarm AI
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Settings className="mr-2 h-4 w-4" />
            Configure
          </Button>
          <Button className="glow-blue">
            <Plus className="mr-2 h-4 w-4" />
            New Workflow
          </Button>
        </div>
      </div>

      {/* Pipeline Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Workflow className="h-5 w-5 text-primary" />
            Autonomous Pipeline
          </CardTitle>
          <CardDescription>
            End-to-end business automation: Capture → Qualify → Outreach → Schedule → Deliver → Bill → Retain
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between gap-2 overflow-x-auto pb-2">
            {pipelineStages.map((stage, index) => (
              <div key={stage.name} className="flex items-center gap-2">
                <div className="text-center min-w-[80px]">
                  <div
                    className={`h-14 w-14 mx-auto rounded-full flex items-center justify-center ${stage.color}/20`}
                  >
                    <span className={`text-lg font-bold ${stage.color.replace("bg-", "text-")}`}>
                      {stage.count}
                    </span>
                  </div>
                  <p className="text-xs mt-2 text-muted-foreground">{stage.name}</p>
                </div>
                {index < pipelineStages.length - 1 && (
                  <ArrowRight className="h-4 w-4 text-muted-foreground shrink-0" />
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Workflows */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <GitBranch className="h-5 w-5 text-accent" />
              Active Workflows
            </CardTitle>
            <CardDescription>Automated business processes</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {workflows.map((workflow) => (
                <div
                  key={workflow.id}
                  className="p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <p className="font-medium">{workflow.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {workflow.description}
                      </p>
                    </div>
                    <Switch checked={workflow.status === "active"} />
                  </div>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{workflow.executions.toLocaleString()} runs</span>
                    <span className="text-success">{workflow.successRate}% success</span>
                    <span>{workflow.avgTime} avg</span>
                    <span>{workflow.steps} steps</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* AI Agents */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bot className="h-5 w-5 text-primary" />
              AI Agent Team
            </CardTitle>
            <CardDescription>
              Autonomous agents with backup assistants
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {aiAgents.map((agent) => (
                <div
                  key={agent.name}
                  className="p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className={`h-10 w-10 rounded-lg flex items-center justify-center ${
                          agent.status === "active"
                            ? "bg-success/20"
                            : "bg-muted"
                        }`}
                      >
                        <Bot
                          className={`h-5 w-5 ${
                            agent.status === "active"
                              ? "text-success"
                              : "text-muted-foreground"
                          }`}
                        />
                      </div>
                      <div>
                        <p className="font-medium">{agent.name}</p>
                        <p className="text-xs text-muted-foreground">{agent.role}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge
                        variant="outline"
                        className={
                          agent.status === "active"
                            ? "border-success/50 text-success"
                            : "border-muted"
                        }
                      >
                        {agent.status}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {agent.tasks} tasks
                      </span>
                    </div>
                  </div>
                  <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                    <Users className="h-3 w-3" />
                    <span>Backup: {agent.assistant}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Swarm Intelligence */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Layers className="h-5 w-5 text-accent" />
            Swarm AI Framework
          </CardTitle>
          <CardDescription>
            Distributed intelligence with automatic load balancing and failover
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-4">
            <div className="p-4 rounded-lg bg-muted/30 text-center">
              <Zap className="h-8 w-8 mx-auto mb-2 text-primary" />
              <p className="font-medium">Active Agents</p>
              <p className="text-2xl font-bold text-primary">6</p>
            </div>
            <div className="p-4 rounded-lg bg-muted/30 text-center">
              <RefreshCw className="h-8 w-8 mx-auto mb-2 text-success" />
              <p className="font-medium">Tasks/Hour</p>
              <p className="text-2xl font-bold text-success">1,247</p>
            </div>
            <div className="p-4 rounded-lg bg-muted/30 text-center">
              <Clock className="h-8 w-8 mx-auto mb-2 text-accent" />
              <p className="font-medium">Avg Response</p>
              <p className="text-2xl font-bold text-accent">1.2s</p>
            </div>
            <div className="p-4 rounded-lg bg-muted/30 text-center">
              <CheckCircle2 className="h-8 w-8 mx-auto mb-2 text-success" />
              <p className="font-medium">Success Rate</p>
              <p className="text-2xl font-bold text-success">99.7%</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
