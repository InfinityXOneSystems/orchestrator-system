import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Bell,
  Bot,
  Building,
  CheckCircle2,
  Globe,
  Key,
  Lock,
  Mail,
  Phone,
  Save,
  Settings as SettingsIcon,
  Shield,
  User,
  Users,
  Zap,
} from "lucide-react";

export default function AdminSettings() {
  const domains = [
    { domain: "infinityxonesystems.com", status: "active", ssl: true, primary: true },
    { domain: "infinityxoneintelligence.com", status: "active", ssl: true, primary: false },
    { domain: "infinityxai.com", status: "active", ssl: true, primary: false },
  ];

  const integrations = [
    { name: "Google Workspace", status: "connected", icon: Globe },
    { name: "Twilio Voice", status: "connected", icon: Phone },
    { name: "SendGrid Email", status: "connected", icon: Mail },
    { name: "Stripe Billing", status: "connected", icon: Building },
    { name: "GitHub Actions", status: "connected", icon: Zap },
  ];

  const controlModes = [
    {
      mode: "Full Auto",
      description: "AI handles all operations autonomously",
      recommended: true,
    },
    {
      mode: "Hybrid",
      description: "AI handles routine tasks, humans approve critical actions",
      recommended: false,
    },
    {
      mode: "Manual",
      description: "Human approval required for all AI actions",
      recommended: false,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
          <p className="text-muted-foreground">
            System configuration and multi-domain management
          </p>
        </div>
        <Button className="glow-blue">
          <Save className="mr-2 h-4 w-4" />
          Save Changes
        </Button>
      </div>

      <Tabs defaultValue="general" className="space-y-4">
        <TabsList className="flex-wrap">
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="domains">Domains</TabsTrigger>
          <TabsTrigger value="integrations">Integrations</TabsTrigger>
          <TabsTrigger value="ai">AI Control</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <SettingsIcon className="h-5 w-5 text-primary" />
                General Settings
              </CardTitle>
              <CardDescription>Basic system configuration</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>Organization Name</Label>
                  <Input defaultValue="Infinity X One Systems" />
                </div>
                <div className="space-y-2">
                  <Label>Primary Contact Email</Label>
                  <Input defaultValue="admin@infinityxonesystems.com" />
                </div>
                <div className="space-y-2">
                  <Label>Support Phone</Label>
                  <Input defaultValue="+1 (555) 123-4567" />
                </div>
                <div className="space-y-2">
                  <Label>Timezone</Label>
                  <Input defaultValue="America/New_York" />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="domains" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="h-5 w-5 text-primary" />
                Multi-Domain Architecture
              </CardTitle>
              <CardDescription>
                Shared SSO, DocSync core, billing, and consistent branding
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {domains.map((domain) => (
                  <div
                    key={domain.domain}
                    className="flex items-center justify-between p-4 rounded-lg bg-muted/30"
                  >
                    <div className="flex items-center gap-4">
                      <Globe className="h-5 w-5 text-primary" />
                      <div>
                        <p className="font-medium">{domain.domain}</p>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          {domain.ssl && (
                            <span className="flex items-center gap-1 text-success">
                              <Lock className="h-3 w-3" />
                              SSL
                            </span>
                          )}
                          {domain.primary && (
                            <Badge variant="outline" className="text-[10px]">
                              Primary
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                    <Badge
                      variant="outline"
                      className="border-success/50 text-success"
                    >
                      <CheckCircle2 className="mr-1 h-3 w-3" />
                      {domain.status}
                    </Badge>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="mt-4">
                <Globe className="mr-2 h-4 w-4" />
                Add Domain
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="integrations" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-accent" />
                Integrations
              </CardTitle>
              <CardDescription>Connected services and APIs</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {integrations.map((integration) => (
                  <div
                    key={integration.name}
                    className="flex items-center justify-between p-4 rounded-lg bg-muted/30"
                  >
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <integration.icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">{integration.name}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge
                        variant="outline"
                        className="border-success/50 text-success"
                      >
                        {integration.status}
                      </Badge>
                      <Button variant="ghost" size="sm">
                        Configure
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="ai" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bot className="h-5 w-5 text-primary" />
                AI Control Mode
              </CardTitle>
              <CardDescription>
                Configure human-optional escalation and automation levels
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {controlModes.map((control) => (
                  <div
                    key={control.mode}
                    className={`p-4 rounded-lg border-2 cursor-pointer transition-colors ${
                      control.recommended
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium flex items-center gap-2">
                          {control.mode}
                          {control.recommended && (
                            <Badge className="control-auto text-[10px]">
                              Recommended
                            </Badge>
                          )}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {control.description}
                        </p>
                      </div>
                      <Switch checked={control.recommended} />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Human Override Triggers</CardTitle>
              <CardDescription>
                Conditions that require human approval
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { name: "High-value transactions (>$10,000)", enabled: true },
                  { name: "Negative sentiment detected", enabled: true },
                  { name: "New client onboarding", enabled: false },
                  { name: "Contract modifications", enabled: true },
                  { name: "Refund requests", enabled: true },
                ].map((trigger) => (
                  <div
                    key={trigger.name}
                    className="flex items-center justify-between"
                  >
                    <span>{trigger.name}</span>
                    <Switch checked={trigger.enabled} />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                Security Settings
              </CardTitle>
              <CardDescription>
                Authentication and access control
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Two-Factor Authentication</p>
                    <p className="text-sm text-muted-foreground">
                      Require 2FA for all admin users
                    </p>
                  </div>
                  <Switch checked />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">SSO Enforcement</p>
                    <p className="text-sm text-muted-foreground">
                      Require SSO for all domains
                    </p>
                  </div>
                  <Switch checked />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">API Key Rotation</p>
                    <p className="text-sm text-muted-foreground">
                      Auto-rotate API keys every 90 days
                    </p>
                  </div>
                  <Switch checked />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5 text-primary" />
                Notification Preferences
              </CardTitle>
              <CardDescription>
                Configure alerts and notifications
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                {[
                  { name: "New lead notifications", email: true, push: true },
                  { name: "System alerts", email: true, push: true },
                  { name: "Daily summary", email: true, push: false },
                  { name: "Weekly reports", email: true, push: false },
                  { name: "AI escalations", email: true, push: true },
                ].map((notification) => (
                  <div
                    key={notification.name}
                    className="flex items-center justify-between"
                  >
                    <span>{notification.name}</span>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <Mail className="h-4 w-4 text-muted-foreground" />
                        <Switch checked={notification.email} />
                      </div>
                      <div className="flex items-center gap-2">
                        <Bell className="h-4 w-4 text-muted-foreground" />
                        <Switch checked={notification.push} />
                      </div>
                    </div>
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
