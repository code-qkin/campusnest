"use client";

import { useState } from "react";
import { signInWithPopup, GoogleAuthProvider, signInWithEmailAndPassword, createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/src/lib/firebase";
import { useRouter } from "next/navigation";
import { ArrowLeft, Loader2, Mail, Lock, Chrome } from "lucide-react";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false); 
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // Handle Google Login
  const handleGoogleLogin = async () => {
    setLoading(true);
    setError("");
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
      router.push("/dashboard"); // Redirect after login
    } catch (err: any) {
      setError("Google sign-in failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  // Handle Email Login/Signup
  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      if (isSignUp) {
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      router.push("/dashboard");
    } catch (err: any) {
      // Simple error handling
      if (err.code === 'auth/invalid-credential') setError("Wrong email or password.");
      else if (err.code === 'auth/email-already-in-use') setError("Email already taken.");
      else if (err.code === 'auth/weak-password') setError("Password must be 6+ chars.");
      else setError("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#EAEAEA] font-sans flex flex-col md:flex-row">
      
      {/* --- LEFT SIDE: IMAGE / VIBE --- */}
      <div className="hidden md:flex w-1/2 relative overflow-hidden bg-[#111] items-center justify-center p-12">
        <div className="absolute inset-0 z-0 opacity-40">
            <img 
                src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop" 
                className="w-full h-full object-cover grayscale brightness-50"
                alt="Room background"
            />
        </div>
        <div className="relative z-10 max-w-md">
            <h2 className="text-4xl font-light tracking-tight mb-6">Welcome back to your <br/> <span className="italic font-serif text-white/60">sanctuary.</span></h2>
            <p className="text-white/40 text-lg font-light leading-relaxed">
                Join 1,200+ verified students from UNILAG, OAU, and FUTA finding their perfect space today.
            </p>
        </div>
      </div>

      {/* --- RIGHT SIDE: FORM --- */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-6 md:p-24 relative">
        
        {/* Back Button */}
        <Link href="/" className="absolute top-8 left-8 text-white/40 hover:text-white transition-colors flex items-center gap-2 text-sm uppercase tracking-widest">
            <ArrowLeft size={16}/> Back
        </Link>

        <div className="w-full max-w-sm">
            <div className="mb-10">
                <h1 className="text-3xl font-light mb-2">{isSignUp ? "Create Account" : "Sign In"}</h1>
                <p className="text-white/40 text-sm">Enter your details to continue.</p>
            </div>

            {/* Error Message */}
            {error && (
                <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 text-red-400 text-sm rounded-lg">
                    {error}
                </div>
            )}

            <form onSubmit={handleEmailAuth} className="space-y-4">
                <div className="group relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-white/60 transition-colors" size={18} />
                    <input 
                        type="email" 
                        placeholder="School Email (optional)" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white outline-none focus:border-white/30 transition-all placeholder:text-white/20"
                    />
                </div>
                
                <div className="group relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-white/60 transition-colors" size={18} />
                    <input 
                        type="password" 
                        placeholder="Password" 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white outline-none focus:border-white/30 transition-all placeholder:text-white/20"
                    />
                </div>

                <button 
                    disabled={loading}
                    className="w-full bg-white text-black font-medium py-4 rounded-xl hover:bg-gray-200 transition-all flex items-center justify-center gap-2 mt-4 disabled:opacity-50"
                >
                    {loading ? <Loader2 className="animate-spin" size={20} /> : (isSignUp ? "Create Account" : "Sign In")}
                </button>
            </form>

            <div className="relative my-8">
                <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/10"></div></div>
                <div className="relative flex justify-center text-xs uppercase"><span className="bg-[#0A0A0A] px-2 text-white/30">Or continue with</span></div>
            </div>

            <button 
                onClick={handleGoogleLogin}
                type="button"
                className="w-full bg-transparent border border-white/10 text-white hover:bg-white/5 font-medium py-4 rounded-xl transition-all flex items-center justify-center gap-3"
            >
                <Chrome size={20} />
                <span>Google</span>
            </button>

            <p className="mt-8 text-center text-sm text-white/40">
                {isSignUp ? "Already have an account?" : "Don't have an account?"} 
                <button 
                    onClick={() => setIsSignUp(!isSignUp)} 
                    className="text-white hover:underline ml-2"
                >
                    {isSignUp ? "Log in" : "Sign up"}
                </button>
            </p>
        </div>
      </div>
    </div>
  );
}