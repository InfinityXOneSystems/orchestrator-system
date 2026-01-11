import { useLocation } from "wouter";
export default function AgentBuilder() {
  const [, setLocation] = useLocation();
  return (
    <div className="min-h-screen bg-background p-8">
      <h1 className="text-3xl font-bold mb-4">Agent Builder</h1>
      <p className="text-muted-foreground mb-4">Build custom AI agents with no code.</p>
      <button onClick={() => setLocation("/admin/agent-builder")} className="px-4 py-2 bg-primary text-primary-foreground rounded">Go to No-Code Builder</button>
    </div>
  );
}
