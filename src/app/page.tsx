"use client";

import { motion } from "framer-motion";
import { Search, ArrowRight, Menu, X, Plus, Mail, MapPin } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { LISTINGS } from "@/src/lib/mockData"; // Import your data

export default function Home() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [openFaq, setOpenFaq] = useState<number | null>(null);

    const faqs = [
        { q: "How is verified status confirmed?", a: "We manually review a valid Student ID card and a real-time selfie to ensure the person behind the profile is real." },
        { q: "What is the Escrow protection?", a: "Your payment is held in a secure vault. It is only released to the host after you physically inspect the space and confirm it meets your expectations." },
        { q: "Are agents permitted?", a: "Only verified agents with a proven track record. Unsolicited spam or predatory behavior results in an immediate ban." },
    ];

    // Only show the first 3 listings
    const featuredListings = LISTINGS.slice(0, 3);

    return (
        <div className="min-h-screen bg-[#0A0A0A] text-[#EAEAEA] font-sans selection:bg-white/20 selection:text-white overflow-x-hidden">
            
            {/* ... (Keep your Header/Navbar code exactly as is) ... */}
            <nav className="fixed top-0 w-full z-50 px-6 md:px-12 py-6 flex justify-between items-center mix-blend-difference border-b border-white/5 bg-[#0A0A0A]/50 backdrop-blur-md">
                <div className="text-xl font-bold tracking-tighter">CampusNest.</div>
                <div className="hidden md:flex gap-8 text-sm font-medium text-gray-400">
                    <Link href="#about" className="hover:text-white transition-colors">Mission</Link>
                    <Link href="#listings" className="hover:text-white transition-colors">Curated Spaces</Link>
                    <Link href="#faq" className="hover:text-white transition-colors">Details</Link>
                </div>
                <div className="flex gap-4">
                     <Link href="/login" className="hidden md:block text-sm font-medium border border-white/20 px-4 py-2 rounded-full hover:bg-white hover:text-black transition-all">Sign In</Link>
                     <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                        {mobileMenuOpen ? <X size={20}/> : <Menu size={20}/>}
                     </button>
                </div>
            </nav>

            {/* --- HERO SECTION (Keep as is) --- */}
            <section className="relative z-10 min-h-screen flex items-center pt-20 px-6">
                 {/* ... (Your existing Hero code) ... */}
                 <div className="max-w-[1600px] mx-auto px-0 md:px-12 w-full grid md:grid-cols-2 gap-12 items-center h-full">
                    <motion.div 
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="pr-0 md:pr-12"
                    >
                        <h1 className="text-5xl md:text-8xl font-light tracking-tight leading-[0.95] mb-12">
                            Find your <br/>
                            <span className="italic font-serif text-white/60">sanctuary.</span>
                        </h1>
                        <Link href="/listings" className="inline-flex items-center gap-3 px-8 py-4 bg-white text-black rounded-full font-medium hover:bg-gray-200 transition-colors">
                            Browse All Spaces <ArrowRight size={18}/>
                        </Link>
                    </motion.div>
                     <motion.div 
                         initial={{ opacity: 0, scale: 0.95 }}
                         animate={{ opacity: 1, scale: 1 }}
                         transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
                        className="h-[50vh] md:h-[80vh] relative rounded-[2rem] overflow-hidden"
                    >
                        <img 
                            src="https://images.unsplash.com/photo-1555854877-bab0e564b8d5?q=80&w=1200&auto=format&fit=crop" 
                            alt="Quiet student desk space" 
                            className="w-full h-full object-cover filter grayscale-[20%] contrast-[1.1]"
                        />
                    </motion.div>
                </div>
            </section>

            {/* --- CURATED LISTINGS (UPDATED: Dynamic & Linked) --- */}
            <section id="listings" className="relative z-10 py-32 px-6 md:px-12">
                <div className="max-w-[1600px] mx-auto">
                    <div className="flex justify-between items-end mb-16 border-b border-white/10 pb-8">
                        <span className="text-xs font-mono text-emerald-500">02 / CURATED SPACES</span>
                        <Link href="/listings" className="text-sm border-b border-transparent hover:border-white transition-colors pb-1">View All ({LISTINGS.length})</Link>
                    </div>

                    {/* RESPONSIVE GRID: 1 col mobile, 3 cols desktop */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-16">
                        {featuredListings.map((listing) => (
                            <Link href={`/listings/${listing.id}`} key={listing.id} className="group cursor-pointer block">
                                <div className="aspect-[4/5] bg-[#1a1a1a] mb-6 overflow-hidden relative rounded-xl border border-white/5">
                                    <img 
                                        src={listing.images.exterior} 
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out grayscale-[20%] group-hover:grayscale-0" 
                                        alt={listing.title} 
                                    />
                                    <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-xs font-medium border border-white/10">
                                        {listing.type}
                                    </div>
                                </div>
                                <div className="flex justify-between items-start">
                                    <div className="space-y-1">
                                        <h3 className="text-lg font-medium text-white group-hover:text-emerald-400 transition-colors">
                                            {listing.title}
                                        </h3>
                                        <div className="flex items-center gap-1 text-sm text-gray-500">
                                            <MapPin size={12}/> {listing.location}
                                        </div>
                                    </div>
                                    <span className="text-sm font-mono text-gray-400 whitespace-nowrap">
                                        ₦{(listing.price/1000).toFixed(0)}k
                                    </span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
            
            {/* ... (Keep FAQ & Footer) ... */}
            
            {/* --- QUIET FAQ SECTION --- */}
            <section id="faq" className="relative z-10 py-32 px-6 md:px-12 bg-[#0D0D0D] border-t border-white/5">
                {/* ... (Existing FAQ code) ... */}
                <div className="max-w-[1600px] mx-auto grid md:grid-cols-12 gap-16">
                     <div className="md:col-span-4">
                         <span className="text-xs font-mono text-emerald-500 mb-4 block">03 / DETAILS</span>
                        <h2 className="text-3xl font-light leading-snug text-white">Frequently Asked.</h2>
                    </div>
                    <div className="md:col-span-8 border-t border-white/10">
                         {faqs.map((faq, index) => (
                            <div key={index} className="border-b border-white/10 py-8 cursor-pointer group" onClick={() => setOpenFaq(openFaq === index ? null : index)}>
                                <div className="flex justify-between items-center">
                                    <h3 className="text-xl font-light text-gray-200 group-hover:text-white transition-colors pr-8">{faq.q}</h3>
                                    <Plus className={`text-gray-500 flex-shrink-0 transition-transform duration-300 ${openFaq === index ? 'rotate-45' : ''}`} size={20}/>
                                </div>
                                <div className={`overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${openFaq === index ? 'max-h-40 opacity-100 mt-6' : 'max-h-0 opacity-0'}`}>
                                    <p className="text-gray-400 font-light leading-relaxed max-w-2xl">{faq.a}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

             <section className="relative z-10 py-32 px-6 md:px-12 text-center">
                 <h2 className="text-4xl md:text-6xl font-light tracking-tight mb-8">Still have questions?</h2>
                 <p className="text-gray-400 text-lg font-light mb-12">We are students too. We reply fast.</p>
                 <button className="inline-flex items-center gap-3 px-8 py-4 border border-white/20 rounded-full hover:bg-white hover:text-black transition-all duration-300 group">
                     <Mail size={18} />
                     <span className="text-sm font-medium">Get in touch</span>
                 </button>
             </section>

             <footer className="relative z-10 py-16 px-6 md:px-12 border-t border-white/5 flex flex-col md:flex-row justify-between gap-8">
                <div>
                    <h4 className="text-lg font-bold tracking-tighter mb-2">CampusNest.</h4>
                    <p className="text-xs text-gray-500">Operating system for student living in Nigeria.</p>
                </div>
                <div className="flex gap-8 text-xs text-gray-400 font-mono uppercase tracking-widest">
                    <Link href="#" className="hover:text-white">Twitter</Link>
                    <Link href="#" className="hover:text-white">Instagram</Link>
                    <p>© 2026</p>
                </div>
            </footer>

        </div>
    );
}