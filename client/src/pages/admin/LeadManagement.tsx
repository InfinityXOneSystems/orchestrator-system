import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Bot,
  Filter,
  Mail,
  MoreHorizontal,
  Phone,
  Plus,
  Search,
  TrendingUp,
  Users,
} from "lucide-react";

export default function LeadManagement() {
  const leads = [
    {
      id: 1,
      name: "John Smith",
      email: "john.smith@example.com",
      phone: "+1 (555) 123-4567",
      company: "Tech Solutions Inc",
      status: "qualified",
      score: 85,
      source: "Website",
      lastContact: "2 hours ago",
      nextFollowUp: "Tomorrow",
    },
    {
      id: 2,
      name: "Sarah Johnson",
      email: "sarah.j@company.com",
      phone: "+1 (555) 234-5678",
      company: "Digital Marketing Pro",
      status: "contacted",
      score: 72,
      source: "LinkedIn",
      lastContact: "1 day ago",
      nextFollowUp: "In 2 days",
    },
    {
      id: 3,
      name: "Michael Brown",
      email: "m.brown@enterprise.co",
      phone: "+1 (555) 345-6789",
      company: "Enterprise Corp",
      status: "proposal",
      score: 92,
      source: "Referral",
      lastContact: "4 hours ago",
      nextFollowUp: "Today",
    },
    {
      id: 4,
      name: "Emily Davis",
      email: "emily.d@startup.io",
      phone: "+1 (555) 456-7890",
      company: "Startup.io",
      status: "new",
      score: 45,
      source: "Cold Call",
      lastContact: "Just now",
      nextFollowUp: "In 3 days",
    },
    {
      id: 5,
      name: "Robert Wilson",
      email: "r.wilson@bigco.com",
      phone: "+1 (555) 567-8901",
      company: "BigCo Industries",
      status: "negotiation",
      score: 88,
      source: "Trade Show",
      lastContact: "Yesterday",
      nextFollowUp: "Today",
    },
  ];

  const getStatusBadge = (status: string) => {
    const styles: Record<string, string> = {
      new: "bg-primary/20 text-primary",
      contacted: "bg-blue-500/20 text-blue-400",
      qualified: "bg-success/20 text-success",
      proposal: "bg-purple-500/20 text-purple-400",
      negotiation: "bg-warning/20 text-warning",
      won: "bg-success/20 text-success",
      lost: "bg-destructive/20 text-destructive",
    };
    return styles[status] || "bg-muted text-muted-foreground";
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-success";
    if (score >= 60) return "text-warning";
    return "text-muted-foreground";
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Lead Management</h1>
          <p className="text-muted-foreground">
            AI-powered lead capture, qualification, and nurturing
          </p>
        </div>
        <Button className="glow-blue">
          <Plus className="mr-2 h-4 w-4" />
          Add Lead
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="card-electric">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Leads
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">247</div>
            <p className="text-xs text-success flex items-center gap-1">
              <TrendingUp className="h-3 w-3" />
              +12% this month
            </p>
          </CardContent>
        </Card>
        <Card className="card-electric">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Qualified
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-success">89</div>
            <p className="text-xs text-muted-foreground">36% conversion</p>
          </CardContent>
        </Card>
        <Card className="card-electric">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              In Pipeline
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">156</div>
            <p className="text-xs text-muted-foreground">Active opportunities</p>
          </CardContent>
        </Card>
        <Card className="card-electric">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              AI Score Avg
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-accent">74</div>
            <p className="text-xs text-muted-foreground">Lead quality score</p>
          </CardContent>
        </Card>
      </div>

      {/* Leads Table */}
      <Card>
        <CardHeader>
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-primary" />
                All Leads
              </CardTitle>
              <CardDescription>
                Manage and track your sales pipeline
              </CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search leads..." className="pl-9 w-64" />
              </div>
              <Select defaultValue="all">
                <SelectTrigger className="w-32">
                  <Filter className="mr-2 h-4 w-4" />
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="new">New</SelectItem>
                  <SelectItem value="contacted">Contacted</SelectItem>
                  <SelectItem value="qualified">Qualified</SelectItem>
                  <SelectItem value="proposal">Proposal</SelectItem>
                  <SelectItem value="negotiation">Negotiation</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Lead</TableHead>
                <TableHead>Company</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Score</TableHead>
                <TableHead>Source</TableHead>
                <TableHead>Last Contact</TableHead>
                <TableHead>Next Follow-up</TableHead>
                <TableHead className="w-12"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {leads.map((lead) => (
                <TableRow key={lead.id} className="hover:bg-muted/30">
                  <TableCell>
                    <div>
                      <p className="font-medium">{lead.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {lead.email}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell>{lead.company}</TableCell>
                  <TableCell>
                    <Badge className={getStatusBadge(lead.status)}>
                      {lead.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <span className={`font-bold ${getScoreColor(lead.score)}`}>
                      {lead.score}
                    </span>
                  </TableCell>
                  <TableCell>{lead.source}</TableCell>
                  <TableCell className="text-muted-foreground">
                    {lead.lastContact}
                  </TableCell>
                  <TableCell>{lead.nextFollowUp}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <Phone className="mr-2 h-4 w-4" />
                          AI Call
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Mail className="mr-2 h-4 w-4" />
                          AI Email
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Bot className="mr-2 h-4 w-4" />
                          Start Sequence
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
