import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { 
  Send, Bot, User, Zap, Brain, Settings, Users, 
  MessageSquare, Sparkles, Target, TrendingUp, 
  Building2, DollarSign, Calendar, Code, UserCircle,
  Palette, ShoppingCart, Megaphone, FileText, Video,
  CreditCard, Briefcase, Cog, MessageCircle, Wrench,
  Cpu, Share2, Globe, Mail, HardDrive, FileSpreadsheet
} from "lucide-react";

// Specialist Agent Definitions
const SPECIALIST_AGENTS = [
  // Core Business Agents
  { id: "echo", name: "Echo", role: "Executive AI Orchestrator", icon: Brain, color: "from-purple-500 to-indigo-600", industry: "Executive", skills: ["orchestration", "delegation", "strategy", "oversight"] },
  { id: "vision", name: "Vision Cortex", role: "Strategic Intelligence", icon: Target, color: "from-cyan-500 to-blue-600", industry: "Intelligence", skills: ["analysis", "prediction", "pattern-recognition", "foresight"] },
  
  // Industry Specialists
  { id: "real_estate", name: "Atlas", role: "Real Estate Intelligence", icon: Building2, color: "from-emerald-500 to-teal-600", industry: "Real Estate", skills: ["property-analysis", "market-trends", "investment-scoring", "ROI-calculation"] },
  { id: "financial", name: "Quantum", role: "Financial Predictions", icon: TrendingUp, color: "from-green-500 to-emerald-600", industry: "Finance", skills: ["forecasting", "risk-assessment", "portfolio-optimization", "modeling"] },
  { id: "scheduler", name: "Chronos", role: "Scheduling Coordinator", icon: Calendar, color: "from-orange-500 to-amber-600", industry: "Operations", skills: ["calendar-management", "booking", "time-optimization", "coordination"] },
  { id: "code_ops", name: "Forge", role: "Code Operations Engineer", icon: Code, color: "from-slate-500 to-zinc-600", industry: "Technology", skills: ["CI/CD", "deployment", "infrastructure", "DevOps"] },
  { id: "hr", name: "Harmony", role: "Human Resources Manager", icon: UserCircle, color: "from-pink-500 to-rose-600", industry: "HR", skills: ["recruitment", "onboarding", "performance", "compliance"] },
  { id: "frontend", name: "Pixel", role: "Frontend Developer", icon: Palette, color: "from-violet-500 to-purple-600", industry: "Technology", skills: ["React", "UI/UX", "responsive-design", "accessibility"] },
  { id: "brand", name: "Aura", role: "Brand Strategist", icon: Sparkles, color: "from-fuchsia-500 to-pink-600", industry: "Marketing", skills: ["brand-identity", "visual-design", "messaging", "positioning"] },
  { id: "sales", name: "Hunter", role: "Sales Executive", icon: ShoppingCart, color: "from-red-500 to-orange-600", industry: "Sales", skills: ["lead-qualification", "pipeline", "deal-closing", "forecasting"] },
  { id: "marketing", name: "Amplify", role: "Marketing Director", icon: Megaphone, color: "from-yellow-500 to-orange-600", industry: "Marketing", skills: ["campaigns", "content-strategy", "SEO/SEM", "analytics"] },
  { id: "proposals", name: "Architect", role: "Proposals & Bidding", icon: FileText, color: "from-blue-500 to-indigo-600", industry: "Business Development", skills: ["RFP-response", "cost-estimation", "negotiation", "bid-management"] },
  { id: "video", name: "Director", role: "Videography Producer", icon: Video, color: "from-red-600 to-pink-600", industry: "Media", skills: ["video-production", "editing", "motion-graphics", "storytelling"] },
  { id: "billing", name: "Ledger", role: "Automated Billing", icon: CreditCard, color: "from-green-600 to-teal-600", industry: "Finance", skills: ["invoicing", "payment-processing", "subscriptions", "collections"] },
  { id: "executive", name: "Sentinel", role: "Executive Assistant", icon: Briefcase, color: "from-gray-500 to-slate-600", industry: "Executive", skills: ["executive-support", "correspondence", "travel", "stakeholder-mgmt"] },
  { id: "operations", name: "Nexus", role: "Operations Director", icon: Cog, color: "from-amber-500 to-yellow-600", industry: "Operations", skills: ["process-optimization", "resource-mgmt", "KPIs", "workflow-design"] },
  { id: "management", name: "Strategist", role: "Management Consultant", icon: Users, color: "from-indigo-500 to-blue-600", industry: "Consulting", skills: ["strategic-planning", "org-design", "change-mgmt", "leadership"] },
  { id: "comms", name: "Herald", role: "Communications Director", icon: MessageCircle, color: "from-sky-500 to-cyan-600", industry: "Communications", skills: ["internal-comms", "PR", "crisis-mgmt", "media-relations"] },
  { id: "maintenance", name: "Guardian", role: "Maintenance Coordinator", icon: Wrench, color: "from-stone-500 to-gray-600", industry: "Operations", skills: ["system-maintenance", "preventive-care", "vendor-mgmt", "asset-lifecycle"] },
  { id: "tech", name: "Architect", role: "Technology Architect", icon: Cpu, color: "from-cyan-600 to-blue-700", industry: "Technology", skills: ["system-design", "tech-selection", "integration", "security"] },
  { id: "social", name: "Viral", role: "Social Media Manager", icon: Share2, color: "from-pink-500 to-purple-600", industry: "Marketing", skills: ["content-creation", "community-mgmt", "influencer-relations", "analytics"] },
  { id: "scraper", name: "Spider", role: "Web Scraper Specialist", icon: Globe, color: "from-gray-600 to-zinc-700", industry: "Data", skills: ["data-extraction", "Playwright", "anti-detection", "crawl-optimization"] },
  
  // Google Workspace Specialists
  { id: "gmail", name: "Postmaster", role: "Gmail Specialist", icon: Mail, color: "from-red-500 to-red-600", industry: "Google Workspace", skills: ["email-automation", "inbox-mgmt", "filtering", "priority-routing"] },
  { id: "drive", name: "Vault", role: "Google Drive Specialist", icon: HardDrive, color: "from-yellow-500 to-amber-600", industry: "Google Workspace", skills: ["document-mgmt", "file-organization", "permissions", "collaboration"] },
  { id: "calendar", name: "Tempo", role: "Google Calendar Specialist", icon: Calendar, color: "from-blue-500 to-blue-600", industry: "Google Workspace", skills: ["scheduling-automation", "availability", "timezone-handling", "reminders"] },
  { id: "sheets", name: "Matrix", role: "Google Sheets Specialist", icon: FileSpreadsheet, color: "from-green-500 to-green-600", industry: "Google Workspace", skills: ["spreadsheet-automation", "data-analysis", "formulas", "dashboards"] },
];

