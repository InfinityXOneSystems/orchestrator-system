import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";

// Admin Pages
import AdminPage from "./pages/admin/AdminPage";
import MultiAgentChat from "./pages/admin/MultiAgentChat";
import NoCodeAgentBuilder from "./pages/admin/NoCodeAgentBuilder";
import NoCodeScraper from "./pages/admin/NoCodeScraper";
import ControlPlane from "./pages/admin/ControlPlane";

// Platform Pages
import AgentBuilder from "./pages/AgentBuilder";
import VisionCortex from "./pages/VisionCortex";
import AutoBuilder from "./pages/AutoBuilder";
import Predict from "./pages/Predict";
import Technology from "./pages/Technology";
import Investor from "./pages/Investor";
import Onboarding from "./pages/Onboarding";
import Demo from "./pages/Demo";

function Router() {
  return (
    <Switch>
      {/* Public Pages */}
      <Route path="/" component={Home} />
      <Route path="/agent-builder" component={AgentBuilder} />
      <Route path="/vision-cortex" component={VisionCortex} />
      <Route path="/auto-builder" component={AutoBuilder} />
      <Route path="/predict" component={Predict} />
      <Route path="/technology" component={Technology} />
      <Route path="/investor" component={Investor} />
      <Route path="/onboarding" component={Onboarding} />
      <Route path="/demo" component={Demo} />
      
      {/* Admin Sub-Pages - Must be before :tab pattern */}
      <Route path="/admin/multi-agent-chat" component={MultiAgentChat} />
      <Route path="/admin/agent-builder" component={NoCodeAgentBuilder} />
      <Route path="/admin/scraper" component={NoCodeScraper} />
      <Route path="/admin/control-plane" component={ControlPlane} />
      
      {/* Admin Control Plane - Main Dashboard */}
      <Route path="/admin" component={AdminPage} />
      <Route path="/admin/:tab" component={AdminPage} />
      
      {/* Fallback */}
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
