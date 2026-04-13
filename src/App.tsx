import { createContext, useContext, useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Library, 
  Search, 
  TrendingUp, 
  Tag, 
  Calculator, 
  Settings,
  Menu,
  X,
  User,
  LogOut,
  Scan,
  CreditCard
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';

import Dashboard from '@/src/pages/Dashboard';
import Collection from '@/src/pages/Collection';
import CardSearch from '@/src/pages/Search';
import Deals from '@/src/pages/Deals';
import GradingAI from '@/src/pages/GradingAI';
import Subscription from '@/src/pages/Subscription';
import Analytics from '@/src/pages/Analytics';
import GradingCalc from '@/src/pages/GradingCalc';
import Profile from '@/src/pages/Profile';

import Auth from '@/src/components/Auth';
import { ErrorBoundary } from '@/src/components/ErrorBoundary';
import { auth, db, handleFirestoreError, OperationType } from '@/src/lib/firebase';
import { 
  onAuthStateChanged, 
  signInWithPopup, 
  GoogleAuthProvider, 
  signOut,
  User as FirebaseUser
} from 'firebase/auth';
import { 
  doc, 
  setDoc, 
  getDoc, 
  serverTimestamp,
  getDocFromServer
} from 'firebase/firestore';

const navItems = [
  { name: 'Dashboard', path: '/', icon: LayoutDashboard },
  { name: 'My Collection', path: '/collection', icon: Library },
  { name: 'Card Search', path: '/search', icon: Search },
  { name: 'Market Analytics', path: '/analytics', icon: TrendingUp },
  { name: 'Deal Finder', path: '/deals', icon: Tag },
  { name: 'AI Grading', path: '/grading', icon: Scan },
  { name: 'Grading Calc', path: '/calculator', icon: Calculator },
  { name: 'Subscription', path: '/subscription', icon: CreditCard },
];

export default function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [isAuthReady, setIsAuthReady] = useState(false);
  const [subscriptionLevel, setSubscriptionLevel] = useState('free');

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        // Ensure user document exists in Firestore
        const userRef = doc(db, 'users', user.uid);
        try {
          const userSnap = await getDoc(userRef);
          if (!userSnap.exists()) {
            await setDoc(userRef, {
              uid: user.uid,
              email: user.email,
              displayName: user.displayName,
              photoURL: user.photoURL,
              role: 'user',
              subscriptionLevel: 'free',
              createdAt: serverTimestamp()
            });
          } else {
            setSubscriptionLevel(userSnap.data().subscriptionLevel || 'free');
          }
        } catch (error) {
          console.error("Error setting up user profile:", error);
        }
      }
      setUser(user);
      setIsAuthReady(true);
    });

    // Test connection
    const testConnection = async () => {
      try {
        await getDocFromServer(doc(db, 'test', 'connection'));
      } catch (error: any) {
        if (error.message?.includes('the client is offline')) {
          console.error("Please check your Firebase configuration.");
        }
      }
    };
    testConnection();

    return () => unsubscribe();
  }, []);

  const handleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  if (!isAuthReady) {
    return (
      <div className="h-screen flex items-center justify-center bg-brand-bg">
        <div className="w-8 h-8 border-4 border-brand-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) {
    return <Auth />;
  }

  return (
    <ErrorBoundary>
      <Router>
        <div className="flex min-h-screen bg-brand-bg text-brand-primary">
          {/* Sidebar */}
          <motion.aside 
            initial={false}
            animate={{ width: isSidebarOpen ? 260 : 80 }}
            className="sticky top-0 h-screen flex flex-col border-r border-brand-line/20 bg-white/50 backdrop-blur-sm z-20"
          >
            <div className="flex h-16 items-center px-6 border-b border-brand-line/10">
              <Link to="/" className="flex items-center gap-3">
                <div className="w-8 h-8 bg-brand-primary rounded flex items-center justify-center text-brand-bg font-bold">C</div>
                {isSidebarOpen && <span className="font-bold tracking-tight text-lg">COLLECTORS</span>}
              </Link>
            </div>

            <div className="flex-1 overflow-y-auto px-3 py-4">
              <nav className="space-y-1">
                {navItems.map((item) => (
                  <NavLink key={item.path} item={item} collapsed={!isSidebarOpen} />
                ))}
              </nav>
            </div>

            <div className="p-4 border-t border-brand-line/10">
              <button 
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="flex w-full items-center gap-3 px-3 py-2 rounded-md hover:bg-brand-primary/5 transition-colors"
              >
                {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
                {isSidebarOpen && <span className="text-sm font-medium">Collapse</span>}
              </button>
            </div>
          </motion.aside>

          {/* Main Content */}
          <main className="flex-1 flex flex-col min-w-0">
            {/* Header */}
            <header className="sticky top-0 h-16 border-b border-brand-line/10 bg-white/30 backdrop-blur-md flex items-center justify-between px-8 z-30">
              <div className="flex items-center gap-4 flex-1 max-w-xl">
                <div className="relative w-full">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-primary/40" size={18} />
                  <input 
                    type="text" 
                    placeholder="Search players, sets, or cards..." 
                    className="w-full bg-brand-primary/5 border-none rounded-full py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-brand-accent transition-all"
                  />
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Button variant="ghost" size="icon">
                  <TrendingUp size={20} />
                </Button>
                <div className="h-8 w-px bg-brand-line/10 mx-2" />
                <DropdownMenu>
                  <DropdownMenuTrigger className="rounded-full outline-none focus-visible:ring-2 focus-visible:ring-brand-accent">
                    <Avatar className="h-8 w-8 border border-brand-line/20 cursor-pointer hover:opacity-80 transition-opacity">
                      <AvatarImage src={user.photoURL || undefined} />
                      <AvatarFallback>{user.displayName?.charAt(0) || 'U'}</AvatarFallback>
                    </Avatar>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuLabel>My Account</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem render={<Link to="/profile" className="flex items-center" />}>
                      <User className="mr-2 h-4 w-4" /> Profile Settings
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="text-red-600" onClick={handleLogout}>
                      <LogOut className="mr-2 h-4 w-4" /> Log out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </header>

            {/* Page Content */}
            <div className="flex-1">
              <AnimatePresence mode="wait">
                <Routes>
                  <Route path="/" element={<Dashboard subscriptionLevel={subscriptionLevel} setSubscriptionLevel={setSubscriptionLevel} />} />
                  <Route path="/collection" element={<Collection subscriptionLevel={subscriptionLevel} />} />
                  <Route path="/search" element={<CardSearch />} />
                  <Route path="/analytics" element={<Analytics subscriptionLevel={subscriptionLevel} />} />
                  <Route path="/deals" element={<Deals subscriptionLevel={subscriptionLevel} />} />
                  <Route path="/grading" element={<GradingAI subscriptionLevel={subscriptionLevel} />} />
                  <Route path="/calculator" element={<GradingCalc />} />
                  <Route path="/subscription" element={<Subscription currentLevel={subscriptionLevel} onUpgrade={setSubscriptionLevel} />} />
                  <Route path="/profile" element={<Profile />} />
                </Routes>
              </AnimatePresence>
            </div>
          </main>
        </div>
      </Router>
    </ErrorBoundary>
  );
}

function NavLink({ item, collapsed }: { item: typeof navItems[0], collapsed: boolean, key?: string }) {
  const location = useLocation();
  const isActive = location.pathname === item.path;

  return (
    <Link 
      to={item.path}
      className={cn(
        "flex items-center gap-3 px-3 py-2.5 rounded-md transition-all group relative",
        isActive 
          ? "bg-brand-primary text-brand-bg shadow-lg shadow-brand-primary/20" 
          : "hover:bg-brand-primary/5 text-brand-primary/70 hover:text-brand-primary"
      )}
    >
      <item.icon size={20} className={cn(isActive ? "text-brand-accent" : "text-brand-primary/50 group-hover:text-brand-primary")} />
      {!collapsed && (
        <span className="text-sm font-medium tracking-tight whitespace-nowrap">
          {item.name}
        </span>
      )}
      {isActive && collapsed && (
        <div className="absolute left-0 w-1 h-6 bg-brand-accent rounded-r-full" />
      )}
    </Link>
  );
}
