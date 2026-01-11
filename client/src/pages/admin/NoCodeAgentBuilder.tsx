import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Bot, Brain, Zap, Settings, Save, Play, Plus, Trash2,
  Sparkles, Target, Shield, Heart, MessageSquare, Code,
  Palette, Volume2, User, Eye
} from "lucide-react";
import { toast } from "sonner";

interface AgentConfig {
  name: string;
  role: string;
  industry: string;
  intelligenceType: string;
  skills: string[];
  autonomyLevel: "full_auto" | "hybrid" | "manual";
  emotionalIntelligence: {
    empathy: number;
    patience: number;
    warmth: number;
    assertiveness: number;
  };
  personality: {
    tone: string;
    style: string;
    proactivity: number;
  };
  integrations: string[];
  voiceEnabled: boolean;
  avatarEnabled: boolean;
}

const INDUSTRIES = [
  "Real Estate", "Finance", "Technology", "Marketing", "Sales",
  "HR", "Operations", "Executive", "Media", "Communications",
  "Healthcare", "Legal", "Education", "Manufacturing", "Retail"
];

const INTELLIGENCE_TYPES = [
  "Analytical", "Creative", "Strategic", "Operational", "Technical", "Interpersonal"
];

const SKILL_SUGGESTIONS = [
  "Data Analysis", "Report Generation", "Email Automation", "Calendar Management",
  "Document Processing", "Lead Qualification", "Customer Support", "Code Review",
  "Content Creation", "Social Media", "Financial Modeling", "Project Management",
  "Research", "Negotiation", "Presentation", "Translation"
];

const INTEGRATIONS = [
  "Gmail", "Google Drive", "Google Calendar", "Google Sheets", "Google Docs",
  "Slack", "Salesforce", "HubSpot", "Jira", "GitHub", "Stripe", "Twilio"
];

