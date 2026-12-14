"use client";

import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, MapPin, CheckCircle2, ShieldCheck, Share2, Heart, MessageCircle, Home, Bath, Utensils, Armchair, X, Grid, ChevronLeft, ChevronRight } from "lucide-react";
import { LISTINGS } from "@/src/lib/mockData";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { auth } from "@/src/lib/firebase";

export default function ListingDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);
  
  const listing = LISTINGS.find(l => l.id === params.id);

  // --- 1. COLLECT ALL IMAGES INTO ONE LIST FOR LIGHTBOX ---
  // This ensures 2-bed and 3-bed flats show ALL their photos
  const allImages = listing ? [
    { src: listing.images.exterior, label: "Exterior" },
    ...(listing.images.livingRoom ? [{ src: listing.images.livingRoom, label: "Living Room" }] : []),
    { src: listing.images.kitchen, label: "Kitchen" },
    ...listing.images.bedrooms.map((src, i) => ({ src, label: `Bedroom ${i + 1}` })),
    ...listing.images.toilets.map((src, i) => ({ src, label: `Toilet ${i + 1}` }))
  ] : [];

  const handleProtectedAction = (action: string) => {
    const user = auth.currentUser;
    if (!user) router.push("/login");
    else {
      if (action === "chat") alert(`Starting chat with ${listing?.host.name}...`);
      else if (action === "save") alert("Listing saved!");
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreviewIndex(null);
      if (e.key === "ArrowRight" && previewIndex !== null) setPreviewIndex((prev) => (prev! + 1) % allImages.length);
      if (e.key === "ArrowLeft" && previewIndex !== null) setPreviewIndex((prev) => (prev! - 1 + allImages.length) % allImages.length);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [previewIndex, allImages.length]);

  if (!listing) return <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center text-white">Listing not found</div>;

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#EAEAEA] font-sans selection:bg-white/20 selection:text-white">
      
      {/* --- LIGHTBOX MODAL --- */}
      <AnimatePresence>
        {previewIndex !== null && (
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex items-center justify-center p-4 md:p-12"
            >
                {/* Controls */}
                <button onClick={() => setPreviewIndex(null)} className="absolute top-6 right-6 p-2 bg-white/10 rounded-full hover:bg-white/20 text-white z-50"><X size={24} /></button>
                <button onClick={(e) => { e.stopPropagation(); setPreviewIndex((previewIndex - 1 + allImages.length) % allImages.length); }} className="absolute left-4 p-3 bg-white/10 rounded-full hover:bg-white/20 text-white z-50"><ChevronLeft size={32}/></button>
                <button onClick={(e) => { e.stopPropagation(); setPreviewIndex((previewIndex + 1) % allImages.length); }} className="absolute right-4 p-3 bg-white/10 rounded-full hover:bg-white/20 text-white z-50"><ChevronRight size={32}/></button>

                {/* Main Image */}
                <div className="relative w-full h-full flex flex-col items-center justify-center" onClick={() => setPreviewIndex(null)}>
                    <motion.img 
                        key={previewIndex} // Re-render on index change
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        src={allImages[previewIndex].src} 
                        alt="Preview" 
                        className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl"
                        onClick={(e) => e.stopPropagation()} 
                    />
                    <div className="mt-4 text-white/70 font-mono text-sm uppercase tracking-widest bg-black/50 px-4 py-2 rounded-full">
                        {allImages[previewIndex].label} ({previewIndex + 1} / {allImages.length})
                    </div>
                </div>
            </motion.div>
        )}
      </AnimatePresence>

      {/* --- HEADER --- */}
      <header className="fixed top-0 w-full z-50 px-6 py-4 flex justify-between items-center bg-[#0A0A0A]/80 backdrop-blur-md border-b border-white/5">
        <button onClick={() => router.back()} className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors">
          <ArrowLeft size={16} /> Back
        </button>
        <div className="flex gap-4">
            <button className="p-2 rounded-full hover:bg-white/10 transition-colors"><Share2 size={18} /></button>
            <button onClick={() => handleProtectedAction("save")} className="p-2 rounded-full hover:bg-white/10 transition-colors"><Heart size={18} /></button>
        </div>
      </header>

      <main className="pt-24 px-6 md:px-12 max-w-[1200px] mx-auto pb-20">
        
        {/* --- GRID (SHOWS TOP 4 HIGHLIGHTS) --- */}
        <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-4 mb-12 md:h-[60vh]">
            
            {/* 1. Exterior (Big) */}
            <div onClick={() => setPreviewIndex(0)} className="md:col-span-2 md:row-span-2 relative group overflow-hidden rounded-2xl bg-[#111] h-[300px] md:h-auto cursor-zoom-in border border-white/5">
                <img src={allImages[0].src} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Exterior" />
                <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-xs font-medium border border-white/10 flex items-center gap-2"><Home size={12}/> Exterior</div>
            </div>

            {/* 2. Living Room (or Bedroom 1 if no living room) */}
            <div onClick={() => setPreviewIndex(1)} className="md:col-span-1 md:row-span-2 relative group overflow-hidden rounded-2xl bg-[#111] h-[200px] md:h-auto cursor-zoom-in border border-white/5">
                <img src={allImages[1].src} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Interior" />
                 <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-xs font-medium border border-white/10 flex items-center gap-2">
                    <Armchair size={12}/> {allImages[1].label}
                </div>
            </div>

            {/* 3. Kitchen */}
            <div onClick={() => setPreviewIndex(2)} className="relative group overflow-hidden rounded-2xl bg-[#111] h-[150px] md:h-auto cursor-zoom-in border border-white/5">
                <img src={listing.images.kitchen} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Kitchen" />
                 <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-xs font-medium border border-white/10 flex items-center gap-2"><Utensils size={12}/> Kitchen</div>
            </div>

            {/* 4. Last Tile (Shows +X more) */}
            <div onClick={() => setPreviewIndex(3)} className="relative group overflow-hidden rounded-2xl bg-[#111] h-[150px] md:h-auto cursor-zoom-in border border-white/5">
                <img src={allImages[3].src} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-50 group-hover:opacity-100" alt="More" />
                 
                 {/* Count Badge */}
                 <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full flex items-center gap-2 text-sm font-medium hover:bg-white/20 transition-colors">
                        <Grid size={16} />
                        View all {allImages.length} photos
                    </div>
                 </div>
            </div>
        </div>

        {/* --- DETAILS (Keep existing layout) --- */}
        <div className="grid md:grid-cols-12 gap-12">
            <div className="md:col-span-8 space-y-12 order-2 md:order-1">
                <div>
                    <div className="flex items-center gap-3 mb-4">
                         <span className="px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-xs font-medium uppercase tracking-wider">Verified</span>
                         <span className="text-xs font-mono text-gray-500">{listing.type}</span>
                    </div>
                    <h1 className="text-3xl md:text-5xl font-light mb-4">{listing.title}</h1>
                    <div className="flex items-center gap-2 text-gray-400"><MapPin size={18} /><span>{listing.location}</span></div>
                </div>

                {/* Listing description, amenities, host... (Same as before) */}
                <div className="h-px w-full bg-white/5"></div>
                <div><h3 className="text-lg font-medium text-white mb-4">About the space</h3><p className="text-gray-400 font-light leading-relaxed text-lg">{listing.description}</p></div>
                
                {/* Amenities */}
                <div>
                    <h3 className="text-lg font-medium text-white mb-6">Amenities</h3>
                    <div className="grid grid-cols-2 md:grid-cols-2 gap-4">
                        {listing.amenities.map(item => (
                            <div key={item} className="flex items-center gap-3 text-gray-300">
                                <CheckCircle2 size={16} className="text-white/40" /> <span className="font-light">{item}</span>
                            </div>
                        ))}
                    </div>
                </div>
                
                <div className="h-px w-full bg-white/5"></div>
                <div className="flex items-center gap-6">
                    <img src={listing.host.avatar} className="w-16 h-16 rounded-full bg-gray-700 object-cover border border-white/10" alt={listing.host.name} />
                    <div><h3 className="text-lg font-medium text-white flex items-center gap-2">Hosted by {listing.host.name} <ShieldCheck size={16} className="text-emerald-500" /></h3><p className="text-sm text-gray-500">Verified Student Agent</p></div>
                </div>
            </div>

            <div className="md:col-span-4 relative order-1 md:order-2">
                <div className="sticky top-32 p-8 rounded-3xl border border-white/10 bg-[#111] space-y-6 shadow-2xl">
                    <div><span className="text-3xl font-light text-white">₦{listing.price.toLocaleString()}</span><span className="text-gray-500 text-sm"> / year</span></div>
                    <div className="space-y-3">
                        <button onClick={() => handleProtectedAction("chat")} className="w-full py-4 bg-white text-black font-medium rounded-xl hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"><MessageCircle size={18} /> Chat with Host</button>
                        <button onClick={() => handleProtectedAction("save")} className="w-full py-4 border border-white/10 text-white font-medium rounded-xl hover:bg-white/5 transition-colors">Save for later</button>
                    </div>
                    <div className="text-center"><p className="text-xs text-gray-500 mt-4">Protected by <span className="text-emerald-500">CampusNest Escrow</span>. <br/> Money isn't released until you inspect.</p></div>
                </div>
            </div>
        </div>
      </main>
    </div>
  );
}