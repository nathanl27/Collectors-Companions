import * as React from 'react';
import { motion } from 'motion/react';
import { 
  TrendingUp, 
  TrendingDown, 
  Plus, 
  ArrowUpRight, 
  DollarSign, 
  Layers,
  Activity,
  Scan,
  Sparkles,
  Tag,
  CheckCircle2
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';

import { cn } from '@/lib/utils';

const data = [
  { date: 'Jan', value: 4500 },
  { date: 'Feb', value: 5200 },
  { date: 'Mar', value: 4800 },
  { date: 'Apr', value: 6100 },
  { date: 'May', value: 5900 },
  { date: 'Jun', value: 7200 },
  { date: 'Jul', value: 8500 },
];

const recentAdditions = [
  { id: 1, name: 'Victor Wembanyama', set: '2023 Prizm', grade: 'PSA 10', price: 1200, change: 12.5, img: 'https://picsum.photos/seed/basketball-card-wemby/200/300' },
  { id: 2, name: 'Anthony Edwards', set: '2020 Optic', grade: 'Raw', price: 450, change: -2.1, img: 'https://picsum.photos/seed/basketball-card-ant/200/300' },
  { id: 3, name: 'Shohei Ohtani', set: '2018 Topps Chrome', grade: 'BGS 9.5', price: 2800, change: 5.8, img: 'https://picsum.photos/seed/baseball-card-ohtani/200/300' },
];

const trendingCards = [
  { id: 1, name: 'Caitlin Clark', set: '2024 Bowman', spike: '+45%' },
  { id: 2, name: 'Lamine Yamal', set: '2023 Topps', spike: '+32%' },
  { id: 3, name: 'Brock Purdy', set: '2022 Prizm', spike: '+18%' },
];

export default function Dashboard({ subscriptionLevel, setSubscriptionLevel }: { subscriptionLevel: string, setSubscriptionLevel: (level: string) => void }) {
  const [promoCode, setPromoCode] = React.useState('');
  const [promoError, setPromoError] = React.useState('');
  const [promoSuccess, setPromoSuccess] = React.useState(false);

  const handlePromoCode = () => {
    if (promoCode.toUpperCase() === 'DAWG27') {
      setSubscriptionLevel('elite');
      setPromoSuccess(true);
      setPromoError('');
    } else {
      setPromoError('Invalid promo code');
      setPromoSuccess(false);
    }
  };

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      {/* Promo Code Section */}
      <Card className="border-brand-accent/20 bg-brand-accent/5 overflow-hidden">
        <CardContent className="p-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-brand-accent rounded-xl flex items-center justify-center text-brand-bg shadow-lg shadow-brand-accent/20">
              <Tag size={24} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-brand-primary">Have a Promo Code?</h3>
              <p className="text-sm text-brand-primary/60">Enter your code to unlock exclusive features.</p>
            </div>
          </div>
          <div className="flex flex-col gap-2 w-full md:w-auto">
            <div className="flex gap-2">
              <Input 
                placeholder="Enter code (e.g. DAWG27)" 
                className="bg-white border-brand-line/10 h-11 w-full md:w-64"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
              />
              <Button 
                onClick={handlePromoCode}
                className="bg-brand-primary text-brand-bg h-11 px-6 font-bold"
              >
                Apply
              </Button>
            </div>
            {promoError && <p className="text-xs text-red-600 font-bold">{promoError}</p>}
            {promoSuccess && <p className="text-xs text-green-600 font-bold flex items-center gap-1"><CheckCircle2 size={12} /> Elite features unlocked!</p>}
          </div>
        </CardContent>
      </Card>

      {/* Welcome & Stats */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-bold tracking-tight text-brand-primary">Portfolio Overview</h1>
          <p className="text-brand-primary/60 mt-1">Tracking <span className="font-mono font-bold text-brand-primary">142</span> assets across <span className="font-mono font-bold text-brand-primary">12</span> sports.</p>
        </div>
        <div className="flex gap-3">
          <Button className="bg-brand-primary text-brand-bg hover:bg-brand-primary/90">
            <Plus className="mr-2 h-4 w-4" /> Add New Card
          </Button>
          <Button variant="outline" className="border-brand-line/20">
            Export Data
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Value" value="$8,542.00" change="+14.2%" trend="up" icon={DollarSign} />
        <StatCard label="Total Cost" value="$5,120.00" change="ROI: 66.8%" trend="up" icon={Layers} />
        <StatCard label="Realized Profit" value="$1,240.00" change="3 sales" trend="up" icon={Activity} />
        <StatCard label="Market Sentiment" value="Bullish" change="High Activity" trend="up" icon={TrendingUp} />
      </div>

      {/* AI Grading Promotion */}
      <Card className="border-brand-accent/20 bg-brand-primary text-brand-bg overflow-hidden relative group">
        <div className="absolute top-0 right-0 p-12 opacity-10 group-hover:scale-110 transition-transform duration-700">
          <Scan size={180} />
        </div>
        <CardContent className="p-8 flex flex-col md:flex-row items-center gap-8 relative z-10">
          <div className="w-20 h-20 bg-brand-accent rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-brand-accent/20">
            <Sparkles className="text-brand-bg" size={40} />
          </div>
          <div className="space-y-2 text-center md:text-left">
            <Badge className="bg-brand-accent text-brand-bg font-bold mb-2">NEW FEATURE</Badge>
            <h2 className="text-3xl font-bold tracking-tight">Instant AI Grading</h2>
            <p className="text-brand-bg/60 max-w-xl">
              Our new neural network can analyze your card's condition in seconds. Get estimated PSA grades for centering, corners, and edges instantly.
            </p>
          </div>
          <Button nativeButton={false} render={<Link to="/grading" />} className="md:ml-auto h-14 px-8 bg-brand-accent text-brand-bg hover:bg-white hover:text-brand-primary font-bold text-lg rounded-xl">
            Try AI Grading <ArrowUpRight className="ml-2" size={20} />
          </Button>
        </CardContent>
      </Card>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Value Chart */}
        <Card className="lg:col-span-2 border-brand-line/10 bg-white/50 backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-lg font-bold">Portfolio Performance</CardTitle>
              <CardDescription>Value growth over the last 6 months</CardDescription>
            </div>
            <Badge variant="outline" className="font-mono bg-green-500/10 text-green-600 border-green-500/20">
              +$3,300.00 (YTD)
            </Badge>
          </CardHeader>
          <CardContent className="h-[350px] pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#F27D26" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#F27D26" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#14141410" />
                <XAxis 
                  dataKey="date" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: '#14141460', fontFamily: 'JetBrains Mono' }}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: '#14141460', fontFamily: 'JetBrains Mono' }}
                  tickFormatter={(value) => `$${value}`}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#141414', 
                    border: 'none', 
                    borderRadius: '8px',
                    color: '#E4E3E0',
                    fontFamily: 'JetBrains Mono'
                  }} 
                />
                <Area 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#F27D26" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorValue)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Market Trends */}
        <Card className="border-brand-line/10 bg-white/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-lg font-bold">Market Spikes</CardTitle>
            <CardDescription>Highest 24h volume increase</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {trendingCards.map((card) => (
                <div key={card.id} className="flex items-center justify-between p-3 rounded-lg bg-brand-primary/5 hover:bg-brand-primary/10 transition-colors cursor-pointer group">
                  <div>
                    <p className="font-bold text-sm">{card.name}</p>
                    <p className="text-xs text-brand-primary/50">{card.set}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-sm font-bold text-green-600">{card.spike}</span>
                    <ArrowUpRight size={14} className="text-green-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              ))}
              <Button variant="ghost" className="w-full text-xs text-brand-primary/60 hover:text-brand-primary">
                View All Trends
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Additions */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold tracking-tight">Recent Additions</h2>
          <Button variant="link" className="text-brand-primary/60">View Full Collection</Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recentAdditions.map((card) => (
            <Card key={card.id} className="overflow-hidden border-brand-line/10 bg-white group hover:shadow-xl transition-all duration-300">
              <div className="aspect-[4/3] overflow-hidden relative">
                <img 
                  src={card.img} 
                  alt={card.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <Badge className="absolute top-3 right-3 bg-brand-primary text-brand-bg font-mono">
                  {card.grade}
                </Badge>
              </div>
              <CardContent className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-bold text-lg leading-tight">{card.name}</h3>
                    <p className="text-sm text-brand-primary/50">{card.set}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-mono font-bold text-lg">${card.price}</p>
                    <p className={cn(
                      "text-xs font-bold",
                      card.change > 0 ? "text-green-600" : "text-red-600"
                    )}>
                      {card.change > 0 ? '+' : ''}{card.change}%
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, change, trend, icon: Icon }: any) {
  return (
    <Card className="border-brand-line/10 bg-white/50 backdrop-blur-sm">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium text-brand-primary/50 uppercase tracking-wider">{label}</span>
          <div className="p-2 bg-brand-primary/5 rounded-lg">
            <Icon size={16} className="text-brand-primary/70" />
          </div>
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-2xl font-bold tracking-tight">{value}</span>
          <span className={cn(
            "text-xs font-bold font-mono",
            trend === 'up' ? "text-green-600" : "text-red-600"
          )}>
            {change}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
