"use client";

import Link from "next/link";
import { ArrowLeft, SlidersHorizontal, MapPin } from "lucide-react";
import { LISTINGS } from "@/src/lib/mockData";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function ListingsPage() {
  const [activeFilter, setActiveFilter] = useState("All");

  // Filter Logic
  const filteredListings = LISTINGS.filter((listing) => {
    if (activeFilter === "All") return true;
    if (activeFilter === "Under 200k") return listing.price < 200000;
    if (activeFilter === "Self-Con") return listing.type === "Self-Con";
    if (activeFilter === "Flats") return listing.type === "1 Bedroom Flat";
    if (activeFilter === "Shared") return listing.type === "Student Share";
    return true;
  });

  const filters = ["All", "Under 200k", "Self-Con", "Flats", "Shared"];

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#EAEAEA] font-sans selection:bg-white/20 selection:text-white">
      
      {/* NAVBAR */}
      <nav className="fixed top-0 w-full z-50 px-6 py-4 flex justify-between items-center bg-[#0A0A0A]/80 backdrop-blur-md border-b border-white/5">
        <Link href="/" className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors">
          <ArrowLeft size={16} /> Back
        </Link>
        <div className="font-bold tracking-tight">CampusNest.</div>
        <div className="w-16"></div>
      </nav>

      <main className="pt-24 px-6 md:px-12 max-w-[1600px] mx-auto pb-20">
        
        {/* HEADER & FILTERS */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
          <div>
            <h1 className="text-3xl md:text-5xl font-light mb-2">Curated Spaces</h1>
            <p className="text-gray-500 font-light">
              Showing {filteredListings.length} spaces in Akoka & Ife
            </p>
          </div>
          
          <div className="flex gap-3 overflow-x-auto pb-2 w-full md:w-auto scrollbar-hide">
            <button className="flex items-center gap-2 px-4 py-2 border border-white/20 rounded-full text-sm hover:bg-white hover:text-black transition-all whitespace-nowrap">
              <SlidersHorizontal size={14} /> Filters
            </button>
            {filters.map((filter) => (
              <button 
                key={filter} 
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 rounded-full text-sm border transition-all whitespace-nowrap ${
                  activeFilter === filter 
                    ? "bg-white text-black border-white" 
                    : "border-white/5 bg-white/5 text-gray-400 hover:border-white/20 hover:text-white"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* LISTINGS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          <AnimatePresence mode="popLayout">
            {filteredListings.length > 0 ? (
              filteredListings.map((listing) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  key={listing.id}
                >
                  <Link href={`/listings/${listing.id}`} className="group block">
                    <div className="aspect-[4/3] bg-[#1a1a1a] mb-4 overflow-hidden relative rounded-xl border border-white/5">
                      <div className="absolute top-3 left-3 z-10 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full text-xs font-medium border border-white/10">
                        {listing.type}
                      </div>
                      <div className="absolute top-3 right-3 z-10 bg-emerald-500/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-medium border border-emerald-500/20 text-emerald-400">
                        {listing.status}
                      </div>
                      <img 
                        src={listing.images.bedrooms[0]} 
                        alt={listing.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out grayscale-[20%] group-hover:grayscale-0"
                      />
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between items-start">
                        <h3 className="text-lg font-medium group-hover:text-emerald-400 transition-colors truncate pr-4">
                          {listing.title}
                        </h3>
                        <span className="text-sm font-mono text-white whitespace-nowrap">
                          ₦{(listing.price / 1000).toFixed(0)}k
                        </span>
                      </div>
                      
                      <div className="flex items-center gap-1 text-sm text-gray-500">
                        <MapPin size={12} />
                        {listing.location}
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))
            ) : (
              <div className="col-span-full py-20 text-center text-gray-500">
                No listings match this filter. Try "All".
              </div>
            )}
          </AnimatePresence>
        </div>

      </main>
    </div>
  );
}