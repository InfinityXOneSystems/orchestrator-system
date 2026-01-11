import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { 
  Globe, Search, Database, Play, Pause, Settings, Download,
  RefreshCw, Filter, Zap, Shield, Clock, Target, Layers
} from "lucide-react";
import { toast } from "sonner";

// Top 20 Trending & Financially Prosperous Industries
const INDUSTRIES = [
  { id: "real_estate", name: "Real Estate", trending: true, growth: "+15%" },
  { id: "fintech", name: "Financial Technology", trending: true, growth: "+22%" },
  { id: "healthcare", name: "Healthcare & Biotech", trending: true, growth: "+18%" },
  { id: "ai_ml", name: "AI & Machine Learning", trending: true, growth: "+35%" },
  { id: "ecommerce", name: "E-Commerce", trending: true, growth: "+12%" },
  { id: "cybersecurity", name: "Cybersecurity", trending: true, growth: "+20%" },
  { id: "renewable_energy", name: "Renewable Energy", trending: true, growth: "+25%" },
  { id: "saas", name: "SaaS & Cloud", trending: true, growth: "+19%" },
  { id: "logistics", name: "Logistics & Supply Chain", trending: true, growth: "+14%" },
  { id: "edtech", name: "Education Technology", trending: true, growth: "+16%" },
  { id: "insurance", name: "InsurTech", trending: false, growth: "+11%" },
  { id: "construction", name: "Construction Tech", trending: false, growth: "+13%" },
  { id: "automotive", name: "Automotive & EV", trending: true, growth: "+21%" },
  { id: "gaming", name: "Gaming & Esports", trending: true, growth: "+17%" },
  { id: "food_delivery", name: "Food & Delivery", trending: false, growth: "+10%" },
  { id: "travel", name: "Travel & Hospitality", trending: false, growth: "+8%" },
  { id: "legal_tech", name: "Legal Technology", trending: false, growth: "+12%" },
  { id: "hr_tech", name: "HR Technology", trending: false, growth: "+14%" },
  { id: "marketing_tech", name: "Marketing Technology", trending: true, growth: "+16%" },
  { id: "proptech", name: "Property Technology", trending: true, growth: "+18%" },
];

// Playwright Headless Scraper Agents
const SCRAPER_AGENTS = [
  { id: "scout", name: "Scout", status: "active", specialty: "Lead Discovery", speed: "fast" },
  { id: "harvester", name: "Harvester", status: "active", specialty: "Data Extraction", speed: "medium" },
  { id: "sentinel", name: "Sentinel", status: "active", specialty: "Monitoring", speed: "continuous" },
  { id: "phantom", name: "Phantom", status: "idle", specialty: "Stealth Scraping", speed: "slow" },
  { id: "nexus", name: "Nexus", status: "active", specialty: "Multi-Site Aggregation", speed: "fast" },
];

interface ScraperConfig {
  name: string;
  targetUrl: string;
  industry: string;
  selectors: {
    title: string;
    description: string;
    price: string;
    contact: string;
    custom: string[];
  };
  schedule: "once" | "hourly" | "daily" | "weekly";
  agent: string;
  antiDetection: boolean;
  proxyEnabled: boolean;
  maxPages: number;
  exportFormat: "json" | "csv" | "database";
}

