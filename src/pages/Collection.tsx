import { useState } from 'react';
import { 
  Search, 
  Filter, 
  ArrowUpDown, 
  MoreHorizontal, 
  Plus,
  ExternalLink,
  Trash2,
  Edit,
  Lock,
  Sparkles,
  ArrowUpRight
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { Card, CardContent } from '@/components/ui/card';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from '@/components/ui/dialog';

const initialCards = [
  { id: '1', name: 'LeBron James', set: '2003 Topps Chrome', year: 2003, sport: 'Basketball', grade: 'PSA 10', cost: 5000, value: 12500, date: '2023-01-15' },
  { id: '2', name: 'Mike Trout', set: '2011 Topps Update', year: 2011, sport: 'Baseball', grade: 'PSA 9', cost: 1200, value: 1800, date: '2023-02-20' },
  { id: '3', name: 'Patrick Mahomes', set: '2017 Prizm', year: 2017, sport: 'Football', grade: 'BGS 9.5', cost: 3500, value: 4200, date: '2023-03-10' },
  { id: '4', name: 'Connor McDavid', set: '2015 Young Guns', year: 2015, sport: 'Hockey', grade: 'PSA 10', cost: 2000, value: 3100, date: '2023-04-05' },
  { id: '5', name: 'Lionel Messi', set: '2004 Panini Mega Cracks', year: 2004, sport: 'Soccer', grade: 'Raw', cost: 800, value: 1500, date: '2023-05-12' },
  { id: '6', name: 'Lewis Hamilton', set: '2020 Topps Chrome F1', year: 2020, sport: 'Racing', grade: 'PSA 10', cost: 400, value: 650, date: '2023-06-18' },
];

export default function Collection({ subscriptionLevel = 'free' }: { subscriptionLevel?: string }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [cards, setCards] = useState(initialCards);

  const isProOrElite = subscriptionLevel === 'pro' || subscriptionLevel === 'elite';

  if (!isProOrElite) {
    return (
      <div className="h-[calc(100vh-4rem)] flex items-center justify-center p-8">
        <Card className="max-w-2xl w-full border-brand-accent/20 bg-brand-primary text-brand-bg overflow-hidden relative group">
          <div className="absolute top-0 right-0 p-12 opacity-10 group-hover:scale-110 transition-transform duration-700">
            <Plus size={180} />
          </div>
          <CardContent className="p-12 flex flex-col items-center text-center space-y-6 relative z-10">
            <div className="w-20 h-20 bg-brand-accent rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-brand-accent/20">
              <Lock className="text-brand-bg" size={40} />
            </div>
            <div className="space-y-2">
              <Badge className="bg-brand-accent text-brand-bg font-bold mb-2">PRO FEATURE</Badge>
              <h2 className="text-4xl font-bold tracking-tight">My Collection</h2>
              <p className="text-brand-bg/60 text-lg max-w-md mx-auto">
                Track your personal card inventory, monitor value growth, and manage your portfolio. This feature is available for Pro and Elite members.
              </p>
            </div>
            <Button nativeButton={false} render={<Link to="/subscription" />} className="h-14 px-10 bg-brand-accent text-brand-bg hover:bg-white hover:text-brand-primary font-bold text-lg rounded-xl transition-all">
              Upgrade to Pro <ArrowUpRight className="ml-2" size={20} />
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const filteredCards = cards.filter(card => 
    card.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    card.set.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-8 space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">My Collection</h1>
          <p className="text-brand-primary/60">Manage and track your personal card inventory.</p>
        </div>
        <Dialog>
          <DialogTrigger 
            nativeButton={false}
            render={<Button className="bg-brand-primary text-brand-bg hover:bg-brand-primary/90" />}
          >
            <Plus className="mr-2 h-4 w-4" /> Add Card
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Add New Card</DialogTitle>
              <DialogDescription>
                Enter the details of the card you want to add to your collection.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              {/* Form fields would go here */}
              <p className="text-sm text-brand-primary/60 italic">Form implementation coming soon...</p>
            </div>
            <Button type="submit">Save Card</Button>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-primary/40" size={18} />
          <Input 
            placeholder="Search your collection..." 
            className="pl-10 bg-white/50 border-brand-line/10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Button variant="outline" className="border-brand-line/10">
          <Filter className="mr-2 h-4 w-4" /> Filters
        </Button>
      </div>

      <div className="rounded-xl border border-brand-line/10 bg-white/50 backdrop-blur-sm overflow-hidden">
        <Table>
          <TableHeader className="bg-brand-primary/5">
            <TableRow>
              <TableHead className="col-header">Card Details</TableHead>
              <TableHead className="col-header">Sport</TableHead>
              <TableHead className="col-header">Grade</TableHead>
              <TableHead className="col-header text-right">Cost</TableHead>
              <TableHead className="col-header text-right">Value</TableHead>
              <TableHead className="col-header text-right">P/L</TableHead>
              <TableHead className="w-[50px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredCards.map((card) => (
              <TableRow key={card.id} className="data-row group">
                <TableCell>
                  <div className="flex flex-col">
                    <span className="font-bold text-sm">{card.name}</span>
                    <span className="text-xs opacity-60">{card.year} {card.set}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="secondary" className="text-[10px] uppercase font-mono bg-brand-primary/5">
                    {card.sport}
                  </Badge>
                </TableCell>
                <TableCell>
                  <span className="font-mono text-xs font-bold">{card.grade}</span>
                </TableCell>
                <TableCell className="text-right data-value">
                  ${card.cost.toLocaleString()}
                </TableCell>
                <TableCell className="text-right data-value font-bold">
                  ${card.value.toLocaleString()}
                </TableCell>
                <TableCell className="text-right">
                  <span className={`font-mono text-xs font-bold ${card.value >= card.cost ? 'text-green-600' : 'text-red-600'}`}>
                    {card.value >= card.cost ? '+' : ''}
                    {(((card.value - card.cost) / card.cost) * 100).toFixed(1)}%
                  </span>
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger 
                      nativeButton={false}
                      render={<Button variant="ghost" size="icon" className="h-8 w-8" />}
                    >
                      <MoreHorizontal size={16} />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Actions</DropdownMenuLabel>
                      <DropdownMenuItem>
                        <Edit className="mr-2 h-4 w-4" /> Edit Details
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <ExternalLink className="mr-2 h-4 w-4" /> View Market
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="text-red-600">
                        <Trash2 className="mr-2 h-4 w-4" /> Remove
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
