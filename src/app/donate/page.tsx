"use client";

import React from "react";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { Heart, Coffee, Star, ShieldCheck, ChevronRight, Gift, Zap, Shield, Globe } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function DonatePage() {
  const donationTiers = [
    { name: "Supporter", amount: "5", icon: Coffee, desc: "Sustain daily operations and computational intake." },
    { name: "Enthusiast", amount: "25", icon: Heart, desc: "Facilitate global node maintenance and scaling." },
    { name: "Patron", amount: "100", icon: Star, desc: "Early access to advanced stratagem engines." }
  ];

  return (
    <main className="flex h-screen bg-[#0c0e14] overflow-hidden text-white font-outfit relative">
      <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary/10 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-500/5 blur-[150px] rounded-full pointer-events-none" />
      
      <Sidebar />
      
      <section className="flex-1 flex flex-col relative overflow-y-auto z-10">
        <header className="h-20 border-b border-white/5 flex items-center justify-between px-10 bg-[#0c0e14]/60 backdrop-blur-xl sticky top-0 z-20">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded bg-zinc-900 border border-white/5 flex items-center justify-center">
               <Heart className="w-4 h-4 text-primary" />
            </div>
            <div>
              <h2 className="text-[12px] font-black uppercase tracking-[0.3em] text-white font-display">
                Resource Allocation
              </h2>
              <p className="text-[8px] font-mono text-zinc-500 uppercase tracking-widest mt-0.5">Funding Portal • Secure-Layer</p>
            </div>
          </div>
          <div className="flex items-center gap-6">
             <div className="flex items-center gap-2">
                <Globe className="w-3 h-3 text-zinc-600" />
                <span className="text-[9px] font-black text-zinc-500 uppercase tracking-widest">Global Access</span>
             </div>
          </div>
        </header>

        <div className="max-w-6xl mx-auto w-full p-12 py-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-20 space-y-6 text-center"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-primary/10 border border-primary/20 text-[9px] font-black text-primary uppercase tracking-[0.2em] font-mono mb-4">
              Mission Support Protocol
            </div>
            <h1 className="text-5xl font-black text-white tracking-tight font-display uppercase leading-none max-w-3xl mx-auto">
              Empower <span className="text-primary">Aeronautical</span> <br /> Intelligence
            </h1>
            <p className="text-lg text-zinc-500 max-w-2xl mx-auto leading-relaxed">
              Vesper Core is a decentralized intelligence platform. Your contributions directly fund computational resources, model refinement, and global node stability.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            {donationTiers.map((tier, i) => (
              <motion.div 
                key={tier.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-zinc-900/20 border border-white/5 p-10 rounded-2xl hover:border-primary/40 transition-all duration-500 group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-4 opacity-[0.03] pointer-events-none group-hover:opacity-[0.07] transition-opacity">
                   <tier.icon className="w-24 h-24" />
                </div>

                <div className="w-12 h-12 rounded bg-zinc-950 border border-white/5 flex items-center justify-center mb-8 group-hover:bg-primary group-hover:border-primary transition-all duration-500">
                  <tier.icon className="w-5 h-5 text-zinc-400 group-hover:text-zinc-950 transition-colors" />
                </div>
                
                <h3 className="text-[14px] font-black text-white uppercase tracking-[0.2em] font-display mb-2">{tier.name}</h3>
                
                <div className="flex items-end gap-2 mb-6">
                  <span className="text-4xl font-black text-white tracking-tighter font-mono">${tier.amount}</span>
                  <span className="text-[10px] font-black text-zinc-600 uppercase tracking-widest mb-2 font-mono">/ units</span>
                </div>

                <p className="text-[13px] text-zinc-500 mb-10 leading-relaxed font-medium h-12">{tier.desc}</p>
                
                <button className="w-full py-4 rounded bg-zinc-900/50 border border-white/10 group-hover:bg-zinc-100 group-hover:text-zinc-950 group-hover:border-zinc-100 transition-all duration-500 font-black text-[10px] uppercase tracking-[0.2em]">
                  Allocate Funds
                </button>
              </motion.div>
            ))}
          </div>

          <div className="bg-zinc-900/10 border border-primary/10 p-8 rounded-2xl max-w-2xl mx-auto flex flex-col sm:flex-row items-center gap-8 text-left relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-primary/40" />
            
            <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-7 h-7 text-primary" />
            </div>
            
            <div className="flex-1">
              <p className="text-[14px] font-black text-white uppercase tracking-widest font-display mb-1">Encrypted Transactions</p>
              <p className="text-[12px] text-zinc-500 font-medium">All resource allocations are processed through secure-layer Stripe protocols with end-to-end verification.</p>
            </div>
            
            <div className="flex items-center gap-4">
               <Shield className="w-5 h-5 text-zinc-700" />
               <Zap className="w-5 h-5 text-zinc-700" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