export default function NoCodeScraper() {
  const [config, setConfig] = useState<ScraperConfig>({
    name: "",
    targetUrl: "",
    industry: "",
    selectors: {
      title: "",
      description: "",
      price: "",
      contact: "",
      custom: [],
    },
    schedule: "once",
    agent: "scout",
    antiDetection: true,
    proxyEnabled: true,
    maxPages: 100,
    exportFormat: "json",
  });

  const [isRunning, setIsRunning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [results, setResults] = useState<number>(0);

  const startScraper = async () => {
    if (!config.targetUrl) {
      toast.error("Please enter a target URL");
      return;
    }

    setIsRunning(true);
    setProgress(0);
    setResults(0);

    // Simulate scraping progress
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsRunning(false);
          toast.success(`Scraping complete! ${results} records extracted.`);
          return 100;
        }
        setResults(Math.floor((prev / 100) * 247));
        return prev + 5;
      });
    }, 500);
  };

  const stopScraper = () => {
    setIsRunning(false);
    toast.info("Scraper stopped");
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">No-Code Scraper System</h1>
          <p className="text-muted-foreground">Advanced web scraping with Playwright headless agents</p>
        </div>
        <div className="flex gap-2">
          {isRunning ? (
            <Button variant="destructive" onClick={stopScraper}>
              <Pause className="w-4 h-4 mr-2" /> Stop Scraper
            </Button>
          ) : (
            <Button onClick={startScraper}>
              <Play className="w-4 h-4 mr-2" /> Start Scraper
            </Button>
          )}
        </div>
      </div>

      {/* Progress Bar */}
      {isRunning && (
        <Card>
          <CardContent className="pt-6">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Scraping in progress...</span>
                <span>{progress}% - {results} records</span>
              </div>
              <Progress value={progress} />
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Configuration Panel */}
        <div className="lg:col-span-2 space-y-6">
          <Tabs defaultValue="basic" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="basic">Basic</TabsTrigger>
              <TabsTrigger value="selectors">Selectors</TabsTrigger>
              <TabsTrigger value="advanced">Advanced</TabsTrigger>
              <TabsTrigger value="industry">Industry Search</TabsTrigger>
            </TabsList>

            <TabsContent value="basic" className="space-y-4 mt-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Globe className="w-5 h-5" /> Target Configuration
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>Scraper Name</Label>
                    <Input
                      placeholder="e.g., Real Estate Lead Scraper"
                      value={config.name}
                      onChange={(e) => setConfig(prev => ({ ...prev, name: e.target.value }))}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Target URL</Label>
                    <Input
                      placeholder="https://example.com/listings"
                      value={config.targetUrl}
                      onChange={(e) => setConfig(prev => ({ ...prev, targetUrl: e.target.value }))}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Schedule</Label>
                      <Select
                        value={config.schedule}
                        onValueChange={(value: ScraperConfig["schedule"]) => 
                          setConfig(prev => ({ ...prev, schedule: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="once">Run Once</SelectItem>
                          <SelectItem value="hourly">Hourly</SelectItem>
                          <SelectItem value="daily">Daily</SelectItem>
                          <SelectItem value="weekly">Weekly</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Export Format</Label>
                      <Select
                        value={config.exportFormat}
                        onValueChange={(value: ScraperConfig["exportFormat"]) => 
                          setConfig(prev => ({ ...prev, exportFormat: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="json">JSON</SelectItem>
                          <SelectItem value="csv">CSV</SelectItem>
                          <SelectItem value="database">Direct to Database</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Max Pages to Scrape</Label>
                    <Input
                      type="number"
                      value={config.maxPages}
                      onChange={(e) => setConfig(prev => ({ ...prev, maxPages: parseInt(e.target.value) || 100 }))}
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="selectors" className="space-y-4 mt-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="w-5 h-5" /> CSS Selectors
                  </CardTitle>
                  <CardDescription>Define what data to extract from each page</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>Title Selector</Label>
                    <Input
                      placeholder=".listing-title, h1.title"
                      value={config.selectors.title}
                      onChange={(e) => setConfig(prev => ({ 
                        ...prev, 
                        selectors: { ...prev.selectors, title: e.target.value }
                      }))}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Description Selector</Label>
                    <Input
                      placeholder=".description, p.details"
                      value={config.selectors.description}
                      onChange={(e) => setConfig(prev => ({ 
                        ...prev, 
                        selectors: { ...prev.selectors, description: e.target.value }
                      }))}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Price Selector</Label>
                    <Input
                      placeholder=".price, span.amount"
                      value={config.selectors.price}
                      onChange={(e) => setConfig(prev => ({ 
                        ...prev, 
                        selectors: { ...prev.selectors, price: e.target.value }
                      }))}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Contact Selector</Label>
                    <Input
                      placeholder=".contact-info, a[href^='mailto:']"
                      value={config.selectors.contact}
                      onChange={(e) => setConfig(prev => ({ 
                        ...prev, 
                        selectors: { ...prev.selectors, contact: e.target.value }
                      }))}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Custom Selectors (one per line)</Label>
                    <Textarea
                      placeholder=".custom-field-1&#10;.custom-field-2"
                      rows={4}
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="advanced" className="space-y-4 mt-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="w-5 h-5" /> Advanced Options
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Anti-Detection Mode</Label>
                      <p className="text-sm text-muted-foreground">Randomize fingerprints and behavior</p>
                    </div>
                    <Switch
                      checked={config.antiDetection}
                      onCheckedChange={(checked) => setConfig(prev => ({ ...prev, antiDetection: checked }))}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Proxy Rotation</Label>
                      <p className="text-sm text-muted-foreground">Use rotating proxies for anonymity</p>
                    </div>
                    <Switch
                      checked={config.proxyEnabled}
                      onCheckedChange={(checked) => setConfig(prev => ({ ...prev, proxyEnabled: checked }))}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Scraper Agent</Label>
                    <Select
                      value={config.agent}
                      onValueChange={(value) => setConfig(prev => ({ ...prev, agent: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {SCRAPER_AGENTS.map((agent) => (
                          <SelectItem key={agent.id} value={agent.id}>
                            <div className="flex items-center gap-2">
                              <span>{agent.name}</span>
                              <Badge variant="outline" className="text-xs">{agent.specialty}</Badge>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="industry" className="space-y-4 mt-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Layers className="w-5 h-5" /> Industry Search
                  </CardTitle>
                  <CardDescription>Top 20 trending and financially prosperous industries</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <Label>Select Industry</Label>
                    <Select
                      value={config.industry}
                      onValueChange={(value) => setConfig(prev => ({ ...prev, industry: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select an industry" />
                      </SelectTrigger>
                      <SelectContent>
                        {INDUSTRIES.map((industry) => (
                          <SelectItem key={industry.id} value={industry.id}>
                            <div className="flex items-center justify-between w-full gap-4">
                              <span>{industry.name}</span>
                              <div className="flex items-center gap-2">
                                {industry.trending && (
                                  <Badge variant="default" className="text-xs">Trending</Badge>
                                )}
                                <Badge variant="outline" className="text-xs text-green-500">{industry.growth}</Badge>
                              </div>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-2">
                    {INDUSTRIES.filter(i => i.trending).slice(0, 6).map((industry) => (
                      <Button
                        key={industry.id}
                        variant={config.industry === industry.id ? "default" : "outline"}
                        className="justify-start text-sm"
                        onClick={() => setConfig(prev => ({ ...prev, industry: industry.id }))}
                      >
                        <Zap className="w-3 h-3 mr-2" />
                        {industry.name}
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Sidebar - Agents & Status */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Playwright Agents</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {SCRAPER_AGENTS.map((agent) => (
                <div key={agent.id} className="flex items-center justify-between p-2 rounded border">
                  <div>
                    <p className="font-medium text-sm">{agent.name}</p>
                    <p className="text-xs text-muted-foreground">{agent.specialty}</p>
                  </div>
                  <Badge variant={agent.status === "active" ? "default" : "secondary"}>
                    {agent.status}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full justify-start">
                <Download className="w-4 h-4 mr-2" /> Export Results
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <RefreshCw className="w-4 h-4 mr-2" /> Clear Cache
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Clock className="w-4 h-4 mr-2" /> View History
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Database className="w-4 h-4 mr-2" /> View Database
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