// Industry Categories for Smart Router
const INDUSTRIES = [
  "Real Estate", "Finance", "Technology", "Marketing", "Sales",
  "HR", "Operations", "Executive", "Media", "Communications",
  "Business Development", "Consulting", "Data", "Google Workspace"
];

// Top 20 Trending Industries for Scraper
const TRENDING_INDUSTRIES = [
  "Artificial Intelligence", "Renewable Energy", "Healthcare Tech", "E-commerce",
  "Fintech", "Cybersecurity", "EdTech", "PropTech", "InsurTech", "LegalTech",
  "AgriTech", "BioTech", "CleanTech", "SpaceTech", "Quantum Computing",
  "Blockchain", "Metaverse", "Autonomous Vehicles", "Robotics", "3D Printing"
];

interface Message {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  agentId?: string;
  agentName?: string;
  timestamp: Date;
  isProactive?: boolean;
}

export default function MultiAgentChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "system",
      content: "Welcome to the Infinity X AI Multi-Agent Command Center. I am Echo, your Executive AI Orchestrator. How may I assist you today? You can speak naturally and I'll route your request to the most qualified specialist, or select a specific agent from the panel.",
      agentId: "echo",
      agentName: "Echo",
      timestamp: new Date(),
    }
  ]);
  const [input, setInput] = useState("");
  const [selectedAgent, setSelectedAgent] = useState<string>("auto");
  const [autonomyMode, setAutonomyMode] = useState<"full_auto" | "hybrid" | "manual">("full_auto");
  const [proactiveEnabled, setProactiveEnabled] = useState(true);
  const [isTyping, setIsTyping] = useState(false);
  const [activeAgents, setActiveAgents] = useState<string[]>(["echo", "vision"]);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Smart Agent Router - analyzes message and routes to best agent
  const routeToAgent = (message: string): typeof SPECIALIST_AGENTS[0] => {
    const lowerMessage = message.toLowerCase();
    
    // Keyword-based routing
    const routingRules: { keywords: string[]; agentId: string }[] = [
      { keywords: ["property", "real estate", "house", "investment", "roi", "market trend"], agentId: "real_estate" },
      { keywords: ["finance", "stock", "portfolio", "forecast", "risk", "trading"], agentId: "financial" },
      { keywords: ["schedule", "meeting", "calendar", "appointment", "book"], agentId: "scheduler" },
      { keywords: ["code", "deploy", "ci/cd", "pipeline", "devops", "infrastructure"], agentId: "code_ops" },
      { keywords: ["hire", "recruit", "employee", "onboard", "hr", "performance"], agentId: "hr" },
      { keywords: ["frontend", "ui", "ux", "react", "design", "component"], agentId: "frontend" },
      { keywords: ["brand", "logo", "identity", "visual", "messaging"], agentId: "brand" },
      { keywords: ["sales", "lead", "deal", "close", "pipeline", "prospect"], agentId: "sales" },
      { keywords: ["marketing", "campaign", "seo", "content", "social"], agentId: "marketing" },
      { keywords: ["proposal", "bid", "rfp", "estimate", "contract"], agentId: "proposals" },
      { keywords: ["video", "edit", "motion", "footage", "production"], agentId: "video" },
      { keywords: ["invoice", "billing", "payment", "subscription", "charge"], agentId: "billing" },
      { keywords: ["email", "gmail", "inbox", "message", "send"], agentId: "gmail" },
      { keywords: ["drive", "file", "document", "folder", "share"], agentId: "drive" },
      { keywords: ["scrape", "crawl", "extract", "data", "playwright"], agentId: "scraper" },
    ];

    for (const rule of routingRules) {
      if (rule.keywords.some(keyword => lowerMessage.includes(keyword))) {
        return SPECIALIST_AGENTS.find(a => a.id === rule.agentId) || SPECIALIST_AGENTS[0];
      }
    }

    // Default to Echo for general queries
    return SPECIALIST_AGENTS[0];
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    // Determine which agent should respond
    let respondingAgent: typeof SPECIALIST_AGENTS[0];
    
    if (selectedAgent === "auto" || autonomyMode === "full_auto") {
      respondingAgent = routeToAgent(input);
    } else {
      respondingAgent = SPECIALIST_AGENTS.find(a => a.id === selectedAgent) || SPECIALIST_AGENTS[0];
    }

    // Simulate agent response
    setTimeout(() => {
      const agentResponse: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: generateAgentResponse(respondingAgent, input),
        agentId: respondingAgent.id,
        agentName: respondingAgent.name,
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, agentResponse]);
      setIsTyping(false);

      // Add to active agents if not already
      if (!activeAgents.includes(respondingAgent.id)) {
        setActiveAgents(prev => [...prev, respondingAgent.id]);
      }
    }, 1500);
  };

  const generateAgentResponse = (agent: typeof SPECIALIST_AGENTS[0], userInput: string): string => {
    const responses: Record<string, string> = {
      echo: `As your Executive AI Orchestrator, I've analyzed your request. ${userInput.length > 50 ? "This is a complex task that may require coordination across multiple specialists." : "I can handle this directly or delegate to a specialist."} Would you like me to proceed autonomously or would you prefer to review the action plan first?`,
      vision: `My strategic analysis indicates several key insights regarding "${userInput.substring(0, 30)}...". I've identified 3 potential pathways and am running predictive models to determine optimal outcomes. Confidence level: 94.7%.`,
      real_estate: `I've scanned the latest market data for your query. Based on current trends, property values in the target area show a 12.3% YoY increase. I can generate a detailed investment analysis with ROI projections if you'd like.`,
      financial: `Running financial models on your request. My analysis shows a risk-adjusted return potential of 18.4% based on current market conditions. I recommend a diversified approach with 60% growth, 30% value, and 10% hedge positions.`,
      scheduler: `I've checked all calendars and found 5 optimal time slots for your request. The best option appears to be tomorrow at 2:00 PM EST, which aligns with all participants' availability and avoids scheduling conflicts.`,
      code_ops: `Pipeline analysis complete. I've identified the optimal deployment strategy: Blue-green deployment with automated rollback. CI/CD pipeline is ready. Shall I proceed with the deployment or would you like to review the configuration first?`,
      hr: `I've reviewed the requirements and have 12 qualified candidates in our talent pool. I can initiate the recruitment workflow, schedule interviews, and prepare onboarding materials. What's your preferred timeline?`,
      frontend: `I've analyzed the UI requirements. I recommend a component-based architecture using React with Tailwind CSS for styling. I can generate the initial component structure and ensure WCAG 2.1 AA compliance. Ready to begin development?`,
      sales: `I've qualified this lead and scored them at 87/100 based on our ICP criteria. They're showing strong buying signals. I recommend immediate outreach with our enterprise package. Shall I draft the initial contact sequence?`,
      marketing: `Campaign analysis complete. Based on your target audience, I recommend a multi-channel approach: 40% paid social, 30% content marketing, 20% email, 10% influencer partnerships. Expected ROI: 340%.`,
      scraper: `Playwright crawler initialized. I can extract data from the requested sources using headless browser automation with anti-detection measures. Target sites identified: 20. Estimated completion: 15 minutes.`,
    };

    return responses[agent.id] || `I'm ${agent.name}, your ${agent.role}. I've received your request and am processing it now. My specialized skills in ${agent.skills.join(", ")} will help deliver optimal results.`;
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  // Proactive message simulation
  useEffect(() => {
    if (!proactiveEnabled) return;

    const proactiveInterval = setInterval(() => {
      const proactiveMessages = [
        { agentId: "vision", content: "I've detected a market opportunity in the PropTech sector. Would you like me to analyze it?" },
        { agentId: "scheduler", content: "Reminder: You have 3 meetings scheduled for tomorrow. Shall I prepare briefing materials?" },
        { agentId: "financial", content: "Market alert: Your watched stocks have moved 5%+. Review recommended." },
      ];

      const randomMessage = proactiveMessages[Math.floor(Math.random() * proactiveMessages.length)];
      const agent = SPECIALIST_AGENTS.find(a => a.id === randomMessage.agentId);

      if (agent && Math.random() > 0.7) {
        setMessages(prev => [...prev, {
          id: Date.now().toString(),
          role: "assistant",
          content: randomMessage.content,
          agentId: agent.id,
          agentName: agent.name,
          timestamp: new Date(),
          isProactive: true,
        }]);
      }
    }, 60000); // Every minute

    return () => clearInterval(proactiveInterval);
  }, [proactiveEnabled]);

  return (
    <div className="h-full flex flex-col bg-background">
      {/* Header */}
      <div className="border-b border-border p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-semibold">Multi-Agent Command Center</h1>
              <p className="text-sm text-muted-foreground">{activeAgents.length} agents active • Smart Router enabled</p>
            </div>
          </div>

          {/* Autonomy Mode Toggle */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-muted rounded-lg p-1">
              {(["full_auto", "hybrid", "manual"] as const).map((mode) => (
                <Button
                  key={mode}
                  variant={autonomyMode === mode ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setAutonomyMode(mode)}
                  className={autonomyMode === mode ? "bg-primary" : ""}
                >
                  {mode === "full_auto" ? "Full Auto" : mode === "hybrid" ? "Hybrid" : "Manual"}
                </Button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <Switch
                id="proactive"
                checked={proactiveEnabled}
                onCheckedChange={setProactiveEnabled}
              />
              <Label htmlFor="proactive" className="text-sm">Proactive</Label>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Agent Panel */}
        <div className="w-80 border-r border-border p-4 overflow-y-auto">
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-medium mb-2">Agent Selection</h3>
              <Select value={selectedAgent} onValueChange={setSelectedAgent}>
                <SelectTrigger>
                  <SelectValue placeholder="Auto-route (Smart)" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="auto">
                    <div className="flex items-center gap-2">
                      <Zap className="w-4 h-4 text-yellow-500" />
                      Auto-route (Smart Router)
                    </div>
                  </SelectItem>
                  {SPECIALIST_AGENTS.map((agent) => (
                    <SelectItem key={agent.id} value={agent.id}>
                      <div className="flex items-center gap-2">
                        <agent.icon className="w-4 h-4" />
                        {agent.name} - {agent.role}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <h3 className="text-sm font-medium mb-2">Active Agents ({activeAgents.length})</h3>
              <div className="space-y-2">
                {SPECIALIST_AGENTS.filter(a => activeAgents.includes(a.id)).map((agent) => (
                  <Card key={agent.id} className="p-2">
                    <div className="flex items-center gap-2">
                      <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${agent.color} flex items-center justify-center`}>
                        <agent.icon className="w-4 h-4 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{agent.name}</p>
                        <p className="text-xs text-muted-foreground truncate">{agent.role}</p>
                      </div>
                      <div className="w-2 h-2 rounded-full bg-green-500" />
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium mb-2">Industry Filter</h3>
              <div className="flex flex-wrap gap-1">
                {INDUSTRIES.slice(0, 8).map((industry) => (
                  <Badge key={industry} variant="outline" className="text-xs cursor-pointer hover:bg-primary hover:text-primary-foreground">
                    {industry}
                  </Badge>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium mb-2">Trending Industries (Scraper)</h3>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select industry to scrape" />
                </SelectTrigger>
                <SelectContent>
                  {TRENDING_INDUSTRIES.map((industry) => (
                    <SelectItem key={industry} value={industry.toLowerCase().replace(/\s+/g, "-")}>
                      {industry}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col">
          <ScrollArea className="flex-1 p-4" ref={scrollRef}>
            <div className="space-y-4 max-w-3xl mx-auto">
              {messages.map((message) => {
                const agent = message.agentId ? SPECIALIST_AGENTS.find(a => a.id === message.agentId) : null;
                
                return (
                  <div
                    key={message.id}
                    className={`flex gap-3 ${message.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    {message.role !== "user" && agent && (
                      <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${agent.color} flex items-center justify-center flex-shrink-0`}>
                        <agent.icon className="w-5 h-5 text-white" />
                      </div>
                    )}
                    
                    <div className={`max-w-[70%] ${message.role === "user" ? "order-first" : ""}`}>
                      {message.role !== "user" && (
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm font-medium">{message.agentName || "System"}</span>
                          {message.isProactive && (
                            <Badge variant="outline" className="text-xs">Proactive</Badge>
                          )}
                        </div>
                      )}
                      <div
                        className={`rounded-lg p-3 ${
                          message.role === "user"
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted"
                        }`}
                      >
                        <p className="text-sm">{message.content}</p>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        {message.timestamp.toLocaleTimeString()}
                      </p>
                    </div>

                    {message.role === "user" && (
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-gray-500 to-gray-600 flex items-center justify-center flex-shrink-0">
                        <User className="w-5 h-5 text-white" />
                      </div>
                    )}
                  </div>
                );
              })}

              {isTyping && (
                <div className="flex gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                    <Bot className="w-5 h-5 text-white animate-pulse" />
                  </div>
                  <div className="bg-muted rounded-lg p-3">
                    <div className="flex gap-1">
                      <span className="w-2 h-2 bg-foreground/50 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                      <span className="w-2 h-2 bg-foreground/50 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                      <span className="w-2 h-2 bg-foreground/50 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>

          {/* Input Area */}
          <div className="border-t border-border p-4">
            <div className="max-w-3xl mx-auto flex gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && handleSend()}
                placeholder={`Message ${selectedAgent === "auto" ? "any agent (smart routing)" : SPECIALIST_AGENTS.find(a => a.id === selectedAgent)?.name || "agent"}...`}
                className="flex-1"
              />
              <Button onClick={handleSend} disabled={!input.trim()}>
                <Send className="w-4 h-4" />
              </Button>
            </div>
            <p className="text-xs text-muted-foreground text-center mt-2">
              {autonomyMode === "full_auto" ? "Full Auto: Agents will execute tasks without confirmation" :
               autonomyMode === "hybrid" ? "Hybrid: Agents will ask for confirmation on major actions" :
               "Manual: You control all agent actions"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
