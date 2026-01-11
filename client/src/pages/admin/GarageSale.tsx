import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Bot,
  Camera,
  CheckCircle2,
  DollarSign,
  Edit,
  ExternalLink,
  Eye,
  Image,
  MessageSquare,
  Package,
  Plus,
  RefreshCw,
  Share2,
  ShoppingBag,
  Upload,
  Wand2,
} from "lucide-react";

export default function GarageSale() {
  const stats = {
    totalItems: 89,
    activeListings: 67,
    totalViews: 1247,
    inquiries: 34,
    sold: 22,
    revenue: 3450,
  };

  const items = [
    {
      id: 1,
      title: "Vintage Leather Sofa",
      price: 450,
      status: "active",
      views: 156,
      inquiries: 8,
      platforms: ["Facebook", "Craigslist", "OfferUp"],
      image: null,
      aiEnhanced: true,
    },
    {
      id: 2,
      title: "Mountain Bike - Trek 820",
      price: 275,
      status: "active",
      views: 89,
      inquiries: 5,
      platforms: ["Facebook", "OfferUp", "Letgo"],
      image: null,
      aiEnhanced: true,
    },
    {
      id: 3,
      title: "Kitchen Appliance Set",
      price: 120,
      status: "pending",
      views: 45,
      inquiries: 2,
      platforms: ["Facebook"],
      image: null,
      aiEnhanced: false,
    },
    {
      id: 4,
      title: "Gaming Console Bundle",
      price: 350,
      status: "sold",
      views: 234,
      inquiries: 12,
      platforms: ["Facebook", "eBay", "Mercari"],
      image: null,
      aiEnhanced: true,
    },
  ];

  const platforms = [
    { name: "Facebook Marketplace", active: true, listings: 45, priority: 1 },
    { name: "Craigslist", active: true, listings: 38, priority: 2 },
    { name: "OfferUp", active: true, listings: 42, priority: 3 },
    { name: "Letgo", active: true, listings: 35, priority: 4 },
    { name: "eBay", active: true, listings: 28, priority: 5 },
    { name: "Mercari", active: true, listings: 32, priority: 6 },
    { name: "Poshmark", active: false, listings: 0, priority: 7 },
    { name: "Nextdoor", active: true, listings: 25, priority: 8 },
    { name: "VarageSale", active: false, listings: 0, priority: 9 },
    { name: "5miles", active: true, listings: 18, priority: 10 },
  ];

  const recentInquiries = [
    {
      item: "Vintage Leather Sofa",
      buyer: "John D.",
      message: "Is this still available? Can you do $400?",
      platform: "Facebook",
      time: "5 min ago",
      aiResponse: "Yes, it's available! I can do $425 if you can pick up today.",
      status: "responded",
    },
    {
      item: "Mountain Bike",
      buyer: "Sarah M.",
      message: "What size is the frame?",
      platform: "OfferUp",
      time: "15 min ago",
      aiResponse: "The frame is 18 inches, suitable for riders 5'8\" to 6'0\".",
      status: "responded",
    },
    {
      item: "Kitchen Appliance Set",
      buyer: "Mike R.",
      message: "Do you deliver?",
      platform: "Craigslist",
      time: "1 hour ago",
      aiResponse: null,
      status: "new",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">AI Garage Sale</h1>
          <p className="text-muted-foreground">
            Autonomous multi-platform listing and sales automation
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Camera className="mr-2 h-4 w-4" />
            Scan Items
          </Button>
          <Button className="glow-green">
            <Plus className="mr-2 h-4 w-4" />
            Add Item
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-6">
        <Card className="card-electric">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Items
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalItems}</div>
          </CardContent>
        </Card>
        <Card className="card-electric">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Active
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">{stats.activeListings}</div>
          </CardContent>
        </Card>
        <Card className="card-electric">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Views
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalViews}</div>
          </CardContent>
        </Card>
        <Card className="card-electric">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Inquiries
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{stats.inquiries}</div>
          </CardContent>
        </Card>
        <Card className="card-electric">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Sold
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-accent">{stats.sold}</div>
          </CardContent>
        </Card>
        <Card className="card-electric">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Revenue
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${stats.revenue}</div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="items" className="space-y-4">
        <TabsList>
          <TabsTrigger value="items">Items</TabsTrigger>
          <TabsTrigger value="platforms">Platforms</TabsTrigger>
          <TabsTrigger value="inquiries">Inquiries</TabsTrigger>
          <TabsTrigger value="workflow">Workflow</TabsTrigger>
        </TabsList>

        <TabsContent value="items" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="h-5 w-5 text-primary" />
                Inventory
              </CardTitle>
              <CardDescription>Manage your items and listings</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex gap-4">
                      <div className="h-20 w-20 rounded-lg bg-muted flex items-center justify-center shrink-0">
                        <Image className="h-8 w-8 text-muted-foreground" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h3 className="font-medium truncate">{item.title}</h3>
                          <Badge
                            variant="outline"
                            className={
                              item.status === "active"
                                ? "border-success/50 text-success"
                                : item.status === "sold"
                                  ? "border-accent/50 text-accent"
                                  : "border-warning/50 text-warning"
                            }
                          >
                            {item.status}
                          </Badge>
                        </div>
                        <p className="text-lg font-bold text-primary">${item.price}</p>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground mt-2">
                          <span className="flex items-center gap-1">
                            <Eye className="h-3 w-3" />
                            {item.views}
                          </span>
                          <span className="flex items-center gap-1">
                            <MessageSquare className="h-3 w-3" />
                            {item.inquiries}
                          </span>
                          <span className="flex items-center gap-1">
                            <Share2 className="h-3 w-3" />
                            {item.platforms.length} platforms
                          </span>
                          {item.aiEnhanced && (
                            <span className="flex items-center gap-1 text-accent">
                              <Wand2 className="h-3 w-3" />
                              AI Enhanced
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2 mt-3">
                      <Button variant="outline" size="sm" className="flex-1">
                        <Edit className="mr-1 h-3 w-3" />
                        Edit
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1">
                        <Wand2 className="mr-1 h-3 w-3" />
                        AI Enhance
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1">
                        <Share2 className="mr-1 h-3 w-3" />
                        Repost
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="platforms" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Share2 className="h-5 w-5 text-accent" />
                Marketplace Platforms
              </CardTitle>
              <CardDescription>
                Top 20 platforms for automated posting via Playwright
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3 md:grid-cols-2">
                {platforms.map((platform) => (
                  <div
                    key={platform.name}
                    className="flex items-center justify-between p-3 rounded-lg bg-muted/30"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`h-8 w-8 rounded flex items-center justify-center ${
                          platform.active ? "bg-primary/10" : "bg-muted"
                        }`}
                      >
                        <ShoppingBag
                          className={`h-4 w-4 ${
                            platform.active ? "text-primary" : "text-muted-foreground"
                          }`}
                        />
                      </div>
                      <div>
                        <p className="font-medium">{platform.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {platform.listings} listings
                        </p>
                      </div>
                    </div>
                    <Badge
                      variant="outline"
                      className={
                        platform.active
                          ? "border-success/50 text-success"
                          : "border-muted"
                      }
                    >
                      {platform.active ? "Active" : "Inactive"}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="inquiries" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-primary" />
                Buyer Inquiries
              </CardTitle>
              <CardDescription>AI-powered chat responses</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentInquiries.map((inquiry, index) => (
                  <div key={index} className="p-4 rounded-lg bg-muted/30">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <p className="font-medium">{inquiry.item}</p>
                        <p className="text-sm text-muted-foreground">
                          {inquiry.buyer} via {inquiry.platform}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-muted-foreground">
                          {inquiry.time}
                        </span>
                        <Badge
                          variant="outline"
                          className={
                            inquiry.status === "responded"
                              ? "border-success/50 text-success"
                              : "border-warning/50 text-warning"
                          }
                        >
                          {inquiry.status === "responded" && (
                            <Bot className="mr-1 h-3 w-3" />
                          )}
                          {inquiry.status}
                        </Badge>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="p-2 rounded bg-muted/50">
                        <p className="text-sm">{inquiry.message}</p>
                      </div>
                      {inquiry.aiResponse && (
                        <div className="p-2 rounded bg-primary/10 border-l-2 border-primary">
                          <p className="text-sm flex items-start gap-2">
                            <Bot className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                            {inquiry.aiResponse}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="workflow" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Autonomous Workflow Pipeline</CardTitle>
              <CardDescription>
                Phone → Storage → Workspace → Social Media → Sales
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap items-center justify-center gap-4">
                {[
                  { name: "Phone Camera", icon: Camera, status: "ready" },
                  { name: "Cloud Storage", icon: Upload, status: "synced" },
                  { name: "AI Enhancement", icon: Wand2, status: "processing" },
                  { name: "Multi-Platform Post", icon: Share2, status: "ready" },
                  { name: "AI Chat", icon: MessageSquare, status: "active" },
                  { name: "Billing", icon: DollarSign, status: "ready" },
                ].map((step, index) => (
                  <div key={step.name} className="flex items-center gap-2">
                    <div className="text-center">
                      <div
                        className={`h-16 w-16 rounded-xl flex items-center justify-center mx-auto ${
                          step.status === "active"
                            ? "bg-success/20 glow-green"
                            : step.status === "processing"
                              ? "bg-warning/20 glow-yellow"
                              : "bg-primary/10"
                        }`}
                      >
                        <step.icon
                          className={`h-8 w-8 ${
                            step.status === "active"
                              ? "text-success"
                              : step.status === "processing"
                                ? "text-warning"
                                : "text-primary"
                          }`}
                        />
                      </div>
                      <p className="text-xs mt-2 text-muted-foreground">{step.name}</p>
                    </div>
                    {index < 5 && (
                      <div className="hidden md:block text-muted-foreground">→</div>
                    )}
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
