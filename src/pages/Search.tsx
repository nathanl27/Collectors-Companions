import * as React from 'react';
import { 
  Search as SearchIcon, 
  Filter, 
  Plus, 
  TrendingUp, 
  Gavel, 
  Zap, 
  ChevronDown,
  LayoutGrid,
  List as ListIcon,
  Clock,
  DollarSign,
  X,
  ShoppingCart,
  ShoppingBag,
  Trash2
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

const sampleMarketplace = [
  { id: 'm1', name: 'Victor Wembanyama', set: '2023 Prizm Silver Prizm', number: '#1', sport: 'Basketball', price: 1250, type: 'Auction', bids: 24, timeLeft: '2h 14m', grade: 'PSA 10', img: 'https://picsum.photos/seed/basketball-card-wemby/400/600' },
  { id: 'm2', name: 'Caitlin Clark', set: '2024 Bowman University Chrome', number: '#50', sport: 'Basketball', price: 850, type: 'Buy It Now', bids: 0, timeLeft: 'Ends in 3d', grade: 'Raw', img: 'https://picsum.photos/seed/basketball-card-clark/400/600' },
  { id: 'm3', name: 'Shohei Ohtani', set: '2018 Topps Chrome Update', number: '#HMT1', sport: 'Baseball', price: 2800, type: 'Buy It Now', bids: 0, timeLeft: 'Ends in 5d', grade: 'BGS 9.5', img: 'https://picsum.photos/seed/baseball-card-ohtani/400/600' },
  { id: 'm4', name: 'Patrick Mahomes', set: '2017 Donruss Optic Rated Rookie', number: '#177', sport: 'Football', price: 3200, type: 'Auction', bids: 42, timeLeft: '45m 12s', grade: 'PSA 9', img: 'https://picsum.photos/seed/football-card-mahomes/400/600' },
  { id: 'm5', name: 'Lamine Yamal', set: '2023 Topps Chrome Sapphire', number: '#98', sport: 'Soccer', price: 450, type: 'Buy It Now', bids: 0, timeLeft: 'Ends in 1d', grade: 'Raw', img: 'https://picsum.photos/seed/soccer-card-yamal/400/600' },
  { id: 'm6', name: 'Anthony Edwards', set: '2020 Prizm Silver Prizm', number: '#248', sport: 'Basketball', price: 600, type: 'Auction', bids: 15, timeLeft: '1h 05m', grade: 'PSA 10', img: 'https://picsum.photos/seed/basketball-card-ant/400/600' },
  { id: 'm7', name: 'Connor McDavid', set: '2015 Upper Deck Young Guns', number: '#201', sport: 'Hockey', price: 3100, type: 'Buy It Now', bids: 0, timeLeft: 'Ends in 12h', grade: 'PSA 10', img: 'https://picsum.photos/seed/hockey-card-mcdavid/400/600' },
  { id: 'm8', name: 'Max Verstappen', set: '2020 Topps Chrome F1', number: '#1', sport: 'Racing', price: 150, type: 'Auction', bids: 8, timeLeft: '3h 20m', grade: 'Raw', img: 'https://picsum.photos/seed/racing-card-max/400/600' },
];

export default function CardSearch() {
  const [viewMode, setViewMode] = React.useState<'grid' | 'list'>('grid');
  const [priceRange, setPriceRange] = React.useState([0, 5000]);
  const [searchTerm, setSearchTerm] = React.useState('');
  const [activeFilters, setActiveFilters] = React.useState({
    auction: true,
    buyItNow: true,
    graded: true,
    raw: true,
  });
  const [cart, setCart] = React.useState<any[]>([]);

  const addToCart = (card: any) => {
    setCart([...cart, { ...card, cartId: Math.random().toString(36).substr(2, 9) }]);
  };

  const removeFromCart = (cartId: string) => {
    setCart(cart.filter(item => item.cartId !== cartId));
  };

  const handleBuy = async (card: any) => {
    try {
      const response = await fetch('/api/create-p2p-checkout-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cardName: card.name,
          price: card.price,
          sellerId: 'seller_123' // Placeholder
        }),
      });
      
      const session = await response.json();
      if (session.url) {
        window.location.href = session.url;
      }
    } catch (error) {
      console.error("Purchase failed:", error);
    }
  };

  const filteredResults = sampleMarketplace.filter(card => {
    const matchesSearch = card.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         card.set.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFormat = (activeFilters.auction && card.type === 'Auction') || 
                         (activeFilters.buyItNow && card.type === 'Buy It Now');
    const matchesCondition = (activeFilters.graded && card.grade !== 'Raw') || 
                            (activeFilters.raw && card.grade === 'Raw');
    const matchesPrice = card.price >= priceRange[0] && card.price <= priceRange[1];
    
    return matchesSearch && matchesFormat && matchesCondition && matchesPrice;
  });

  const MarketplaceCard = ({ card, viewMode }: { card: any, viewMode: 'grid' | 'list', key?: string }) => {
    if (viewMode === 'list') {
      return (
        <Card className="overflow-hidden border-brand-line/10 bg-white hover:shadow-md transition-all group">
          <div className="flex flex-col sm:flex-row h-full sm:h-48">
            <div className="w-full sm:w-48 aspect-[3/4] sm:aspect-square overflow-hidden relative">
              <img 
                src={card.img} 
                alt={card.name} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              {card.type === 'Auction' && (
                <div className="absolute top-2 left-2 bg-brand-accent text-brand-bg text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                  <Gavel size={10} /> AUCTION
                </div>
              )}
            </div>
            <CardContent className="flex-1 p-6 flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <h3 className="font-bold text-lg leading-tight group-hover:text-brand-accent transition-colors">{card.name}</h3>
                  <p className="text-sm text-brand-primary/60">{card.set} {card.number}</p>
                  <div className="flex gap-2 mt-2">
                    <Badge variant="outline" className="text-[10px] font-mono border-brand-line/10">{card.sport}</Badge>
                    <Badge variant="outline" className="text-[10px] font-mono border-brand-line/10 bg-brand-primary/5">{card.grade}</Badge>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-mono font-bold">${card.price.toLocaleString()}</p>
                  {card.type === 'Auction' ? (
                    <p className="text-xs font-medium opacity-50">{card.bids} bids</p>
                  ) : (
                    <p className="text-xs font-medium text-green-600">Buy It Now</p>
                  )}
                </div>
              </div>
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-brand-line/5">
                <div className="flex items-center gap-4 text-xs font-medium opacity-60">
                  <span className="flex items-center gap-1"><Clock size={14} /> {card.timeLeft}</span>
                  <span className="flex items-center gap-1"><TrendingUp size={14} className="text-green-600" /> 12 Watching</span>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="h-9 px-4 border-brand-line/10">Watch</Button>
                  <Button 
                    size="sm" 
                    className="h-9 px-6 bg-brand-primary text-brand-bg hover:bg-brand-primary/90"
                    onClick={() => handleBuy(card)}
                  >
                    {card.type === 'Auction' ? 'Place Bid' : 'Buy Now'}
                  </Button>
                  <Button 
                    size="sm" 
                    variant="secondary"
                    className="h-9 px-4 bg-brand-accent text-brand-bg hover:bg-brand-accent/90"
                    onClick={() => addToCart(card)}
                  >
                    <ShoppingCart size={14} />
                  </Button>
                </div>
              </div>
            </CardContent>
          </div>
        </Card>
      );
    }

    return (
      <Card className="overflow-hidden border-brand-line/10 bg-white hover:shadow-xl transition-all duration-500 flex flex-col group">
        <div className="aspect-[3/4] overflow-hidden relative">
          <img 
            src={card.img} 
            alt={card.name} 
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            referrerPolicy="no-referrer"
          />
          
          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {card.type === 'Auction' ? (
              <Badge className="bg-brand-accent text-brand-bg font-bold text-[10px] border-none shadow-lg">
                <Gavel size={10} className="mr-1" /> AUCTION
              </Badge>
            ) : (
              <Badge className="bg-green-600 text-white font-bold text-[10px] border-none shadow-lg">
                <Zap size={10} className="mr-1" /> BUY IT NOW
              </Badge>
            )}
            <Badge variant="secondary" className="bg-white/90 backdrop-blur-sm text-brand-primary font-mono text-[10px] border-none shadow-sm">
              {card.grade}
            </Badge>
          </div>

          {/* Time Left Overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-brand-primary/80 to-transparent text-white">
            <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider">
              <span className="flex items-center gap-1"><Clock size={12} /> {card.timeLeft}</span>
              {card.type === 'Auction' && <span>{card.bids} Bids</span>}
            </div>
          </div>
        </div>

        <CardContent className="p-4 flex-1 flex flex-col">
          <div className="mb-3">
            <h3 className="font-bold text-sm leading-tight line-clamp-2 group-hover:text-brand-accent transition-colors">{card.name}</h3>
            <p className="text-[10px] text-brand-primary/50 mt-1">{card.set} {card.number}</p>
          </div>
          
          <div className="mt-auto space-y-3">
            <div className="flex justify-between items-end">
              <div>
                <p className="text-[9px] font-bold uppercase opacity-40">{card.type === 'Auction' ? 'Current Bid' : 'Price'}</p>
                <p className="text-lg font-mono font-bold text-brand-primary">${card.price.toLocaleString()}</p>
              </div>
              <div className="text-right">
                <Badge variant="outline" className="text-[9px] py-0 h-4 border-brand-line/10 opacity-60">{card.sport}</Badge>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <Button variant="outline" className="h-8 text-[10px] border-brand-line/10 hover:bg-brand-primary/5">Watch</Button>
              <Button 
                className="h-8 text-[10px] bg-brand-primary text-brand-bg hover:bg-brand-primary/90"
                onClick={() => handleBuy(card)}
              >
                {card.type === 'Auction' ? 'Bid' : 'Buy'}
              </Button>
              <Button 
                variant="secondary"
                className="h-8 text-[10px] bg-brand-accent text-brand-bg hover:bg-brand-accent/90"
                onClick={() => addToCart(card)}
              >
                <ShoppingCart size={12} />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };

  const FilterContent = () => (
    <div className="space-y-8">
      <div>
        <h3 className="text-sm font-bold uppercase tracking-wider mb-4 flex items-center gap-2">
          <Filter size={14} /> Filters
        </h3>
        
        <div className="space-y-6">
          {/* Format Filter */}
          <div className="space-y-3">
            <Label className="text-xs font-bold opacity-50">Listing Format</Label>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="auction" 
                  checked={activeFilters.auction}
                  onCheckedChange={(checked) => setActiveFilters(prev => ({ ...prev, auction: !!checked }))}
                />
                <Label htmlFor="auction" className="text-sm cursor-pointer flex items-center gap-2">
                  <Gavel size={14} className="opacity-50" /> Auction
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="bin" 
                  checked={activeFilters.buyItNow}
                  onCheckedChange={(checked) => setActiveFilters(prev => ({ ...prev, buyItNow: !!checked }))}
                />
                <Label htmlFor="bin" className="text-sm cursor-pointer flex items-center gap-2">
                  <Zap size={14} className="opacity-50" /> Buy It Now
                </Label>
              </div>
            </div>
          </div>

          {/* Condition Filter */}
          <div className="space-y-3">
            <Label className="text-xs font-bold opacity-50">Condition</Label>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="graded" 
                  checked={activeFilters.graded}
                  onCheckedChange={(checked) => setActiveFilters(prev => ({ ...prev, graded: !!checked }))}
                />
                <Label htmlFor="graded" className="text-sm cursor-pointer">Graded Only</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="raw" 
                  checked={activeFilters.raw}
                  onCheckedChange={(checked) => setActiveFilters(prev => ({ ...prev, raw: !!checked }))}
                />
                <Label htmlFor="raw" className="text-sm cursor-pointer">Raw Only</Label>
              </div>
            </div>
          </div>

          {/* Price Range */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <Label className="text-xs font-bold opacity-50">Price Range</Label>
              <span className="text-[10px] font-mono font-bold">${priceRange[0]} - ${priceRange[1]}</span>
            </div>
            <Slider 
              defaultValue={[0, 5000]} 
              max={10000} 
              step={100}
              onValueChange={setPriceRange}
              className="py-4"
            />
          </div>

          {/* Sport Filter */}
          <div className="space-y-3">
            <Label className="text-xs font-bold opacity-50">Sport</Label>
            <div className="grid grid-cols-1 gap-1">
              {['Basketball', 'Baseball', 'Football', 'Soccer', 'Hockey', 'Racing'].map(sport => (
                <Button key={sport} variant="ghost" className="justify-start h-8 text-xs px-2 hover:bg-brand-primary/5">
                  {sport}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex h-full bg-brand-bg">
      {/* Left Sidebar Filters (Desktop) */}
      <aside className="w-72 border-r border-brand-line/10 bg-white/50 backdrop-blur-sm p-6 hidden xl:block overflow-y-auto">
        <FilterContent />
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto">
        <div className="p-8 space-y-6 max-w-7xl mx-auto">
          {/* Top Search Bar */}
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <div className="relative flex-1 w-full">
              <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-primary/40" size={18} />
              <Input 
                placeholder="Search players, sets, or cards..." 
                className="h-12 pl-12 rounded-xl border-brand-line/10 bg-white shadow-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-2 w-full md:w-auto">
              <Dialog>
                <DialogTrigger 
                  nativeButton={false}
                  render={<Button variant="outline" className="xl:hidden border-brand-line/10 h-12 px-4 rounded-xl bg-white flex-1 md:flex-none" />}
                >
                  <Filter size={18} className="mr-2" /> Filters
                </DialogTrigger>
                <DialogContent className="sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle>Filter Listings</DialogTitle>
                  </DialogHeader>
                  <div className="py-4">
                    <FilterContent />
                  </div>
                </DialogContent>
              </Dialog>

              <DropdownMenu>
                <DropdownMenuTrigger 
                  nativeButton={false}
                  render={<Button variant="outline" className="border-brand-line/10 h-12 px-4 rounded-xl bg-white flex-1 md:flex-none" />}
                >
                  Sort: Best Match <ChevronDown size={14} className="ml-2 opacity-50" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <DropdownMenuItem>Price: Low to High</DropdownMenuItem>
                  <DropdownMenuItem>Price: High to Low</DropdownMenuItem>
                  <DropdownMenuItem>Ending Soonest</DropdownMenuItem>
                  <DropdownMenuItem>Newly Listed</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <div className="hidden sm:flex border border-brand-line/10 rounded-xl overflow-hidden h-12 bg-white">
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className={cn("rounded-none h-full w-12", viewMode === 'grid' && "bg-brand-primary text-brand-bg")}
                  onClick={() => setViewMode('grid')}
                >
                  <LayoutGrid size={18} />
                </Button>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className={cn("rounded-none h-full w-12", viewMode === 'list' && "bg-brand-primary text-brand-bg")}
                  onClick={() => setViewMode('list')}
                >
                  <ListIcon size={18} />
                </Button>
              </div>
            </div>
          </div>

          {/* Active Filter Pills */}
          <div className="flex flex-wrap gap-2 items-center">
            <span className="text-xs font-bold opacity-40 uppercase mr-2">Active:</span>
            {searchTerm && (
              <Badge variant="secondary" className="bg-brand-primary/5 border border-brand-line/10 rounded-full px-3 py-1 text-[10px] font-bold">
                "{searchTerm}" <X size={10} className="ml-1 cursor-pointer" onClick={() => setSearchTerm('')} />
              </Badge>
            )}
            <Badge variant="secondary" className="bg-brand-primary/5 border border-brand-line/10 rounded-full px-3 py-1 text-[10px] font-bold">
              Basketball <X size={10} className="ml-1" />
            </Badge>
            <Badge variant="secondary" className="bg-brand-primary/5 border border-brand-line/10 rounded-full px-3 py-1 text-[10px] font-bold">
              PSA 10 <X size={10} className="ml-1" />
            </Badge>
            <Button variant="link" className="text-[10px] h-auto p-0 opacity-50 hover:opacity-100" onClick={() => {
              setSearchTerm('');
              setActiveFilters({ auction: true, buyItNow: true, graded: true, raw: true });
              setPriceRange([0, 5000]);
            }}>Clear All</Button>
          </div>

          {/* Shopping Cart / Orders Section - Moved below search */}
          <div className={cn(
            "p-6 rounded-2xl border transition-all duration-500",
            cart.length > 0 
              ? "bg-brand-accent/5 border-brand-accent/20 shadow-lg shadow-brand-accent/5" 
              : "bg-brand-primary/5 border-brand-line/10 border-dashed"
          )}>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className={cn(
                  "w-10 h-10 rounded-xl flex items-center justify-center text-brand-bg transition-colors",
                  cart.length > 0 ? "bg-brand-accent shadow-lg shadow-brand-accent/20" : "bg-brand-primary/20"
                )}>
                  <ShoppingBag size={20} />
                </div>
                <div>
                  <h2 className="text-xl font-bold tracking-tight">Orders & Shopping Cart</h2>
                  <p className="text-xs text-brand-primary/60">Manage your pending purchases and history.</p>
                </div>
              </div>
              {cart.length > 0 && (
                <Button className="bg-brand-primary text-brand-bg font-bold shadow-lg shadow-brand-primary/20">
                  Checkout All (${cart.reduce((acc, item) => acc + item.price, 0).toLocaleString()})
                </Button>
              )}
            </div>

            {cart.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {cart.map((item) => (
                  <Card key={item.cartId} className="border-brand-line/10 bg-white/80 backdrop-blur-sm overflow-hidden hover:shadow-md transition-all">
                    <CardContent className="p-3 flex gap-4">
                      <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0">
                        <img src={item.img} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-xs truncate">{item.name}</h4>
                        <p className="text-[10px] text-brand-primary/60 mb-1">{item.set}</p>
                        <div className="flex items-center justify-between">
                          <span className="font-mono font-bold text-sm text-brand-primary">${item.price.toLocaleString()}</span>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-7 w-7 text-red-600 hover:bg-red-50 rounded-full"
                            onClick={() => removeFromCart(item.cartId)}
                          >
                            <Trash2 size={12} />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center py-4">
                <p className="text-sm text-brand-primary/40 font-medium italic">Your cart is currently empty. Add cards from the results below.</p>
              </div>
            )}
          </div>

          {/* Results Count */}
          <div className="flex justify-between items-center">
            <p className="text-sm font-medium opacity-60">Showing <span className="text-brand-primary font-bold">{filteredResults.length}</span> results</p>
          </div>

          {/* Results Grid/List */}
          <div className={cn(
            viewMode === 'grid' 
              ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" 
              : "flex flex-col gap-4"
          )}>
            {filteredResults.map((card) => (
              <MarketplaceCard key={card.id} card={card} viewMode={viewMode} />
            ))}
            {filteredResults.length === 0 && (
              <div className="col-span-full py-20 text-center space-y-4">
                <div className="mx-auto w-16 h-16 bg-brand-primary/5 rounded-full flex items-center justify-center">
                  <SearchIcon className="text-brand-primary/20" size={32} />
                </div>
                <h3 className="text-lg font-bold">No cards found</h3>
                <p className="text-brand-primary/60 max-w-xs mx-auto">Try adjusting your filters or search terms to find what you're looking for.</p>
                <Button variant="outline" onClick={() => {
                  setSearchTerm('');
                  setActiveFilters({ auction: true, buyItNow: true, graded: true, raw: true });
                }}>Reset Filters</Button>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

