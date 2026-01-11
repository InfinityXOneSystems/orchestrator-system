import { Button } from "@/components/ui/button";
import { Triangle, Cpu, Code, Layers, Rocket } from "lucide-react";
import { Link } from "wouter";

export default function AutoBuilder() {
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
        <div className="container mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 mb-8">
            <Cpu className="w-4 h-4 text-cyan-400" />
            <span className="text-cyan-400 text-sm font-mono">ARCHITECTURAL CORE</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            Quantum <span className="text-cyan-400">X</span> Builder
          </h1>

          <p className="text-gray-400 text-xl max-w-2xl mx-auto mb-12">
            Generative architectural engine capable of scaffolding complex software 
            infrastructures in seconds. From concept to deployment, autonomously.
          </p>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12">
            <div className="bg-[#0d1525] border border-white/10 rounded-xl p-6">
              <Code className="w-10 h-10 text-cyan-400 mx-auto mb-4" />
              <h3 className="text-white font-bold mb-2">Auto-Generation</h3>
              <p className="text-gray-500 text-sm">Creates production-ready code from natural language</p>
            </div>
            <div className="bg-[#0d1525] border border-white/10 rounded-xl p-6">
              <Layers className="w-10 h-10 text-purple-400 mx-auto mb-4" />
              <h3 className="text-white font-bold mb-2">Full Stack</h3>
              <p className="text-gray-500 text-sm">Frontend, backend, database, and infrastructure</p>
            </div>
            <div className="bg-[#0d1525] border border-white/10 rounded-xl p-6">
              <Rocket className="w-10 h-10 text-green-400 mx-auto mb-4" />
              <h3 className="text-white font-bold mb-2">Auto-Deploy</h3>
              <p className="text-gray-500 text-sm">CI/CD pipelines configured and deployed automatically</p>
            </div>
          </div>

          <Button className="bg-cyan-500 hover:bg-cyan-600 text-black px-8 py-6 text-lg">
            Launch Quantum X
          </Button>
        </div>
      </div>
    </div>
  );
}
