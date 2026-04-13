import * as React from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  Activity, 
  BarChart3, 
  Search, 
  Filter,
  ArrowUpRight,
  ArrowDownRight,
  Sparkles,
  Lock
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip,
  BarChart,
  Bar
} from 'recharts';
import { cn } from '@/lib/utils';
import { Link } from 'react-router-dom';

// Mock data for player analytics
const playerTrends = [
  { id: 1, name: 'Victor Wembanyama', sport: 'Basketball', change: 15.4, volume: 'High', trend: 'up', price: 1250 },
  { id: 2, name: 'Caitlin Clark', sport: 'Basketball', change: 42.1, volume: 'Extreme', trend: 'up', price: 850 },
  { id: 3, name: 'Lamine Yamal', sport: 'Soccer', change: 28.5, volume: 'High', trend: 'up', price: 420 },
  { id: 4, name: 'Anthony Edwards', sport: 'Basketball', change: -5.2, volume: 'Moderate', trend: 'down', price: 550 },
  { id: 5, name: 'Shohei Ohtani', sport: 'Baseball', change: 12.8, volume: 'High', trend: 'up', price: 3200 },
  { id: 6, name: 'Brock Purdy', sport: 'Football', change: -12.4, volume: 'Low', trend: 'down', price: 380 },
  { id: 7, name: 'Connor Bedard', sport: 'Hockey', change: 8.2, volume: 'Moderate', trend: 'up', price: 620 },
  { id: 8, name: 'Elly De La Cruz', sport: 'Baseball', change: 22.1, volume: 'High', trend: 'up', price: 450 },
];

const chartData = [
  { name: 'Mon', value: 4000 },
  { name: 'Tue', value: 3000 },
  { name: 'Wed', value: 2000 },
  { name: 'Thu', value: 2780 },
  { name: 'Fri', value: 1890 },
  { name: 'Sat', value: 2390 },
  { name: 'Sun', value: 3490 },
];

export default function Analytics({ subscriptionLevel = 'free' }: { subscriptionLevel?: string }) {
  const isElite = subscriptionLevel === 'elite';

  if (!isElite) {
    return (
      <div className="h-[calc(100vh-4rem)] flex items-center justify-center p-8">
        <Card className="max-w-2xl w-full border-brand-accent/20 bg-brand-primary text-brand-bg overflow-hidden relative group">
          <div className="absolute top-0 right-0 p-12 opacity-10 group-hover:scale-110 transition-transform duration-700">
            <BarChart3 size={180} />
          </div>
          <CardContent className="p-12 flex flex-col items-center text-center space-y-6 relative z-10">
            <div className="w-20 h-20 bg-brand-accent rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-brand-accent/20">
              <Lock className="text-brand-bg" size={40} />
            </div>
            <div className="space-y-2">
              <Badge className="bg-brand-accent text-brand-bg font-bold mb-2">ELITE FEATURE</Badge>
              <h2 className="text-4xl font-bold tracking-tight">Advanced Player Analytics</h2>
              <p className="text-brand-bg/60 text-lg max-w-md mx-auto">
                Unlock deep market insights, player performance tracking, and real-time price volatility alerts across all sports.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 w-full max-w-sm pt-4">
              <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                <TrendingUp className="text-brand-accent mb-2" size={20} />
                <p className="text-xs font-bold uppercase opacity-60">Price Trends</p>
              </div>
              <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                <Activity className="text-brand-accent mb-2" size={20} />
                <p className="text-xs font-bold uppercase opacity-60">Volume Data</p>
              </div>
            </div>
            <Button nativeButton={false} render={<Link to="/subscription" />} className="h-14 px-10 bg-brand-accent text-brand-bg hover:bg-white hover:text-brand-primary font-bold text-lg rounded-xl transition-all">
              Upgrade to Elite <ArrowUpRight className="ml-2" size={20} />
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge className="bg-brand-accent text-brand-bg font-bold">ELITE ACCESS</Badge>
            <Sparkles className="text-brand-accent" size={16} />
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-brand-primary">Market Analytics</h1>
          <p className="text-brand-primary/60 mt-1">Real-time player performance and market volatility tracking.</p>
        </div>
        <div className="flex gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-primary/40" size={16} />
            <Input placeholder="Filter players..." className="pl-10 w-64 bg-white border-brand-line/10" />
          </div>
          <Button variant="outline" className="border-brand-line/10">
            <Filter className="mr-2 h-4 w-4" /> Sports
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Trend Chart */}
        <Card className="lg:col-span-2 border-brand-line/10 bg-white shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-lg font-bold">Market Volatility Index</CardTitle>
              <CardDescription>Aggregate price movement across top 500 cards</CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-green-600 bg-green-500/5 border-green-500/20">
                +4.2% Today
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="h-[350px] pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#F27D26" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#F27D26" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#14141410" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: '#14141460', fontFamily: 'JetBrains Mono' }}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: '#14141460', fontFamily: 'JetBrains Mono' }}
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

        {/* Volume Leaders */}
        <Card className="border-brand-line/10 bg-white shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-bold">Volume Leaders</CardTitle>
            <CardDescription>Highest trading activity (24h)</CardDescription>
          </CardHeader>
          <CardContent className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData.slice(0, 5)}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#14141410" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fill: '#14141460' }}
                />
                <YAxis hide />
                <Tooltip />
                <Bar dataKey="value" fill="#141414" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Player Trends Table */}
      <Card className="border-brand-line/10 bg-white shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-brand-primary/5 border-b border-brand-line/10">
                <th className="p-4 text-xs font-bold uppercase opacity-50">Player</th>
                <th className="p-4 text-xs font-bold uppercase opacity-50">Sport</th>
                <th className="p-4 text-xs font-bold uppercase opacity-50">Avg Price</th>
                <th className="p-4 text-xs font-bold uppercase opacity-50">24h Change</th>
                <th className="p-4 text-xs font-bold uppercase opacity-50">Volume</th>
                <th className="p-4 text-xs font-bold uppercase opacity-50">Action</th>
              </tr>
            </thead>
            <tbody>
              {playerTrends.map((player) => (
                <tr key={player.id} className="border-b border-brand-line/5 hover:bg-brand-primary/5 transition-colors group">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-brand-primary/10 flex items-center justify-center font-bold text-brand-primary">
                        {player.name.charAt(0)}
                      </div>
                      <span className="font-bold">{player.name}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <Badge variant="outline" className="text-[10px] font-bold uppercase tracking-wider">
                      {player.sport}
                    </Badge>
                  </td>
                  <td className="p-4 font-mono font-bold">${player.price}</td>
                  <td className="p-4">
                    <div className={cn(
                      "flex items-center gap-1 font-bold font-mono",
                      player.trend === 'up' ? "text-green-600" : "text-red-600"
                    )}>
                      {player.trend === 'up' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                      {player.change}%
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-1.5 bg-brand-primary/10 rounded-full overflow-hidden w-20">
                        <div 
                          className={cn(
                            "h-full rounded-full",
                            player.volume === 'Extreme' ? "bg-brand-accent" : "bg-brand-primary/40"
                          )} 
                          style={{ width: player.volume === 'Extreme' ? '100%' : player.volume === 'High' ? '75%' : '40%' }}
                        />
                      </div>
                      <span className="text-[10px] font-bold uppercase opacity-50">{player.volume}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                      View Comps
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
