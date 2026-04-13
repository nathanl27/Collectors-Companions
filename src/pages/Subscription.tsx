import * as React from 'react';
import { 
  Check, 
  Zap, 
  Shield, 
  TrendingUp, 
  Search, 
  Database, 
  Bell, 
  Crown,
  ArrowRight,
  Star
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

const plans = [
  {
    id: "free",
    name: "Free",
    price: "$0",
    description: "Essential tools for casual collectors.",
    features: [
      "Unlimited listings & auctions",
      "Community access",
      "All search filters",
      "Grading calculator",
      "No AI grading scans"
    ],
    cta: "Current Plan",
    popular: false
  },
  {
    id: "pro",
    name: "Pro",
    price: "$5",
    period: "/mo",
    description: "The ultimate toolkit for serious collectors.",
    features: [
      "Everything in Free",
      "Real-time price alerts",
      "Priority deal finder access",
      "My Collection management",
      "Advanced market data"
    ],
    cta: "Go Pro",
    popular: true
  },
  {
    id: "elite",
    name: "Elite",
    price: "$20",
    period: "/mo",
    description: "For high-volume dealers and investors.",
    features: [
      "Everything in Pro",
      "Instant AI Grading scans",
      "Advanced Player Analytics",
      "Market volatility tracking",
      "Priority support"
    ],
    cta: "Go Elite",
    popular: false
  }
];

export default function Subscription({ currentLevel = 'free', onUpgrade }: { currentLevel?: string, onUpgrade?: (level: string) => void }) {
  const [isLoading, setIsLoading] = React.useState<string | null>(null);

  const handleUpgrade = async (planId: string) => {
    if (planId === currentLevel) return;
    
    setIsLoading(planId);
    
    try {
      // In a real app, we would call our backend to create a Stripe checkout session
      const response = await fetch('/api/create-checkout-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ planId }),
      });
      
      const session = await response.json();
      
      if (session.url) {
        window.location.href = session.url;
      } else {
        // Fallback for demo: just update local state
        setTimeout(() => {
          onUpgrade?.(planId);
          setIsLoading(null);
        }, 1500);
      }
    } catch (error) {
      console.error("Checkout failed:", error);
      // Fallback for demo
      setTimeout(() => {
        onUpgrade?.(planId);
        setIsLoading(null);
      }, 1500);
    }
  };

  return (
    <div className="p-8 space-y-12 max-w-7xl mx-auto">
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <Badge variant="outline" className="border-brand-accent/20 text-brand-accent bg-brand-accent/5 px-4 py-1 rounded-full font-bold">
          PRICING PLANS
        </Badge>
        <h1 className="text-5xl font-bold tracking-tight">Level up your collection.</h1>
        <p className="text-brand-primary/60 text-lg">
          Choose the plan that fits your hobby goals. From casual tracking to professional investing, we've got you covered.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan) => (
          <Card 
            key={plan.name} 
            className={cn(
              "relative border-brand-line/10 flex flex-col transition-all duration-500 hover:shadow-2xl",
              plan.popular ? "border-brand-accent shadow-xl scale-105 z-10 bg-brand-primary text-brand-bg" : "bg-white/50 backdrop-blur-sm",
              currentLevel === plan.id && "ring-2 ring-brand-accent"
            )}
          >
            {plan.popular && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand-accent text-brand-bg text-[10px] font-black px-4 py-1 rounded-full tracking-widest uppercase">
                Most Popular
              </div>
            )}
            
            <CardHeader className="space-y-2">
              <div className="flex justify-between items-start">
                <CardTitle className="text-2xl font-bold">{plan.name}</CardTitle>
                {currentLevel === plan.id && (
                  <Badge className="bg-green-500 text-white">Active</Badge>
                )}
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-mono font-black">{plan.price}</span>
                {plan.period && <span className="text-sm opacity-60">{plan.period}</span>}
              </div>
              <CardDescription className={cn(plan.popular ? "text-brand-bg/60" : "text-brand-primary/60")}>
                {plan.description}
              </CardDescription>
            </CardHeader>

            <CardContent className="flex-1 space-y-4">
              <div className="h-px bg-brand-line/10 w-full" />
              <ul className="space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm">
                    <Check className={cn("mt-0.5 shrink-0", plan.popular ? "text-brand-accent" : "text-brand-primary")} size={16} />
                    <span className="opacity-80">{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>

            <CardFooter className="pt-6">
              <Button 
                onClick={() => handleUpgrade(plan.id)}
                disabled={currentLevel === plan.id || isLoading !== null}
                className={cn(
                  "w-full h-12 font-bold text-lg rounded-xl transition-all",
                  plan.popular 
                    ? "bg-brand-accent text-brand-bg hover:bg-white hover:text-brand-primary" 
                    : "bg-brand-primary text-brand-bg hover:bg-brand-primary/90",
                  currentLevel === plan.id && "bg-brand-primary/10 text-brand-primary/40 cursor-default"
                )}
              >
                {isLoading === plan.id ? (
                  <div className="w-6 h-6 border-2 border-current border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    {currentLevel === plan.id ? "Current Plan" : plan.cta} 
                    {currentLevel !== plan.id && <ArrowRight className="ml-2" size={18} />}
                  </>
                )}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      {/* Feature Comparison Section */}
      <div className="pt-20 space-y-12">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-bold">Why go Pro?</h2>
          <p className="text-brand-primary/60">Unlock the full power of the Collectors Companion ecosystem.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <FeatureItem 
            icon={<TrendingUp className="text-blue-500" />}
            title="Market Insights"
            description="Access historical sales data and real-time market trends for over 10M+ cards."
          />
          <FeatureItem 
            icon={<Bell className="text-orange-500" />}
            title="Smart Alerts"
            description="Get notified instantly when a card on your watchlist hits your target price."
          />
          <FeatureItem 
            icon={<Shield className="text-green-500" />}
            title="AI Grading"
            description="Our neural network analyzes centering, corners, and edges with 98% accuracy."
          />
          <FeatureItem 
            icon={<Database className="text-purple-500" />}
            title="Portfolio Sync"
            description="Seamlessly sync your collection across all devices and export for insurance."
          />
        </div>
      </div>

      {/* Trust Section */}
      <div className="bg-brand-primary/5 rounded-3xl p-12 text-center space-y-8 border border-brand-line/10">
        <div className="flex justify-center gap-1">
          {[1, 2, 3, 4, 5].map(i => <Star key={i} className="fill-brand-accent text-brand-accent" size={20} />)}
        </div>
        <blockquote className="text-2xl font-medium italic max-w-3xl mx-auto">
          "The Pro membership paid for itself in the first week. The deal finder alone helped me snag a Mahomes rookie for 20% under market value."
        </blockquote>
        <div className="space-y-1">
          <p className="font-bold">David R.</p>
          <p className="text-sm opacity-60">Elite Member since 2023</p>
        </div>
      </div>
    </div>
  );
}

function FeatureItem({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="space-y-4 p-6 rounded-2xl bg-white/30 border border-brand-line/5 hover:border-brand-line/20 transition-all">
      <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center">
        {icon}
      </div>
      <h3 className="font-bold text-lg">{title}</h3>
      <p className="text-sm text-brand-primary/60 leading-relaxed">{description}</p>
    </div>
  );
}
