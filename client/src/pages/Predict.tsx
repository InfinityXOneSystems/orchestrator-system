import { Button } from "@/components/ui/button";
import { Triangle, TrendingUp, BarChart3, Target, LineChart } from "lucide-react";
import { Link } from "wouter";

export default function Predict() {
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
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-yellow-500/30 bg-yellow-500/10 mb-8">
            <TrendingUp className="w-4 h-4 text-yellow-400" />
            <span className="text-yellow-400 text-sm font-mono">PREDICTIVE ENGINE</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            <span className="text-yellow-400">Predict</span>
          </h1>

          <p className="text-gray-400 text-xl max-w-2xl mx-auto mb-12">
            AI-driven market forecasting and trend analysis with 94% historical accuracy. 
            See the future before it happens.
          </p>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12">
            <div className="bg-[#0d1525] border border-white/10 rounded-xl p-6">
              <BarChart3 className="w-10 h-10 text-yellow-400 mx-auto mb-4" />
              <h3 className="text-white font-bold mb-2">Market Analysis</h3>
              <p className="text-gray-500 text-sm">Real-time market data processing and trend identification</p>
            </div>
            <div className="bg-[#0d1525] border border-white/10 rounded-xl p-6">
              <Target className="w-10 h-10 text-orange-400 mx-auto mb-4" />
              <h3 className="text-white font-bold mb-2">94% Accuracy</h3>
              <p className="text-gray-500 text-sm">Proven track record across multiple market conditions</p>
            </div>
            <div className="bg-[#0d1525] border border-white/10 rounded-xl p-6">
              <LineChart className="w-10 h-10 text-green-400 mx-auto mb-4" />
              <h3 className="text-white font-bold mb-2">Monte Carlo</h3>
              <p className="text-gray-500 text-sm">Run simulations on strategies before deploying capital</p>
            </div>
          </div>

          <Button className="bg-yellow-500 hover:bg-yellow-600 text-black px-8 py-6 text-lg">
            Start Predicting
          </Button>
        </div>
      </div>
    </div>
  );
}