export default function NoCodeAgentBuilder() {
  const [config, setConfig] = useState<AgentConfig>({
    name: "",
    role: "",
    industry: "",
    intelligenceType: "",
    skills: [],
    autonomyLevel: "hybrid",
    emotionalIntelligence: {
      empathy: 70,
      patience: 80,
      warmth: 75,
      assertiveness: 60,
    },
    personality: {
      tone: "professional",
      style: "concise",
      proactivity: 70,
    },
    integrations: [],
    voiceEnabled: false,
    avatarEnabled: false,
  });

  const [newSkill, setNewSkill] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  const addSkill = (skill: string) => {
    if (skill && !config.skills.includes(skill)) {
      setConfig(prev => ({ ...prev, skills: [...prev.skills, skill] }));
      setNewSkill("");
    }
  };

  const removeSkill = (skill: string) => {
    setConfig(prev => ({ ...prev, skills: prev.skills.filter(s => s !== skill) }));
  };

  const toggleIntegration = (integration: string) => {
    setConfig(prev => ({
      ...prev,
      integrations: prev.integrations.includes(integration)
        ? prev.integrations.filter(i => i !== integration)
        : [...prev.integrations, integration]
    }));
  };

  const generateBlueprint = async () => {
    if (!config.name || !config.role) {
      toast.error("Please provide at least a name and role for your agent");
      return;
    }

    setIsGenerating(true);
    
    // Simulate blueprint generation
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    toast.success(`Agent "${config.name}" blueprint generated successfully!`);
    setIsGenerating(false);
  };

  const deployAgent = async () => {
    if (!config.name) {
      toast.error("Please configure your agent first");
      return;
    }

    toast.success(`Agent "${config.name}" deployed to the workforce!`);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">No-Code Agent Builder</h1>
          <p className="text-muted-foreground">Create custom AI agents without writing code</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={generateBlueprint} disabled={isGenerating}>
            {isGenerating ? (
              <><Sparkles className="w-4 h-4 mr-2 animate-spin" /> Generating...</>
            ) : (
              <><Code className="w-4 h-4 mr-2" /> Generate Blueprint</>
            )}
          </Button>
          <Button onClick={deployAgent}>
            <Play className="w-4 h-4 mr-2" /> Deploy Agent
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Configuration Panel */}
        <div className="lg:col-span-2 space-y-6">
          <Tabs defaultValue="identity" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="identity">Identity</TabsTrigger>
              <TabsTrigger value="personality">Personality</TabsTrigger>
              <TabsTrigger value="capabilities">Capabilities</TabsTrigger>
              <TabsTrigger value="integrations">Integrations</TabsTrigger>
            </TabsList>

            <TabsContent value="identity" className="space-y-4 mt-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="w-5 h-5" /> Agent Identity
                  </CardTitle>
                  <CardDescription>Define who your agent is</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Agent Name</Label>
                      <Input
                        placeholder="e.g., Atlas, Quantum, Echo"
                        value={config.name}
                        onChange={(e) => setConfig(prev => ({ ...prev, name: e.target.value }))}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Role / Title</Label>
                      <Input
                        placeholder="e.g., Real Estate Intelligence Specialist"
                        value={config.role}
                        onChange={(e) => setConfig(prev => ({ ...prev, role: e.target.value }))}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Industry</Label>
                      <Select
                        value={config.industry}
                        onValueChange={(value) => setConfig(prev => ({ ...prev, industry: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select industry" />
                        </SelectTrigger>
                        <SelectContent>
                          {INDUSTRIES.map((industry) => (
                            <SelectItem key={industry} value={industry.toLowerCase()}>
                              {industry}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Intelligence Type</Label>
                      <Select
                        value={config.intelligenceType}
                        onValueChange={(value) => setConfig(prev => ({ ...prev, intelligenceType: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent>
                          {INTELLIGENCE_TYPES.map((type) => (
                            <SelectItem key={type} value={type.toLowerCase()}>
                              {type}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Autonomy Level</Label>
                    <div className="flex gap-2">
                      {(["full_auto", "hybrid", "manual"] as const).map((level) => (
                        <Button
                          key={level}
                          variant={config.autonomyLevel === level ? "default" : "outline"}
                          onClick={() => setConfig(prev => ({ ...prev, autonomyLevel: level }))}
                          className="flex-1"
                        >
                          {level === "full_auto" ? "Full Auto" : level === "hybrid" ? "Hybrid" : "Manual"}
                        </Button>
                      ))}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {config.autonomyLevel === "full_auto" ? "Agent executes tasks without confirmation" :
                       config.autonomyLevel === "hybrid" ? "Agent asks for confirmation on major actions" :
                       "User controls all agent actions"}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="personality" className="space-y-4 mt-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Heart className="w-5 h-5" /> Emotional Intelligence
                  </CardTitle>
                  <CardDescription>Configure how your agent interacts emotionally</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {Object.entries(config.emotionalIntelligence).map(([key, value]) => (
                    <div key={key} className="space-y-2">
                      <div className="flex justify-between">
                        <Label className="capitalize">{key}</Label>
                        <span className="text-sm text-muted-foreground">{value}%</span>
                      </div>
                      <Slider
                        value={[value]}
                        onValueChange={([newValue]) => setConfig(prev => ({
                          ...prev,
                          emotionalIntelligence: { ...prev.emotionalIntelligence, [key]: newValue }
                        }))}
                        max={100}
                        step={5}
                      />
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageSquare className="w-5 h-5" /> Communication Style
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Tone</Label>
                      <Select
                        value={config.personality.tone}
                        onValueChange={(value) => setConfig(prev => ({
                          ...prev,
                          personality: { ...prev.personality, tone: value }
                        }))}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="professional">Professional</SelectItem>
                          <SelectItem value="friendly">Friendly</SelectItem>
                          <SelectItem value="casual">Casual</SelectItem>
                          <SelectItem value="formal">Formal</SelectItem>
                          <SelectItem value="enthusiastic">Enthusiastic</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Response Style</Label>
                      <Select
                        value={config.personality.style}
                        onValueChange={(value) => setConfig(prev => ({
                          ...prev,
                          personality: { ...prev.personality, style: value }
                        }))}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="concise">Concise</SelectItem>
                          <SelectItem value="detailed">Detailed</SelectItem>
                          <SelectItem value="conversational">Conversational</SelectItem>
                          <SelectItem value="technical">Technical</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <Label>Proactivity Level</Label>
                      <span className="text-sm text-muted-foreground">{config.personality.proactivity}%</span>
                    </div>
                    <Slider
                      value={[config.personality.proactivity]}
                      onValueChange={([value]) => setConfig(prev => ({
                        ...prev,
                        personality: { ...prev.personality, proactivity: value }
                      }))}
                      max={100}
                      step={5}
                    />
                    <p className="text-xs text-muted-foreground">
                      Higher values mean the agent will initiate conversations and suggest actions more often
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="capabilities" className="space-y-4 mt-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="w-5 h-5" /> Skills & Capabilities
                  </CardTitle>
                  <CardDescription>Define what your agent can do</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex gap-2">
                    <Input
                      placeholder="Add a skill..."
                      value={newSkill}
                      onChange={(e) => setNewSkill(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && addSkill(newSkill)}
                    />
                    <Button onClick={() => addSkill(newSkill)}>
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {config.skills.map((skill) => (
                      <Badge key={skill} variant="secondary" className="gap-1">
                        {skill}
                        <button onClick={() => removeSkill(skill)} className="ml-1 hover:text-destructive">
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </Badge>
                    ))}
                  </div>

                  <div className="border-t pt-4">
                    <Label className="text-sm text-muted-foreground mb-2 block">Suggested Skills</Label>
                    <div className="flex flex-wrap gap-2">
                      {SKILL_SUGGESTIONS.filter(s => !config.skills.includes(s)).slice(0, 8).map((skill) => (
                        <Badge
                          key={skill}
                          variant="outline"
                          className="cursor-pointer hover:bg-primary hover:text-primary-foreground"
                          onClick={() => addSkill(skill)}
                        >
                          <Plus className="w-3 h-3 mr-1" /> {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Volume2 className="w-5 h-5" /> Voice & Avatar
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>AI Voice</Label>
                      <p className="text-sm text-muted-foreground">Enable voice responses</p>
                    </div>
                    <Switch
                      checked={config.voiceEnabled}
                      onCheckedChange={(checked) => setConfig(prev => ({ ...prev, voiceEnabled: checked }))}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>HeyGen Avatar</Label>
                      <p className="text-sm text-muted-foreground">Enable AI avatar visualization</p>
                    </div>
                    <Switch
                      checked={config.avatarEnabled}
                      onCheckedChange={(checked) => setConfig(prev => ({ ...prev, avatarEnabled: checked }))}
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="integrations" className="space-y-4 mt-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Settings className="w-5 h-5" /> Integrations
                  </CardTitle>
                  <CardDescription>Connect your agent to external services</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-3">
                    {INTEGRATIONS.map((integration) => (
                      <Button
                        key={integration}
                        variant={config.integrations.includes(integration) ? "default" : "outline"}
                        onClick={() => toggleIntegration(integration)}
                        className="justify-start"
                      >
                        {integration}
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Preview Panel */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Eye className="w-5 h-5" /> Agent Preview
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center space-y-4">
                <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                  <Bot className="w-12 h-12 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">{config.name || "Agent Name"}</h3>
                  <p className="text-muted-foreground">{config.role || "Agent Role"}</p>
                </div>
                <div className="flex flex-wrap justify-center gap-1">
                  {config.industry && <Badge>{config.industry}</Badge>}
                  {config.intelligenceType && <Badge variant="outline">{config.intelligenceType}</Badge>}
                </div>
                <div className="text-left space-y-2 pt-4 border-t">
                  <p className="text-sm"><strong>Autonomy:</strong> {config.autonomyLevel.replace("_", " ")}</p>
                  <p className="text-sm"><strong>Skills:</strong> {config.skills.length} configured</p>
                  <p className="text-sm"><strong>Integrations:</strong> {config.integrations.length} connected</p>
                  <p className="text-sm"><strong>Voice:</strong> {config.voiceEnabled ? "Enabled" : "Disabled"}</p>
                  <p className="text-sm"><strong>Avatar:</strong> {config.avatarEnabled ? "Enabled" : "Disabled"}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full justify-start">
                <Save className="w-4 h-4 mr-2" /> Save as Template
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Code className="w-4 h-4 mr-2" /> Export Blueprint
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Shield className="w-4 h-4 mr-2" /> Test Agent
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
