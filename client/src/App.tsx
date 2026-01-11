import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import DashboardLayout from "./components/DashboardLayout";

// Pages
import Home from "./pages/Home";

// Admin Pages
import AdminDashboard from "./pages/admin/Dashboard";
import SystemStatus from "./pages/admin/SystemStatus";
import LeadManagement from "./pages/admin/LeadManagement";
import DocSync from "./pages/admin/DocSync";
import AIVoice from "./pages/admin/AIVoice";
import AIEmail from "./pages/admin/AIEmail";
import GarageSale from "./pages/admin/GarageSale";
import RealEstateIntel from "./pages/admin/RealEstateIntel";
import LoanIntel from "./pages/admin/LoanIntel";
import AIWorkflows from "./pages/admin/AIWorkflows";
import TaxonomyVault from "./pages/admin/TaxonomyVault";
import Analytics from "./pages/admin/Analytics";
import AdminSettings from "./pages/admin/Settings";

function Router() {
  return (
    <Switch>
      {/* Public Routes */}
      <Route path="/" component={Home} />
      
      {/* Admin Routes - wrapped in DashboardLayout */}
      <Route path="/admin">
        <DashboardLayout>
          <AdminDashboard />
        </DashboardLayout>
      </Route>
      <Route path="/admin/status">
        <DashboardLayout>
          <SystemStatus />
        </DashboardLayout>
      </Route>
      <Route path="/admin/leads">
        <DashboardLayout>
          <LeadManagement />
        </DashboardLayout>
      </Route>
      <Route path="/admin/docsync">
        <DashboardLayout>
          <DocSync />
        </DashboardLayout>
      </Route>
      <Route path="/admin/voice">
        <DashboardLayout>
          <AIVoice />
        </DashboardLayout>
      </Route>
      <Route path="/admin/email">
        <DashboardLayout>
          <AIEmail />
        </DashboardLayout>
      </Route>
      <Route path="/admin/garage-sale">
        <DashboardLayout>
          <GarageSale />
        </DashboardLayout>
      </Route>
      <Route path="/admin/real-estate">
        <DashboardLayout>
          <RealEstateIntel />
        </DashboardLayout>
      </Route>
      <Route path="/admin/loans">
        <DashboardLayout>
          <LoanIntel />
        </DashboardLayout>
      </Route>
      <Route path="/admin/workflows">
        <DashboardLayout>
          <AIWorkflows />
        </DashboardLayout>
      </Route>
      <Route path="/admin/vault">
        <DashboardLayout>
          <TaxonomyVault />
        </DashboardLayout>
      </Route>
      <Route path="/admin/analytics">
        <DashboardLayout>
          <Analytics />
        </DashboardLayout>
      </Route>
      <Route path="/admin/settings">
        <DashboardLayout>
          <AdminSettings />
        </DashboardLayout>
      </Route>
      
      {/* 404 */}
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
