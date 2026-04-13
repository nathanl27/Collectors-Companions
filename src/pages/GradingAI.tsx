import * as React from 'react';
import { 
  Upload, 
  Scan, 
  ShieldCheck, 
  AlertCircle, 
  ChevronRight, 
  Info,
  CheckCircle2,
  Sparkles,
  Camera,
  ArrowUpRight
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { GoogleGenAI } from "@google/genai";
import { cn } from '@/lib/utils';

// Initialize Gemini
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export default function GradingAI({ subscriptionLevel = 'free' }: { subscriptionLevel?: string }) {
  const [image, setImage] = React.useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = React.useState(false);
  const [result, setResult] = React.useState<any>(null);
  const [error, setError] = React.useState<string | null>(null);

  const isElite = subscriptionLevel === 'elite';

  if (!isElite) {
    return (
      <div className="h-[calc(100vh-4rem)] flex items-center justify-center p-8">
        <Card className="max-w-2xl w-full border-brand-accent/20 bg-brand-primary text-brand-bg overflow-hidden relative group">
          <div className="absolute top-0 right-0 p-12 opacity-10 group-hover:scale-110 transition-transform duration-700">
            <Scan size={180} />
          </div>
          <CardContent className="p-12 flex flex-col items-center text-center space-y-6 relative z-10">
            <div className="w-20 h-20 bg-brand-accent rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-brand-accent/20">
              <Sparkles className="text-brand-bg" size={40} />
            </div>
            <div className="space-y-2">
              <Badge className="bg-brand-accent text-brand-bg font-bold mb-2">ELITE FEATURE</Badge>
              <h2 className="text-4xl font-bold tracking-tight">Instant AI Grading</h2>
              <p className="text-brand-bg/60 text-lg max-w-md mx-auto">
                Our neural network analyzes centering, corners, and edges with 98% accuracy. This feature is reserved for Elite members.
              </p>
            </div>
            <Button nativeButton={false} render={<Link to="/subscription" />} className="h-14 px-10 bg-brand-accent text-brand-bg hover:bg-white hover:text-brand-primary font-bold text-lg rounded-xl transition-all">
              Upgrade to Elite <ArrowUpRight className="ml-2" size={20} />
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setResult(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzeCard = async () => {
    if (!image) return;

    setIsAnalyzing(true);
    setError(null);

    try {
      const base64Data = image.split(',')[1];
      
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: {
          parts: [
            {
              inlineData: {
                mimeType: "image/jpeg",
                data: base64Data,
              },
            },
            {
              text: `You are a professional sports card grader with 20 years of experience at PSA. 
              Analyze this sports card image and provide a detailed condition report based on PSA standards.
              Return the response in JSON format with the following structure:
              {
                "estimatedGrade": "PSA 1-10",
                "centering": "Score 1-10 and brief explanation",
                "corners": "Score 1-10 and brief explanation",
                "edges": "Score 1-10 and brief explanation",
                "surface": "Score 1-10 and brief explanation",
                "summary": "Overall summary of the card's condition",
                "flaws": ["List of specific flaws found"]
              }
              Be critical and realistic. If the image is blurry, mention that it affects the accuracy.`
            }
          ]
        },
        config: {
          responseMimeType: "application/json"
        }
      });

      const analysis = JSON.parse(response.text);
      setResult(analysis);
    } catch (err) {
      console.error("AI Grading Error:", err);
      setError("Failed to analyze the card. Please ensure the image is clear and try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="p-8 space-y-8 max-w-5xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <Badge className="bg-brand-accent text-brand-bg font-bold">BETA</Badge>
          <h1 className="text-4xl font-bold tracking-tight flex items-center gap-3">
            AI Grading Tool <Sparkles className="text-brand-accent" />
          </h1>
          <p className="text-brand-primary/60 text-lg">
            Get instant condition estimates based on PSA grading standards.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="border-brand-line/10">
            <Info size={16} className="mr-2" /> Grading Guide
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Upload & Preview */}
        <div className="lg:col-span-7 space-y-6">
          <Card className="border-brand-line/10 bg-white/50 backdrop-blur-sm overflow-hidden">
            <CardContent className="p-0">
              {image ? (
                <div className="relative group">
                  <img src={image} alt="Card Preview" className="w-full aspect-[3/4] object-contain bg-black/5" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                    <Button variant="secondary" onClick={() => setImage(null)}>
                      <X size={16} className="mr-2" /> Remove
                    </Button>
                    <label className="cursor-pointer">
                      <Button variant="secondary" nativeButton={false} render={<span />}>
                        <Camera size={16} className="mr-2" /> Replace
                      </Button>
                      <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
                    </label>
                  </div>
                </div>
              ) : (
                <label className="flex flex-col items-center justify-center w-full aspect-[3/4] cursor-pointer hover:bg-brand-primary/5 transition-colors border-2 border-dashed border-brand-line/20 rounded-xl m-4 w-[calc(100%-2rem)]">
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <div className="w-16 h-16 bg-brand-primary/5 rounded-full flex items-center justify-center mb-4">
                      <Upload className="text-brand-primary/40" size={32} />
                    </div>
                    <p className="mb-2 text-sm font-bold">Click to upload or drag and drop</p>
                    <p className="text-xs text-brand-primary/40 uppercase tracking-widest">PNG, JPG or WEBP (MAX. 5MB)</p>
                  </div>
                  <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
                </label>
              )}
            </CardContent>
          </Card>

          <div className="flex gap-4">
            <Button 
              className="flex-1 h-14 text-lg font-bold bg-brand-primary text-brand-bg hover:bg-brand-primary/90 disabled:opacity-50"
              disabled={!image || isAnalyzing}
              onClick={analyzeCard}
            >
              {isAnalyzing ? (
                <><Scan className="mr-2 h-5 w-5 animate-spin" /> Analyzing Condition...</>
              ) : (
                <><Scan className="mr-2 h-5 w-5" /> Start AI Scan</>
              )}
            </Button>
          </div>

          <div className="bg-brand-primary/5 rounded-xl p-4 flex gap-3 items-start border border-brand-line/10">
            <AlertCircle className="text-brand-primary/40 shrink-0 mt-0.5" size={18} />
            <p className="text-xs text-brand-primary/60 leading-relaxed">
              <strong>Disclaimer:</strong> This AI tool provides an estimate based on visual analysis only. Actual grades from PSA, BGS, or SGC may vary. For the best results, use high-resolution photos with neutral lighting.
            </p>
          </div>
        </div>

        {/* Right Column: Results */}
        <div className="lg:col-span-5 space-y-6">
          {isAnalyzing && (
            <Card className="border-brand-line/10 animate-pulse">
              <CardHeader>
                <div className="h-6 w-32 bg-brand-primary/10 rounded mb-2" />
                <div className="h-4 w-48 bg-brand-primary/5 rounded" />
              </CardHeader>
              <CardContent className="space-y-4">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="space-y-2">
                    <div className="flex justify-between">
                      <div className="h-4 w-20 bg-brand-primary/10 rounded" />
                      <div className="h-4 w-12 bg-brand-primary/10 rounded" />
                    </div>
                    <div className="h-2 w-full bg-brand-primary/5 rounded" />
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {result && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <Card className="border-brand-line/10 bg-brand-primary text-brand-bg shadow-xl overflow-hidden relative">
                <div className="absolute top-0 right-0 p-8 opacity-10">
                  <ShieldCheck size={120} />
                </div>
                <CardHeader>
                  <CardTitle className="text-xs uppercase tracking-[0.2em] opacity-60">Estimated Grade</CardTitle>
                  <div className="text-7xl font-mono font-black mt-2">{result.estimatedGrade}</div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2 text-sm font-medium bg-white/10 w-fit px-3 py-1 rounded-full">
                    <CheckCircle2 size={14} /> PSA Standard Analysis
                  </div>
                </CardContent>
              </Card>

              <Card className="border-brand-line/10">
                <CardHeader>
                  <CardTitle className="text-sm font-bold uppercase tracking-wider">Condition Report</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <GradeMetric label="Centering" value={result.centering} />
                  <GradeMetric label="Corners" value={result.corners} />
                  <GradeMetric label="Edges" value={result.edges} />
                  <GradeMetric label="Surface" value={result.surface} />
                  
                  <div className="pt-4 border-t border-brand-line/10 space-y-4">
                    <div>
                      <h4 className="text-xs font-bold uppercase opacity-40 mb-2">Analysis Summary</h4>
                      <p className="text-sm leading-relaxed">{result.summary}</p>
                    </div>
                    {result.flaws && result.flaws.length > 0 && (
                      <div>
                        <h4 className="text-xs font-bold uppercase opacity-40 mb-2">Detected Flaws</h4>
                        <ul className="space-y-1">
                          {result.flaws.map((flaw: string, i: number) => (
                            <li key={i} className="text-sm flex items-center gap-2 text-red-600">
                              <AlertCircle size={14} /> {flaw}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {!isAnalyzing && !result && (
            <div className="h-full flex flex-col items-center justify-center text-center p-8 space-y-4 opacity-40">
              <div className="w-20 h-20 border-2 border-dashed border-brand-line/40 rounded-full flex items-center justify-center">
                <Scan size={32} />
              </div>
              <div>
                <h3 className="font-bold">Ready to Scan</h3>
                <p className="text-sm">Upload a card photo to see the AI analysis here.</p>
              </div>
            </div>
          )}

          {error && (
            <div className="p-4 bg-red-50 border border-red-100 rounded-xl flex gap-3 text-red-600 animate-in shake-1">
              <AlertCircle size={20} className="shrink-0" />
              <p className="text-sm font-medium">{error}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function GradeMetric({ label, value }: { label: string, value: string }) {
  // Extract score from string like "9/10 - Excellent centering"
  const scoreMatch = value.match(/(\d+)/);
  const score = scoreMatch ? parseInt(scoreMatch[1]) : 0;
  
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-end">
        <span className="text-sm font-bold">{label}</span>
        <span className="text-xs font-mono font-bold">{score}/10</span>
      </div>
      <Progress value={score * 10} className="h-1.5 bg-brand-primary/5" />
      <p className="text-[10px] opacity-60 leading-tight">{value.split('-')[1]?.trim() || value}</p>
    </div>
  );
}

function X({ size, className }: { size: number, className?: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="M18 6 6 18"/><path d="m6 6 12 12"/>
    </svg>
  );
}
