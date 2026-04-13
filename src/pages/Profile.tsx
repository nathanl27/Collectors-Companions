import { useState, useEffect } from 'react';
import { 
  User, 
  Camera, 
  CreditCard, 
  Wallet, 
  Save, 
  CheckCircle2, 
  Loader2,
  Lock,
  Mail,
  FileText
} from 'lucide-react';
import { auth, db } from '@/src/lib/firebase';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export default function Profile() {
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [profileData, setProfileData] = useState({
    displayName: '',
    photoURL: '',
    bio: '',
    email: '',
    role: 'user',
    subscriptionLevel: 'free',
    paymentInfo: {
      cardNumber: '',
      expiry: '',
      cvv: '',
      bankAccount: ''
    }
  });

  useEffect(() => {
    const fetchProfile = async () => {
      if (!auth.currentUser) return;
      const userRef = doc(db, 'users', auth.currentUser.uid);
      try {
        const snap = await getDoc(userRef);
        if (snap.exists()) {
          const data = snap.data();
          setProfileData({
            displayName: data.displayName || '',
            photoURL: data.photoURL || '',
            bio: data.bio || '',
            email: data.email || '',
            role: data.role || 'user',
            subscriptionLevel: data.subscriptionLevel || 'free',
            paymentInfo: data.paymentInfo || {
              cardNumber: '',
              expiry: '',
              cvv: '',
              bankAccount: ''
            }
          });
        }
      } catch (error) {
        console.error("Error fetching profile:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleSave = async () => {
    if (!auth.currentUser) return;
    setIsSaving(true);
    setSuccess(false);

    const userRef = doc(db, 'users', auth.currentUser.uid);
    try {
      await updateDoc(userRef, {
        displayName: profileData.displayName,
        photoURL: profileData.photoURL,
        bio: profileData.bio,
        paymentInfo: profileData.paymentInfo
      });
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (error) {
      console.error("Error updating profile:", error);
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="h-[calc(100vh-4rem)] flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-brand-primary" />
      </div>
    );
  }

  return (
    <div className="p-8 space-y-8 max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Profile Settings</h1>
          <p className="text-brand-primary/60">Manage your account information and payment methods.</p>
        </div>
        <Button 
          onClick={handleSave} 
          disabled={isSaving}
          className="bg-brand-primary text-brand-bg hover:bg-brand-primary/90 font-bold"
        >
          {isSaving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
          {success ? 'Saved!' : 'Save Changes'}
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left: Avatar & Bio */}
        <div className="space-y-6">
          <Card className="border-brand-line/10 overflow-hidden">
            <CardContent className="p-6 flex flex-col items-center text-center space-y-4">
              <div className="relative group">
                <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-brand-primary/10 shadow-xl">
                  <img 
                    src={profileData.photoURL || `https://api.dicebear.com/7.x/avataaars/svg?seed=${profileData.displayName}`} 
                    alt="Profile" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <button className="absolute bottom-0 right-0 p-2 bg-brand-primary text-brand-bg rounded-full shadow-lg hover:bg-brand-accent transition-colors">
                  <Camera size={16} />
                </button>
              </div>
              <div>
                <h3 className="text-xl font-bold">{profileData.displayName || 'Unnamed Collector'}</h3>
                <Badge variant="secondary" className="mt-1 bg-brand-primary/5 text-brand-primary font-mono uppercase text-[10px]">
                  {profileData.role} • {profileData.subscriptionLevel}
                </Badge>
              </div>
              <div className="w-full space-y-2">
                <Label htmlFor="bio" className="text-xs font-bold uppercase opacity-40">Bio</Label>
                <textarea 
                  id="bio"
                  className="w-full min-h-[100px] bg-brand-primary/5 border-brand-line/10 rounded-xl p-3 text-sm focus:ring-2 focus:ring-brand-accent outline-none resize-none"
                  placeholder="Tell us about your collection..."
                  value={profileData.bio}
                  onChange={(e) => setProfileData({ ...profileData, bio: e.target.value })}
                />
              </div>
            </CardContent>
          </Card>

          <Card className="border-brand-line/10 bg-brand-primary text-brand-bg">
            <CardHeader>
              <CardTitle className="text-sm font-bold uppercase tracking-wider flex items-center gap-2">
                <Lock size={14} /> Account Security
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <Mail size={18} className="opacity-40" />
                <div className="text-sm">
                  <p className="font-bold opacity-40 uppercase text-[10px]">Email Address</p>
                  <p>{profileData.email}</p>
                </div>
              </div>
              <Button variant="outline" className="w-full border-white/20 hover:bg-white/10 text-white">
                Change Password
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Right: Personal Info & Payment */}
        <div className="md:col-span-2 space-y-6">
          <Card className="border-brand-line/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User size={20} className="text-brand-accent" /> Personal Information
              </CardTitle>
              <CardDescription>Update your public profile details.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="displayName">Display Name</Label>
                  <Input 
                    id="displayName"
                    value={profileData.displayName}
                    onChange={(e) => setProfileData({ ...profileData, displayName: e.target.value })}
                    className="bg-brand-primary/5 border-brand-line/10"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="photoURL">Profile Photo URL</Label>
                  <Input 
                    id="photoURL"
                    value={profileData.photoURL}
                    onChange={(e) => setProfileData({ ...profileData, photoURL: e.target.value })}
                    placeholder="https://example.com/photo.jpg"
                    className="bg-brand-primary/5 border-brand-line/10"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-brand-line/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard size={20} className="text-brand-accent" /> Payment Methods
              </CardTitle>
              <CardDescription>Securely store your payment details for subscriptions and purchases.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="cardNumber">Credit Card Number</Label>
                  <div className="relative">
                    <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-primary/40" size={18} />
                    <Input 
                      id="cardNumber"
                      placeholder="•••• •••• •••• ••••"
                      value={profileData.paymentInfo.cardNumber}
                      onChange={(e) => setProfileData({ 
                        ...profileData, 
                        paymentInfo: { ...profileData.paymentInfo, cardNumber: e.target.value } 
                      })}
                      className="pl-10 bg-brand-primary/5 border-brand-line/10"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="expiry">Expiry Date</Label>
                    <Input 
                      id="expiry"
                      placeholder="MM/YY"
                      value={profileData.paymentInfo.expiry}
                      onChange={(e) => setProfileData({ 
                        ...profileData, 
                        paymentInfo: { ...profileData.paymentInfo, expiry: e.target.value } 
                      })}
                      className="bg-brand-primary/5 border-brand-line/10"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="cvv">CVV</Label>
                    <Input 
                      id="cvv"
                      placeholder="•••"
                      type="password"
                      value={profileData.paymentInfo.cvv}
                      onChange={(e) => setProfileData({ 
                        ...profileData, 
                        paymentInfo: { ...profileData.paymentInfo, cvv: e.target.value } 
                      })}
                      className="bg-brand-primary/5 border-brand-line/10"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="bankAccount">Bank Account / Routing Number</Label>
                  <div className="relative">
                    <Wallet className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-primary/40" size={18} />
                    <Input 
                      id="bankAccount"
                      placeholder="Account Number"
                      value={profileData.paymentInfo.bankAccount}
                      onChange={(e) => setProfileData({ 
                        ...profileData, 
                        paymentInfo: { ...profileData.paymentInfo, bankAccount: e.target.value } 
                      })}
                      className="pl-10 bg-brand-primary/5 border-brand-line/10"
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
