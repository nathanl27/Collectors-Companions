import { useState } from 'react';
import { 
  Calculator, 
  ArrowRight, 
  TrendingUp, 
  ShieldCheck, 
  AlertCircle,
  DollarSign,
  BarChart3
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';

export default function GradingCalc() {
  const [purchasePrice, setPurchasePrice] = useState<number>(100);
  const [gradingFee, setGradingFee] = useState<number>(25);
  const [expectedGrade, setExpectedGrade] = useState('PSA 10');
  const [estimatedValue, setEstimatedValue] = useState<number>(500);

  const totalCost = purchasePrice + gradingFee;
  const potentialProfit = estimatedValue - totalCost;
  const roi = (potentialProfit / totalCost) * 100;

  return (
    <div className="p-8 space-y-8 max-w-5xl mx-auto">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Grading ROI Calculator</h1>
        <p className="text-brand-primary/60">Estimate your potential return on investment before sending cards to PSA, BGS, or SGC.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Inputs */}
        <Card className="border-brand-line/10 bg-white">
          <CardHeader>
            <CardTitle className="text-lg font-bold">Card Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase opacity-50">Purchase Price ($)</label>
              <Input 
                type="number" 
                value={purchasePrice} 
                onChange={(e) => setPurchasePrice(Number(e.target.value))}
                className="font-mono"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase opacity-50">Grading Company & Service</label>
              <Select defaultValue="psa-bulk">
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select service" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="psa-bulk">PSA Bulk ($25)</SelectItem>
                  <SelectItem value="psa-value">PSA Value ($40)</SelectItem>
                  <SelectItem value="bgs-standard">BGS Standard ($35)</SelectItem>
                  <SelectItem value="sgc-standard">SGC Standard ($15)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase opacity-50">Grading Fee + Shipping ($)</label>
              <Input 
                type="number" 
                value={gradingFee} 
                onChange={(e) => setGradingFee(Number(e.target.value))}
                className="font-mono"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase opacity-50">Expected Grade</label>
              <Select value={expectedGrade} onValueChange={setExpectedGrade}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select grade" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="PSA 10">PSA 10 / BGS 10</SelectItem>
                  <SelectItem value="PSA 9">PSA 9 / BGS 9.5</SelectItem>
                  <SelectItem value="PSA 8">PSA 8 / BGS 9</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase opacity-50">Estimated Market Value (Graded) ($)</label>
              <Input 
                type="number" 
                value={estimatedValue} 
                onChange={(e) => setEstimatedValue(Number(e.target.value))}
                className="font-mono"
              />
              <p className="text-[10px] text-brand-primary/40 italic">Tip: Check recent eBay sold listings for {expectedGrade} comps.</p>
            </div>
          </CardContent>
        </Card>

        {/* Results */}
        <div className="space-y-6">
          <Card className="border-brand-line/10 bg-brand-primary text-brand-bg overflow-hidden relative">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Calculator size={120} />
            </div>
            <CardContent className="p-8 space-y-6 relative z-10">
              <div>
                <p className="text-xs font-bold uppercase opacity-60 mb-1">Potential Profit</p>
                <p className="text-5xl font-bold tracking-tighter">${potentialProfit.toLocaleString()}</p>
              </div>
              
              <div className="grid grid-cols-2 gap-4 pt-6 border-t border-brand-bg/10">
                <div>
                  <p className="text-[10px] font-bold uppercase opacity-60">Total Investment</p>
                  <p className="text-xl font-mono font-bold">${totalCost}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase opacity-60">Estimated ROI</p>
                  <p className={`text-xl font-mono font-bold ${roi >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                    {roi.toFixed(1)}%
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-brand-line/10 bg-white/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-sm font-bold flex items-center gap-2">
                <ShieldCheck className="text-green-600" size={18} /> Risk Assessment
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="mt-1 p-1 bg-green-500/10 rounded">
                  <TrendingUp size={14} className="text-green-600" />
                </div>
                <p className="text-xs text-brand-primary/70">
                  <span className="font-bold text-brand-primary">High Upside:</span> If this card hits a {expectedGrade}, you're looking at a {roi.toFixed(0)}% return.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1 p-1 bg-amber-500/10 rounded">
                  <AlertCircle size={14} className="text-amber-600" />
                </div>
                <p className="text-xs text-brand-primary/70">
                  <span className="font-bold text-brand-primary">Break-even Grade:</span> You need at least a PSA 8 to cover your costs.
                </p>
              </div>
              <Button variant="outline" className="w-full text-xs border-brand-line/10">
                View Grading Standards Guide
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
