import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getLoginUrl } from "@/const";
import {
  ArrowRight,
  Bot,
  Building2,
  CheckCircle2,
  CreditCard,
  FileText,
  FolderSync,
  Globe,
  Mail,
  Phone,
  ShoppingBag,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";
import { useLocation } from "wouter";

export default function Home() {
  const { user, loading, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();

  const features = [
    {
      icon: Users,
      title: "Lead Management",
      description: "AI-powered lead capture, qualification, and nurturing with automated scoring",
    },
    {
      icon: Phone,
      title: "AI Voice System",
      description: "Dialogflow CX powered inbound/outbound voice automation",
    },
    {
      icon: Mail,
      title: "AI Email System",
      description: "Vertex AI Gemini email triage, sequences, and automation",
    },
    {
      icon: FolderSync,
      title: "DocSync",
      description: "Omni-directional document intelligence with bi-directional sync",
    },
    {
      icon: ShoppingBag,
      title: "AI Garage Sale",
      description: "Autonomous multi-platform listing and sales automation",
    },
    {
      icon: Building2,
      title: "Real Estate Intel",
      description: "Property analysis, market trends, and investment scoring",
    },
    {
      icon: CreditCard,
      title: "Loan Intelligence",
      description: "Qualification analysis, rate comparison, and approval workflow",
    },
    {
      icon: Bot,
      title: "AI Workflows",
      description: "Swarm AI framework with autonomous business orchestration",
    },
  ];

  const domains = [
    "infinityxonesystems.com",
    "infinityxoneintelligence.com",
    "infinityxai.com",
  ];

  return (
    <div className="min-h-screen bg-gradient-glow">
      {/* Hero Section */}
      <header className="border-b border-border/50 backdrop-blur-sm bg-background/80 sticky top-0 z-50">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-primary/20 flex items-center justify-center glow-blue">
              <Zap className="h-5 w-5 text-primary" />
            </div>
            <div>
              <span className="font-bold text-lg text-gradient-electric">
                Infinity X AI
              </span>
              <p className="text-[10px] text-muted-foreground -mt-1">
                Universal Autonomous System
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <Button onClick={() => setLocation("/admin")} className="glow-blue">
                <Sparkles className="mr-2 h-4 w-4" />
                Command Center
              </Button>
            ) : (
              <Button
                onClick={() => (window.location.href = getLoginUrl())}
                className="glow-blue"
              >
                <Sparkles className="mr-2 h-4 w-4" />
                Sign In
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* Hero Content */}
      <section className="container py-24 text-center">
        <Badge className="control-auto mb-6">
          <Zap className="mr-1 h-3 w-3" />
          Full Autonomous Mode
        </Badge>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
          <span className="text-gradient-electric">Infinity X AI</span>
          <br />
          <span className="text-foreground">Universal Autonomous System</span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
          The AI partner you've always wanted. Zero-friction, fully autonomous
          business and personal workflow automation powered by Google Cloud and
          Swarm AI.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          {isAuthenticated ? (
            <Button
              size="lg"
              onClick={() => setLocation("/admin")}
              className="glow-blue"
            >
              Enter Command Center
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          ) : (
            <Button
              size="lg"
              onClick={() => (window.location.href = getLoginUrl())}
              className="glow-blue"
            >
              Get Started
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          )}
          <Button size="lg" variant="outline">
            View Documentation
          </Button>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">
            Complete Autonomous Business Suite
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            End-to-end automation from lead capture to retention, powered by
            Google Cloud, Vertex AI, and Swarm Intelligence.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <Card
              key={feature.title}
              className="card-electric hover:border-primary/50 transition-colors cursor-pointer"
            >
              <CardHeader>
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-lg">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>{feature.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Multi-Domain Section */}
      <section className="container py-16">
        <Card className="card-electric">
          <CardHeader className="text-center">
            <CardTitle className="flex items-center justify-center gap-2 text-2xl">
              <Globe className="h-6 w-6 text-primary" />
              Multi-Domain Architecture
            </CardTitle>
            <CardDescription>
              Shared SSO, DocSync core, billing, and consistent branding across
              all domains
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap justify-center gap-4">
              {domains.map((domain) => (
                <div
                  key={domain}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-muted/30"
                >
                  <CheckCircle2 className="h-4 w-4 text-success" />
                  <span className="font-medium">{domain}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Pipeline Section */}
      <section className="container py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">
            Autonomous Workflow Pipeline
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Human-optional escalation with full control when desired
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-4">
          {[
            "Lead Capture",
            "Qualification",
            "Outreach",
            "Scheduling",
            "Delivery",
            "Billing",
            "Retention",
          ].map((stage, index) => (
            <div key={stage} className="flex items-center gap-2">
              <div className="text-center">
                <div className="h-16 w-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto glow-blue">
                  <span className="text-lg font-bold text-primary">
                    {index + 1}
                  </span>
                </div>
                <p className="text-sm mt-2 text-muted-foreground">{stage}</p>
              </div>
              {index < 6 && (
                <ArrowRight className="h-5 w-5 text-muted-foreground hidden md:block" />
              )}
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container py-24 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Transform Your Business?
          </h2>
          <p className="text-muted-foreground mb-8">
            Join the future of autonomous business operations. Your AI partner
            awaits.
          </p>
          {isAuthenticated ? (
            <Button
              size="lg"
              onClick={() => setLocation("/admin")}
              className="glow-blue"
            >
              <Sparkles className="mr-2 h-5 w-5" />
              Enter Command Center
            </Button>
          ) : (
            <Button
              size="lg"
              onClick={() => (window.location.href = getLoginUrl())}
              className="glow-blue"
            >
              <Sparkles className="mr-2 h-5 w-5" />
              Get Started Now
            </Button>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 py-8">
        <div className="container">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-primary" />
              <span className="font-bold text-gradient-electric">
                Infinity X AI
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2025 Infinity X One Systems. Universal Autonomous System.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
