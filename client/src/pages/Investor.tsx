import { Button } from "@/components/ui/button";
import { Triangle, Check, Zap, Crown, Building } from "lucide-react";
import { Link } from "wouter";

export default function Investor() {
  const plans = [
    {
      name: 'Starter',
      price: '$99',
      period: '/month',
      icon: Zap,
      features: ['5 AI Agents', '10,000 API calls', 'Basic Vision Cortex', 'Email support'],
      cta: 'Start Free Trial',
      popular: false,
    },
    {
      name: 'Professional',
      price: '$499',
      period: '/month',
      icon: Crown,
      features: ['25 AI Agents', '100,000 API calls', 'Full Vision Cortex', 'Quantum X Builder', 'Priority support'],
      cta: 'Get Started',
      popular: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: '',
      icon: Building,
      features: ['Unlimited Agents', 'Unlimited API calls', 'Full Platform Access', 'Dedicated support', 'Custom integrations'],
      cta: 'Contact Sales',
      popular: false,
    },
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
              <span className="text-green-400">Pricing</span>
            </h1>
            <p className="text-gray-400 text-xl max-w-2xl mx-auto">
              Choose the plan that scales with your ambition
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {plans.map((plan, index) => (
              <div 
                key={index} 
                className={`bg-[#0d1525] border rounded-xl p-8 relative ${
                  plan.popular ? 'border-green-500' : 'border-white/10'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-green-500 text-black text-xs font-bold rounded-full">
                    MOST POPULAR
                  </div>
                )}
                <plan.icon className={`w-10 h-10 mb-4 ${plan.popular ? 'text-green-400' : 'text-gray-400'}`} />
                <h3 className="text-white font-bold text-xl mb-2">{plan.name}</h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-white">{plan.price}</span>
                  <span className="text-gray-500">{plan.period}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-gray-400 text-sm">
                      <Check className="w-4 h-4 text-green-400" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button 
                  className={`w-full ${
                    plan.popular 
                      ? 'bg-green-500 hover:bg-green-600 text-black' 
                      : 'bg-white/10 hover:bg-white/20 text-white'
                  }`}
                >
                  {plan.cta}
                </Button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
