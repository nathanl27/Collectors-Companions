import { Tag, ExternalLink, Clock, AlertCircle, ArrowUpRight, ShoppingCart, Lock, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';

const deals = [
  { 
    id: 1, 
    name: '2023 Victor Wembanyama Prizm Base', 
    price: 850, 
    market: 1200, 
    source: 'eBay', 
    timeLeft: '14m 22s', 
    type: 'Auction',
    img: 'https://picsum.photos/seed/basketball-card-wemby/200/300',
    priority: true
  },
  { 
    id: 2, 
    name: '2020 Anthony Edwards Optic Holo', 
    price: 320, 
    market: 450, 
    source: 'COMC', 
    timeLeft: 'Buy It Now', 
    type: 'Fixed',
    img: 'https://picsum.photos/seed/basketball-card-ant/200/300',
    priority: false
  },
  { 
    id: 3, 
    name: '2018 Shohei Ohtani Topps Chrome RC', 
    price: 2100, 
    market: 2800, 
    source: 'eBay', 
    timeLeft: '2h 45m', 
    type: 'Auction',
    img: 'https://picsum.photos/seed/baseball-card-ohtani/200/300',
    priority: true
  },
  { 
    id: 4, 
    name: '2024 Caitlin Clark Bowman Chrome', 
    price: 600, 
    market: 850, 
    source: 'Mercari', 
    timeLeft: 'Buy It Now', 
    type: 'Fixed',
    img: 'https://picsum.photos/seed/basketball-card-clark/200/300',
    priority: false
  },
];

export default function Deals({ subscriptionLevel = 'free' }: { subscriptionLevel?: string }) {
  const isProOrElite = subscriptionLevel === 'pro' || subscriptionLevel === 'elite';

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Deal Finder</h1>
          <p className="text-brand-primary/60">Live listings identified as undervalued based on current market data.</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1 bg-brand-accent/10 border border-brand-accent/20 rounded-full">
          <div className="w-2 h-2 bg-brand-accent rounded-full animate-pulse" />
          <span className="text-xs font-bold text-brand-accent uppercase tracking-wider">Live Scanning</span>
        </div>
      </div>

      <Tabs defaultValue="all" className="w-full">
        <TabsList className="bg-brand-primary/5 border border-brand-line/10">
          <TabsTrigger value="all">All Deals</TabsTrigger>
          <TabsTrigger value="auctions">Auctions Ending Soon</TabsTrigger>
          <TabsTrigger value="undervalued">Deep Value</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {deals.map((deal) => {
              const isLocked = deal.priority && !isProOrElite;
              
              return (
                <Card key={deal.id} className={cn(
                  "overflow-hidden border-brand-line/10 bg-white group hover:shadow-xl transition-all duration-300 flex flex-col relative",
                  isLocked && "opacity-80"
                )}>
                  {deal.priority && (
                    <Badge className="absolute top-3 right-3 z-10 bg-brand-accent text-brand-bg font-bold text-[10px]">
                      PRIORITY
                    </Badge>
                  )}
                  
                  <div className="aspect-[3/4] overflow-hidden relative">
                    <img 
                      src={deal.img} 
                      alt={deal.name} 
                      className={cn(
                        "w-full h-full object-cover group-hover:scale-105 transition-transform duration-500",
                        isLocked && "blur-sm grayscale"
                      )}
                      referrerPolicy="no-referrer"
                    />
                    
                    {isLocked ? (
                      <div className="absolute inset-0 bg-brand-primary/40 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center text-brand-bg">
                        <Lock size={32} className="mb-2" />
                        <p className="text-xs font-bold uppercase tracking-widest mb-1">Priority Deal</p>
                        <p className="text-[10px] opacity-80 mb-4">Upgrade to Pro to unlock real-time priority deals.</p>
                        <Button nativeButton={false} render={<Link to="/subscription" />} size="sm" className="h-8 bg-brand-accent text-brand-bg hover:bg-white hover:text-brand-primary text-[10px] font-bold">
                          Upgrade Now
                        </Button>
                      </div>
                    ) : (
                      <>
                        <Badge className="absolute top-3 left-3 bg-brand-accent text-brand-bg font-mono">
                          {Math.round(((deal.market - deal.price) / deal.market) * 100)}% OFF
                        </Badge>
                        <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent text-white">
                          <div className="flex items-center gap-2 text-[10px] font-bold uppercase">
                            <Clock size={12} />
                            {deal.timeLeft}
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                  
                  <CardContent className="p-4 flex-1 flex flex-col">
                    <div className="mb-3">
                      <h3 className="font-bold text-sm leading-tight line-clamp-2 mb-1">{deal.name}</h3>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-[10px] py-0 h-4 border-brand-line/10 opacity-60">{deal.source}</Badge>
                        <Badge variant="outline" className="text-[10px] py-0 h-4 border-brand-line/10 opacity-60">{deal.type}</Badge>
                      </div>
                    </div>
                    
                    <div className="mt-auto space-y-3">
                      <div className="flex justify-between items-end">
                        <div>
                          <p className="text-[10px] font-bold uppercase opacity-40">Current Price</p>
                          <p className="text-xl font-mono font-bold text-brand-primary">
                            {isLocked ? "$???" : `$${deal.price}`}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-[10px] font-bold uppercase opacity-40">Market Value</p>
                          <p className="text-sm font-mono font-bold opacity-60 line-through">
                            {isLocked ? "$???" : `$${deal.market}`}
                          </p>
                        </div>
                      </div>
                      <Button 
                        disabled={isLocked}
                        className="w-full bg-brand-primary text-brand-bg hover:bg-brand-primary/90 text-xs h-9"
                      >
                        {isLocked ? "Locked" : "View Listing"} <ExternalLink size={12} className="ml-2" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>
      </Tabs>

      {!isProOrElite && (
        <Card className="border-brand-line/10 bg-brand-primary/5 border-dashed">
          <CardContent className="p-12 flex flex-col items-center text-center space-y-4">
            <div className="p-4 bg-white rounded-full shadow-sm">
              <Sparkles size={32} className="text-brand-accent" />
            </div>
            <div className="max-w-md">
              <h3 className="text-xl font-bold">Unlock Priority Deals</h3>
              <p className="text-sm text-brand-primary/60 mt-2">
                Pro members get instant access to the best deals before anyone else. Don't miss out on undervalued cards.
              </p>
            </div>
            <Button nativeButton={false} render={<Link to="/subscription" />} className="bg-brand-primary text-brand-bg">
              Upgrade to Pro
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
