import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  CheckCircle2,
  Cloud,
  FileText,
  FolderSync,
  GitBranch,
  Mail,
  MessageSquare,
  RefreshCw,
  Upload,
  Video,
  AlertCircle,
} from "lucide-react";
import { useState } from "react";

export default function DocSync() {
  const [isSyncing, setIsSyncing] = useState(false);

  const syncSources = [
    { name: "Google Drive", icon: Cloud, status: "synced", docs: 1247, lastSync: "2 min ago" },
    { name: "Gmail", icon: Mail, status: "synced", docs: 892, lastSync: "Just now" },
    { name: "Google Chat", icon: MessageSquare, status: "synced", docs: 156, lastSync: "5 min ago" },
    { name: "Meet Transcripts", icon: Video, status: "syncing", docs: 45, lastSync: "In progress" },
    { name: "GitHub Docs", icon: GitBranch, status: "synced", docs: 234, lastSync: "10 min ago" },
  ];

  const recentDocuments = [
    { name: "Q4 Sales Proposal - Enterprise Corp", type: "proposal", status: "generated", time: "5 min ago" },
    { name: "Service Level Agreement v2.1", type: "contract", status: "synced", time: "12 min ago" },
    { name: "Onboarding SOP - New Clients", type: "sop", status: "updated", time: "25 min ago" },
    { name: "Meeting Notes - Strategy Session", type: "transcript", status: "processed", time: "1 hour ago" },
    { name: "Technical Brief - API Integration", type: "brief", status: "synced", time: "2 hours ago" },
  ];

  const syncQueue = [
    { name: "Contract_Draft_v3.docx", operation: "update", source: "Drive", destination: "Firestore" },
    { name: "Lead_Report_Jan.xlsx", operation: "create", source: "Upload", destination: "Drive" },
    { name: "Meeting_2024_01_10.txt", operation: "sync", source: "Meet", destination: "GitHub" },
  ];

  const handleSync = () => {
    setIsSyncing(true);
    setTimeout(() => setIsSyncing(false), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">DocSync</h1>
          <p className="text-muted-foreground">
            Omni-directional document intelligence and synchronization
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Upload className="mr-2 h-4 w-4" />
            Upload
          </Button>
          <Button onClick={handleSync} disabled={isSyncing} className="glow-blue">
            <RefreshCw className={`mr-2 h-4 w-4 ${isSyncing ? "animate-spin" : ""}`} />
            {isSyncing ? "Syncing..." : "Sync All"}
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="card-electric">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Documents
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">2,574</div>
            <p className="text-xs text-muted-foreground">Across all sources</p>
          </CardContent>
        </Card>
        <Card className="card-electric">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Synced Today
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-success">156</div>
            <p className="text-xs text-muted-foreground">Documents processed</p>
          </CardContent>
        </Card>
        <Card className="card-electric">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Auto-Generated
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">23</div>
            <p className="text-xs text-muted-foreground">Contracts, SOPs, proposals</p>
          </CardContent>
        </Card>
        <Card className="card-electric">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Queue Size
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-warning">3</div>
            <p className="text-xs text-muted-foreground">Pending operations</p>
          </CardContent>
        </Card>
      </div>

      {/* Sync Sources */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FolderSync className="h-5 w-5 text-primary" />
            Sync Sources
          </CardTitle>
          <CardDescription>
            Bi-directional sync between Drive ↔ Firestore ↔ GitHub ↔ Admin
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {syncSources.map((source) => (
              <div
                key={source.name}
                className="flex items-center justify-between p-4 rounded-lg bg-muted/30"
              >
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <source.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">{source.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {source.docs.toLocaleString()} documents
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-sm">{source.lastSync}</p>
                    <p className="text-xs text-muted-foreground">Last sync</p>
                  </div>
                  <Badge
                    variant="outline"
                    className={
                      source.status === "synced"
                        ? "border-success/50 text-success"
                        : source.status === "syncing"
                          ? "border-primary/50 text-primary"
                          : "border-destructive/50 text-destructive"
                    }
                  >
                    {source.status === "syncing" && (
                      <RefreshCw className="mr-1 h-3 w-3 animate-spin" />
                    )}
                    {source.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Documents */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-accent" />
              Recent Documents
            </CardTitle>
            <CardDescription>Latest processed and generated documents</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentDocuments.map((doc, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded bg-muted flex items-center justify-center">
                      <FileText className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="text-sm font-medium truncate max-w-[200px]">
                        {doc.name}
                      </p>
                      <p className="text-xs text-muted-foreground">{doc.type}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">{doc.time}</span>
                    <Badge
                      variant="outline"
                      className={
                        doc.status === "generated"
                          ? "border-accent/50 text-accent"
                          : doc.status === "synced"
                            ? "border-success/50 text-success"
                            : "border-primary/50 text-primary"
                      }
                    >
                      {doc.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Sync Queue */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-warning" />
              Sync Queue
            </CardTitle>
            <CardDescription>Pending synchronization operations</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {syncQueue.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/30"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded bg-warning/10 flex items-center justify-center">
                      <RefreshCw className="h-4 w-4 text-warning" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">{item.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {item.source} → {item.destination}
                      </p>
                    </div>
                  </div>
                  <Badge variant="outline">{item.operation}</Badge>
                </div>
              ))}
              {syncQueue.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  <CheckCircle2 className="h-8 w-8 mx-auto mb-2 text-success" />
                  <p>All documents are synced</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Auto-Generation Templates */}
      <Card>
        <CardHeader>
          <CardTitle>Document Auto-Generation</CardTitle>
          <CardDescription>
            AI-powered document creation using Vertex AI Gemini
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-4">
            {[
              { name: "Contracts", count: 12, icon: FileText },
              { name: "SOPs", count: 8, icon: FileText },
              { name: "Proposals", count: 15, icon: FileText },
              { name: "Briefs", count: 6, icon: FileText },
            ].map((template) => (
              <div
                key={template.name}
                className="p-4 rounded-lg bg-muted/30 text-center cursor-pointer hover:bg-muted/50 transition-colors"
              >
                <template.icon className="h-8 w-8 mx-auto mb-2 text-primary" />
                <p className="font-medium">{template.name}</p>
                <p className="text-sm text-muted-foreground">
                  {template.count} generated
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
