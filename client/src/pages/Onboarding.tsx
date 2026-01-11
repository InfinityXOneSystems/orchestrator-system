import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Triangle, ArrowRight, Check } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";
import { getLoginUrl } from "@/const";

export default function Onboarding() {
  const [email, setEmail] = useState('');

  const benefits = [
    'Full access to Vision Cortex',
    'Quantum X Builder capabilities',
    'Predictive analytics engine',
    '24/7 autonomous operation',
    'Enterprise-grade security',
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0e1a] via-[#0d1525] to-[#0a1a1f]">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0e1a]/80 backdrop-blur-sm border-b border-white/5">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Triangle className="w-6 h-6 text-cyan-400" />
            <span className="text-white font-bold tracking-wider">INFINITY <span className="text-cyan-400">X</span> AI</span>
          </Link>
        </div>
      </nav>

      <div className="pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Join the <span className="text-green-400">Network</span>
              </h1>
              <p className="text-gray-400 text-lg mb-8">
                Secure your node and begin processing real-time intelligence immediately.
              </p>
              <ul className="space-y-4">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-center gap-3 text-gray-300">
                    <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center">
                      <Check className="w-4 h-4 text-green-400" />
                    </div>
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#0d1525] border border-white/10 rounded-xl p-8">
              <h2 className="text-2xl font-bold text-white mb-6">Request Access</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="text-gray-400 text-sm mb-2 block">Work Email</label>
                  <Input
                    type="email"
                    placeholder="you@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-[#1a1f2e] border-white/10 text-white"
                  />
                </div>

                <Button className="w-full bg-green-500 hover:bg-green-600 text-black font-semibold py-6">
                  Request Access
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>

                <div className="relative my-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-white/10" />
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-[#0d1525] text-gray-500">or continue with</span>
                  </div>
                </div>

                <a href={getLoginUrl()}>
                  <Button variant="outline" className="w-full border-white/10 text-white hover:bg-white/5">
                    Sign in with Manus
                  </Button>
                </a>
              </div>

              <p className="text-gray-600 text-xs mt-6 text-center">
                By signing up, you agree to our Terms of Service and Privacy Policy.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
