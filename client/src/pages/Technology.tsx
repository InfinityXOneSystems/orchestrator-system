import { Button } from "@/components/ui/button";
import { Triangle, Server, Shield, Zap, Globe, Database, Cloud } from "lucide-react";
import { Link } from "wouter";

export default function Technology() {
  const techStack = [
    { icon: Cloud, name: 'Google Cloud', desc: 'Enterprise-grade cloud infrastructure' },
    { icon: Database, name: 'Firestore', desc: 'Real-time NoSQL database' },
    { icon: Zap, name: 'Vertex AI', desc: 'Advanced machine learning platform' },
    { icon: Server, name: 'Cloud Run', desc: 'Serverless container execution' },
    { icon: Shield, name: 'Cloud IAM', desc: 'Identity and access management' },
    { icon: Globe, name: 'Global CDN', desc: 'Edge network distribution' },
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
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              <span className="text-purple-400">Technology</span>
            </h1>
            <p className="text-gray-400 text-xl max-w-2xl mx-auto">
              Built on FAANG-grade infrastructure. Enterprise security. Global scale.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {techStack.map((tech, index) => (
              <div key={index} className="bg-[#0d1525] border border-white/10 rounded-xl p-6 hover:border-purple-500/30 transition-colors">
                <tech.icon className="w-10 h-10 text-purple-400 mb-4" />
                <h3 className="text-white font-bold mb-2">{tech.name}</h3>
                <p className="text-gray-500 text-sm">{tech.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
