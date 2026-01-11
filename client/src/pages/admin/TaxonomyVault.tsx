import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import {
  Archive,
  Database,
  FileText,
  Folder,
  FolderTree,
  Hash,
  Plus,
  Search,
  Settings,
  Tag,
} from "lucide-react";

export default function TaxonomyVault() {
  const stats = {
    totalDocuments: 2574,
    categories: 24,
    tags: 156,
    schemas: 12,
  };

  const industryCatalogs = [
    { name: "Real Estate", documents: 456, schemas: 3, active: true },
    { name: "Financial Services", documents: 389, schemas: 4, active: true },
    { name: "Healthcare", documents: 234, schemas: 2, active: false },
    { name: "Technology", documents: 567, schemas: 3, active: true },
    { name: "Legal", documents: 312, schemas: 2, active: true },
    { name: "Marketing", documents: 445, schemas: 2, active: true },
  ];

  const recentDocuments = [
    {
      name: "Q4 Sales Proposal",
      category: "Sales",
      tags: ["proposal", "q4", "enterprise"],
      schema: "proposal_v2",
      status: "active",
    },
    {
      name: "Service Agreement Template",
      category: "Legal",
      tags: ["contract", "template", "service"],
      schema: "contract_v1",
      status: "active",
    },
    {
      name: "Onboarding SOP",
      category: "Operations",
      tags: ["sop", "onboarding", "process"],
      schema: "sop_v1",
      status: "active",
    },
    {
      name: "Market Analysis Report",
      category: "Research",
      tags: ["report", "analysis", "market"],
      schema: "report_v2",
      status: "archived",
    },
  ];

  const lifecyclePolicies = [
    { name: "Active Documents", retention: "Indefinite", count: 2145 },
    { name: "Archived", retention: "7 years", count: 356 },
    { name: "Pending Review", retention: "30 days", count: 45 },
    { name: "Expired", retention: "Delete after review", count: 28 },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Taxonomy & Vault</h1>
          <p className="text-muted-foreground">
            Industry catalogs, schemas, and document lifecycle management
          </p>
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search vault..." className="pl-9 w-64" />
          </div>
          <Button className="glow-blue">
            <Plus className="mr-2 h-4 w-4" />
            Add Schema
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="card-electric">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Documents
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.totalDocuments.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">In vault</p>
          </CardContent>
        </Card>
        <Card className="card-electric">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Categories
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">{stats.categories}</div>
            <p className="text-xs text-muted-foreground">Industry catalogs</p>
          </CardContent>
        </Card>
        <Card className="card-electric">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Tags
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-accent">{stats.tags}</div>
            <p className="text-xs text-muted-foreground">Canonical tags</p>
          </CardContent>
        </Card>
        <Card className="card-electric">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Schemas
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-success">{stats.schemas}</div>
            <p className="text-xs text-muted-foreground">Document schemas</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Industry Catalogs */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FolderTree className="h-5 w-5 text-primary" />
              Industry Catalogs
            </CardTitle>
            <CardDescription>Structured document categories by industry</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {industryCatalogs.map((catalog) => (
                <div
                  key={catalog.name}
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <Folder className="h-5 w-5 text-primary" />
                    <div>
                      <p className="font-medium">{catalog.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {catalog.documents} docs • {catalog.schemas} schemas
                      </p>
                    </div>
                  </div>
                  <Badge
                    variant="outline"
                    className={
                      catalog.active
                        ? "border-success/50 text-success"
                        : "border-muted"
                    }
                  >
                    {catalog.active ? "Active" : "Inactive"}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Documents */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-accent" />
              Recent Documents
            </CardTitle>
            <CardDescription>Latest documents with taxonomy metadata</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentDocuments.map((doc) => (
                <div
                  key={doc.name}
                  className="p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-medium">{doc.name}</p>
                    <Badge
                      variant="outline"
                      className={
                        doc.status === "active"
                          ? "border-success/50 text-success"
                          : "border-muted"
                      }
                    >
                      {doc.status}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Folder className="h-3 w-3" />
                    <span>{doc.category}</span>
                    <span>•</span>
                    <Hash className="h-3 w-3" />
                    <span>{doc.schema}</span>
                  </div>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {doc.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-[10px]">
                        <Tag className="h-2 w-2 mr-1" />
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Lifecycle Policies */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Archive className="h-5 w-5 text-primary" />
            Lifecycle Policies
          </CardTitle>
          <CardDescription>
            Document retention and archival rules (Firestore as canonical memory)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-4">
            {lifecyclePolicies.map((policy) => (
              <div
                key={policy.name}
                className="p-4 rounded-lg bg-muted/30 text-center"
              >
                <p className="font-medium mb-1">{policy.name}</p>
                <p className="text-2xl font-bold text-primary">{policy.count}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Retention: {policy.retention}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Canonical Memory */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Database className="h-5 w-5 text-accent" />
            Firestore Canonical Memory
          </CardTitle>
          <CardDescription>
            Single source of truth for all document metadata and relationships
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="p-4 rounded-lg bg-muted/30">
              <p className="text-sm text-muted-foreground mb-1">Collections</p>
              <p className="text-2xl font-bold">24</p>
            </div>
            <div className="p-4 rounded-lg bg-muted/30">
              <p className="text-sm text-muted-foreground mb-1">Documents</p>
              <p className="text-2xl font-bold">156,234</p>
            </div>
            <div className="p-4 rounded-lg bg-muted/30">
              <p className="text-sm text-muted-foreground mb-1">Storage</p>
              <p className="text-2xl font-bold">2.4 GB</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
