import { Button } from "@/components/ui/button";
import { Triangle, Play, Brain, Cpu, TrendingUp, Bot } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";

export default function Demo() {
  const [activeDemo, setActiveDemo] = useState('vision');

  const demos = [
    { id: 'vision', name: 'Vision Cortex', icon: Brain, desc: 'Watch the cognitive engine analyze data streams in real-time' },
    { id: 'quantum', name: 'Quantum X', icon: Cpu, desc: 'See autonomous code generation from natural language' },
    { id: 'predict', name: 'Predict', icon: TrendingUp, desc: 'Experience market forecasting with 94% accuracy' },
    { id: 'agents', name: 'AI Agents', icon: Bot, desc: 'Observe autonomous agents completing complex tasks' },
  ];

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

      <div className="pt-32 pb-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-green-500/30 bg-green-500/10 mb-4">
              <Play className="w-4 h-4 text-green-400" />
              <span className="text-green-400 text-sm font-mono">LIVE DEMONSTRATION</span>
            </div>
            <h1 className="text-5xl font-bold text-white mb-4">
              Experience the <span className="text-cyan-400">Future</span>
            </h1>
            <p className="text-gray-400 text-lg">
              Select a module to see autonomous intelligence in action
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-4 mb-8">
            {demos.map((demo) => (
              <button
                key={demo.id}
                onClick={() => setActiveDemo(demo.id)}
                className={`p-4 rounded-xl border text-left transition-all ${
                  activeDemo === demo.id
                    ? 'bg-cyan-500/10 border-cyan-500'
                    : 'bg-[#0d1525] border-white/10 hover:border-white/20'
                }`}
              >
                <demo.icon className={`w-8 h-8 mb-2 ${activeDemo === demo.id ? 'text-cyan-400' : 'text-gray-400'}`} />
                <h3 className="text-white font-semibold">{demo.name}</h3>
              </button>
            ))}
          </div>

          <div className="bg-[#0d1525] border border-white/10 rounded-xl p-8 min-h-[400px] flex items-center justify-center">
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-[#1a1f2e] flex items-center justify-center">
                <Play className="w-10 h-10 text-cyan-400" />
              </div>
              <h3 className="text-white font-bold text-xl mb-2">
                {demos.find(d => d.id === activeDemo)?.name} Demo
              </h3>
              <p className="text-gray-500 mb-6">
                {demos.find(d => d.id === activeDemo)?.desc}
              </p>
              <Button className="bg-cyan-500 hover:bg-cyan-600 text-black">
                <Play className="w-4 h-4 mr-2" />
                Start Demo
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
