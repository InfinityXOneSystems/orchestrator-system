import { Button } from "@/components/ui/button";
import { Triangle, Bot, Plus, Settings, Play, Pause, Trash2 } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";

export default function AgentBuilder() {
  const [agents] = useState([
    { id: 1, name: 'Lead Qualifier', status: 'active', type: 'Sales', tasks: 1250 },
    { id: 2, name: 'Document Processor', status: 'active', type: 'Operations', tasks: 3420 },
    { id: 3, name: 'Market Analyst', status: 'paused', type: 'Research', tasks: 890 },
    { id: 4, name: 'Customer Support', status: 'active', type: 'Support', tasks: 5670 },
  ]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0e1a] via-[#0d1525] to-[#0a1a1f]">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0e1a]/80 backdrop-blur-sm border-b border-white/5">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Triangle className="w-6 h-6 text-cyan-400" />
            <span className="text-white font-bold tracking-wider">INFINITY <span className="text-cyan-400">X</span> AI</span>
          </Link>
          <Link href="/onboarding">
            <Button className="bg-green-500 hover:bg-green-600 text-black font-semibold px-6">SIGN UP</Button>
          </Link>
        </div>
      </nav>

      <div className="pt-24 pb-12 px-4">
        <div className="container mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2">Agent Builder</h1>
              <p className="text-gray-400">Create and manage your autonomous AI agents</p>
            </div>
            <Button className="bg-cyan-500 hover:bg-cyan-600 text-black">
              <Plus className="w-4 h-4 mr-2" />
              New Agent
            </Button>
          </div>

          <div className="grid gap-4">
            {agents.map((agent) => (
              <div key={agent.id} className="bg-[#0d1525] border border-white/10 rounded-xl p-6 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#1a1f2e] flex items-center justify-center">
                    <Bot className="w-6 h-6 text-cyan-400" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">{agent.name}</h3>
                    <p className="text-gray-500 text-sm">{agent.type} • {agent.tasks.toLocaleString()} tasks completed</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    agent.status === 'active' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
                  }`}>
                    {agent.status.toUpperCase()}
                  </span>
                  <div className="flex gap-2">
                    <Button variant="outline" size="icon" className="border-white/10 hover:bg-white/5">
                      <Settings className="w-4 h-4 text-gray-400" />
                    </Button>
                    <Button variant="outline" size="icon" className="border-white/10 hover:bg-white/5">
                      {agent.status === 'active' ? <Pause className="w-4 h-4 text-gray-400" /> : <Play className="w-4 h-4 text-gray-400" />}
                    </Button>
                    <Button variant="outline" size="icon" className="border-white/10 hover:bg-red-500/20">
                      <Trash2 className="w-4 h-4 text-gray-400" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
