"use client";

import { useAuth } from "@/src/hooks/useAuth";
import { 
  LayoutGrid, 
  Plus, 
  MessageSquare, 
  Heart, 
  Settings, 
  LogOut, 
  Bell, 
  Search,
  Home
} from "lucide-react";
import { signOut } from "firebase/auth";
import { auth } from "@/src/lib/firebase";
import Link from "next/link";
import { useState } from "react";

export default function Dashboard() {
  const { user, loading } = useAuth();
  const [activeTab, setActiveTab] = useState("overview");

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center text-white">
        <div className="animate-pulse flex flex-col items-center gap-4">
          <div className="w-8 h-8 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
          <span className="text-xs font-mono uppercase tracking-widest text-white/40">Loading Sanctuary...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#EAEAEA] font-sans flex">
      
      {/* --- SIDEBAR (Desktop) --- */}
      <aside className="hidden md:flex w-64 border-r border-white/5 flex-col justify-between p-6 bg-[#0A0A0A]">
        <div>
          <div className="flex items-center gap-2 mb-12 px-2">
            <div className="w-6 h-6 bg-white rounded-md"></div>
            <span className="font-bold tracking-tight">CampusNest.</span>
          </div>

          <nav className="space-y-1">
            <NavItem icon={<LayoutGrid size={18}/>} label="Overview" active={activeTab === "overview"} onClick={() => setActiveTab("overview")} />
            <NavItem icon={<Home size={18}/>} label="My Listings" active={activeTab === "listings"} onClick={() => setActiveTab("listings")} />
            <NavItem icon={<MessageSquare size={18}/>} label="Messages" active={activeTab === "messages"} onClick={() => setActiveTab("messages")} />
            <NavItem icon={<Heart size={18}/>} label="Saved" active={activeTab === "saved"} onClick={() => setActiveTab("saved")} />
          </nav>
        </div>

        <div>
          <nav className="space-y-1">
            <NavItem icon={<Settings size={18}/>} label="Settings" active={activeTab === "settings"} onClick={() => setActiveTab("settings")} />
            <button 
              onClick={() => signOut(auth)}
              className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-red-400/60 hover:text-red-400 hover:bg-red-500/5 rounded-xl transition-all"
            >
              <LogOut size={18} />
              Log Out
            </button>
          </nav>
          
          <div className="mt-8 flex items-center gap-3 px-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-gray-700 to-gray-600 flex items-center justify-center text-xs font-bold">
              {user?.email?.charAt(0).toUpperCase()}
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-medium text-white">{user?.displayName || "Student"}</span>
              <span className="text-[10px] text-white/30 truncate w-24">{user?.email}</span>
            </div>
          </div>
        </div>
      </aside>

      {/* --- MAIN CONTENT --- */}
      <main className="flex-1 overflow-y-auto">
        {/* Header */}
        <header className="h-20 border-b border-white/5 flex items-center justify-between px-8 bg-[#0A0A0A]/50 backdrop-blur-md sticky top-0 z-20">
          <h1 className="text-lg font-light">Dashboard</h1>
          <div className="flex items-center gap-6">
            <button className="text-white/40 hover:text-white transition-colors relative">
              <Bell size={20} />
              <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-[#0A0A0A]"></span>
            </button>
            <Link 
              href="/post-room" 
              className="bg-white text-black px-5 py-2 rounded-full text-sm font-medium hover:bg-gray-200 transition-colors flex items-center gap-2"
            >
              <Plus size={16} />
              Post a Room
            </Link>
          </div>
        </header>

        <div className="p-8 max-w-6xl mx-auto space-y-12">
          
          {/* Welcome Section */}
          <div>
            <h2 className="text-3xl font-light mb-2">Good morning.</h2>
            <p className="text-white/40 font-light">Here is what is happening with your housing today.</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StatCard label="Total Views" value="0" trend="+0%" />
            <StatCard label="Active Messages" value="0" trend="No new chats" />
            <StatCard label="Saved Spaces" value="0" trend="Start exploring" />
          </div>

          {/* Empty State / CTA */}
          <div className="border border-white/5 rounded-3xl p-12 flex flex-col items-center justify-center text-center bg-white/[0.02]">
            <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-6 text-white/20">
              <Home size={32} strokeWidth={1} />
            </div>
            <h3 className="text-xl font-light mb-2">You haven't posted any rooms yet.</h3>
            <p className="text-white/40 max-w-md mb-8 font-light">
              Turn your extra space into income or find a roommate to split the bills with. Verification takes less than 2 minutes.
            </p>
            <Link 
              href="/post-room"
              className="px-8 py-4 border border-white/20 rounded-full hover:bg-white hover:text-black transition-all duration-300"
            >
              Create Listing
            </Link>
          </div>

        </div>
      </main>
    </div>
  );
}

// --- SUBCOMPONENTS ---

function NavItem({ icon, label, active, onClick }: { icon: any, label: string, active: boolean, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-all ${
        active 
          ? "bg-white text-black" 
          : "text-white/40 hover:text-white hover:bg-white/5"
      }`}
    >
      {icon}
      {label}
    </button>
  );
}

function StatCard({ label, value, trend }: { label: string, value: string, trend: string }) {
  return (
    <div className="bg-white/[0.02] border border-white/5 p-6 rounded-2xl hover:border-white/10 transition-colors">
      <div className="flex justify-between items-start mb-8">
        <span className="text-white/40 text-xs uppercase tracking-widest">{label}</span>
      </div>
      <div className="flex items-end gap-3">
        <span className="text-4xl font-light">{value}</span>
        <span className="text-xs text-emerald-500 mb-1.5 font-mono">{trend}</span>
      </div>
    </div>
  );
}