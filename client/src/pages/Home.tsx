import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Eye, 
  Sparkles, 
  Settings2, 
  CheckCircle, 
  Rocket, 
  Zap,
  Brain,
  Cpu,
  TrendingUp,
  BarChart3,
  Link2,
  Cog,
  Play,
  Triangle,
  ChevronRight
} from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";

export default function Home() {
  const { user } = useAuth();
  const [mode, setMode] = useState<'auto' | 'hybrid' | 'manual'>('auto');
  const [email, setEmail] = useState('');

  const processSteps = [
    { icon: Eye, label: 'VISION', desc: 'Analyzing global data streams', color: 'text-green-400' },
    { icon: Sparkles, label: 'PREDICTION', desc: 'Forecasting market vectors', color: 'text-yellow-400' },
    { icon: Settings2, label: 'STRATEGY', desc: 'Formulating optimal paths', color: 'text-blue-400' },
    { icon: CheckCircle, label: 'VALIDATION', desc: 'Risk assessment protocols', color: 'text-purple-400' },
    { icon: Rocket, label: 'CREATE', desc: 'Autonomous execution', color: 'text-orange-400' },
    { icon: Zap, label: 'LAUNCH', desc: 'Deployment & Scaling', color: 'text-red-400' },
  ];

  const features = [
    { 
      icon: Brain, 
      title: 'Vision Cortex', 
      desc: 'The central cognitive engine. Processes multimodal data streams to derive actionable signal.' 
    },
    { 
      icon: Cpu, 
      title: 'Quantum X Builder', 
      desc: 'Generative architectural engine capable of scaffolding complex software infrastructures.' 
    },
    { 
      icon: TrendingUp, 
      title: 'Predictive Engine', 
      desc: 'AI-driven market forecasting and trend analysis with 94% historical accuracy.' 
    },
    { 
      icon: BarChart3, 
      title: 'Simulation Core', 
      desc: 'Run Monte Carlo simulations on business strategies before deploying capital.' 
    },
  ];

  const architects = [
    { title: 'Vision Cortex', role: 'COGNITIVE ENGINE', desc: 'The central nervous system. Processes multimodal data streams to derive actionable signal.' },
    { title: 'Quantum X Builder', role: 'ARCHITECTURAL CORE', desc: 'Generative construction engine. Instantly scaffolds complex software infrastructure.' },
    { title: 'Analyst', role: 'ADAPTIVE INTELLIGENCE', desc: 'Self-evolving model that learns from edge cases to optimize system performance.' },
    { title: 'Strategist', role: 'STRATEGIC OVERWATCH', desc: 'Secondary analytical layer ensuring long-term goal alignment and risk mitigation.' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0e1a] via-[#0d1525] to-[#0a1a1f]">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0e1a]/80 backdrop-blur-sm border-b border-white/5">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Triangle className="w-6 h-6 text-cyan-400" />
            <span className="text-white font-bold tracking-wider">INFINITY <span className="text-cyan-400">X</span> AI</span>
          </Link>
          
          <div className="hidden md:flex items-center gap-6 text-sm text-gray-400">
            <Link href="/agent-builder" className="hover:text-white transition-colors">AGENT BUILDER</Link>
            <Link href="/vision-cortex" className="hover:text-white transition-colors">VISION CORTEX</Link>
            <Link href="/auto-builder" className="hover:text-white transition-colors">QUANTUM X</Link>
            <Link href="/predict" className="hover:text-white transition-colors">PREDICT</Link>
            <Link href="/technology" className="hover:text-white transition-colors">TECHNOLOGY</Link>
            <Link href="/investor" className="hover:text-white transition-colors">PRICING</Link>
          </div>

          <Link href="/onboarding">
            <Button className="bg-green-500 hover:bg-green-600 text-black font-semibold px-6">
              SIGN UP
            </Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto text-center">
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-green-500/30 bg-green-500/10 mb-8">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-green-400 text-sm font-mono">SYSTEM ONLINE V4.2</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 tracking-tight">
            INTELLIGENCE<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-green-400">REDEFINED</span>
          </h1>

          <p className="text-gray-400 text-lg mb-8">
            How easy do you want to make your life or business?
          </p>

          {/* Mode Toggle */}
          <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#1a1f2e] border border-white/10 mb-12">
            <button
              onClick={() => setMode('auto')}
              className={`px-6 py-2 rounded-md text-sm font-semibold transition-all ${
                mode === 'auto' 
                  ? 'bg-green-500 text-black' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              FULL AUTO
            </button>
            <button
              onClick={() => setMode('hybrid')}
              className={`px-6 py-2 rounded-md text-sm font-semibold transition-all ${
                mode === 'hybrid' 
                  ? 'bg-cyan-500 text-black' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              HYBRID
            </button>
            <button
              onClick={() => setMode('manual')}
              className={`px-6 py-2 rounded-md text-sm font-semibold transition-all ${
                mode === 'manual' 
                  ? 'bg-purple-500 text-white' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              MANUAL
            </button>
          </div>

          <div className="max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl font-bold text-white mb-4">Unleash Vision Cortex</h2>
            <p className="text-gray-400">
              We are building the neural architecture for the next generation of business. 
              Real-time data. Autonomous agents. Absolute clarity.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
            <Link href="/vision-cortex">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg">
                <Brain className="w-5 h-5 mr-2" />
                VISION CORTEX
              </Button>
            </Link>
            <Link href="/auto-builder">
              <Button className="bg-cyan-500 hover:bg-cyan-600 text-black px-8 py-6 text-lg">
                <Cpu className="w-5 h-5 mr-2" />
                QUANTUM X
              </Button>
            </Link>
            <Link href="/demo">
              <Button variant="outline" className="border-white/20 text-white px-8 py-6 text-lg hover:bg-white/10">
                <Play className="w-5 h-5 mr-2" />
                LIVE DEMO
              </Button>
            </Link>
            <Link href="/onboarding">
              <Button className="bg-green-500 hover:bg-green-600 text-black px-8 py-6 text-lg">
                <Sparkles className="w-5 h-5 mr-2" />
                SIGN UP NOW
              </Button>
            </Link>
          </div>

          <p className="text-cyan-400 text-lg">
            Unlock your mind & Ideas and remove the noise and unleash your inner genius
          </p>
        </div>
      </section>

      {/* Neural Grid Section */}
      <section className="py-20 px-4 relative overflow-hidden">
        <div className="container mx-auto">
          <div className="bg-[#0d1525] border border-cyan-500/20 rounded-2xl p-8 relative">
            <div className="absolute top-4 left-4 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/30">
              <div className="w-2 h-2 rounded-full bg-green-400" />
              <span className="text-green-400 text-xs font-mono">NEURAL GRID ACTIVE</span>
            </div>

            <div className="text-center py-16">
              <div className="inline-block px-8 py-4 rounded-full border border-white/20 bg-[#1a1f2e]">
                <span className="text-white font-semibold tracking-wider">
                  UNLEASH YOUR INNER GENIUS WITH CLARITY AND SIGNAL
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Pipeline */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="bg-[#0d1525] border border-cyan-500/20 rounded-2xl p-8">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {processSteps.map((step, index) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#1a1f2e] flex items-center justify-center">
                    <step.icon className={`w-8 h-8 ${step.color}`} />
                  </div>
                  <h3 className={`font-bold mb-2 ${step.color}`}>{step.label}</h3>
                  <p className="text-gray-500 text-sm">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-green-500/30 bg-green-500/10 mb-4">
              <span className="text-green-400 text-sm">••• SYSTEM ACTIVE •••</span>
            </div>
            <h2 className="text-4xl font-bold text-white">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-cyan-400">
                FULLY AUTONOMOUS
              </span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="bg-[#0d1525] border border-white/10 rounded-xl p-6 hover:border-cyan-500/30 transition-colors"
              >
                <feature.icon className="w-10 h-10 text-cyan-400 mb-4" />
                <h3 className="text-white font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-500 text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Transform Data Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 mb-4">
              <span className="text-cyan-400 text-sm">SIGNAL DETECTED</span>
            </div>
            <h2 className="text-4xl font-bold text-white mb-4">
              Transform Data into <span className="text-cyan-400">Dominance</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-[#1a1f2e] border border-cyan-500/30 flex items-center justify-center">
                <Link2 className="w-10 h-10 text-cyan-400" />
              </div>
              <h3 className="text-white font-bold text-xl mb-2">Connect</h3>
              <p className="text-gray-500">Integrate your data streams securely via our API gateway.</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-[#1a1f2e] border border-purple-500/30 flex items-center justify-center">
                <Cog className="w-10 h-10 text-purple-400" />
              </div>
              <h3 className="text-white font-bold text-xl mb-2">Process</h3>
              <p className="text-gray-500">Our neural Vision Cortex analyzes patterns across millions of data points.</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-[#1a1f2e] border border-green-500/30 flex items-center justify-center">
                <Zap className="w-10 h-10 text-green-400" />
              </div>
              <h3 className="text-white font-bold text-xl mb-2">Execute</h3>
              <p className="text-gray-500">Receive actionable intelligence or let agents act autonomously.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Architects Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">THE ARCHITECTS</h2>
            <p className="text-gray-400">Built by Vision Cortex, Quantum X Builder and human visionaries like you.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {architects.map((architect, index) => (
              <div 
                key={index} 
                className="bg-[#0d1525] border border-white/10 rounded-xl p-6 hover:border-cyan-500/30 transition-colors"
              >
                <h3 className="text-white font-bold text-lg mb-1">{architect.title}</h3>
                <p className="text-cyan-400 text-xs font-mono mb-4">{architect.role}</p>
                <p className="text-gray-500 text-sm">{architect.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Deploy?</h2>
          <p className="text-gray-400 mb-8">
            Join the network today. Secure your node and begin processing real-time intelligence immediately.
          </p>

          <div className="flex gap-4 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="WORK EMAIL"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-[#1a1f2e] border-white/10 text-white placeholder:text-gray-500"
            />
            <Button className="bg-cyan-500 hover:bg-cyan-600 text-black font-semibold px-6 whitespace-nowrap">
              Request Access
            </Button>
          </div>

          <p className="text-gray-600 text-xs mt-4">
            Encrypted transmission. By requesting access you agree to the Titan Protocol Terms.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-white/5">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Triangle className="w-6 h-6 text-cyan-400" />
                <span className="text-white font-bold">INFINITY <span className="text-cyan-400">X</span> AI</span>
              </div>
              <p className="text-gray-500 text-sm">
                Constructing the neural architecture for the next generation of autonomous intelligence.
              </p>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">PLATFORM</h4>
              <div className="space-y-2">
                <Link href="/vision-cortex" className="block text-gray-500 hover:text-white text-sm">Vision Cortex</Link>
                <Link href="/auto-builder" className="block text-gray-500 hover:text-white text-sm">Quantum X</Link>
                <Link href="/predict" className="block text-gray-500 hover:text-white text-sm">Predict</Link>
                <Link href="/technology" className="block text-gray-500 hover:text-white text-sm">Technology</Link>
              </div>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">SYSTEM</h4>
              <div className="space-y-2">
                <Link href="/onboarding" className="block text-gray-500 hover:text-white text-sm">Sign Up</Link>
                <Link href="/admin" className="block text-gray-500 hover:text-white text-sm">Control Plane</Link>
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-gray-500">System Status:</span>
                  <span className="text-green-400">Online</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
