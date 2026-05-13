"use client";

import React from "react";
import { Plane, Hotel as HotelIcon, Calendar, Clock, MapPin, Star, Wifi, Coffee, Wind, CreditCard, ChevronRight, ArrowRight, Barcode, ShieldCheck, Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

// --- Flight Card ---
export const FlightCard = ({ data }: { data: any }) => (
  <motion.div 
    whileHover={{ y: -2 }}
    className="bg-zinc-900/40 border border-white/5 rounded-xl group relative overflow-hidden flex flex-col lg:flex-row shadow-2xl transition-all duration-500 hover:border-primary/20"
  >
    {/* Left Section: Branding */}
    <div className="w-full lg:w-52 bg-zinc-950 border-b lg:border-b-0 lg:border-r border-white/5 p-8 flex flex-col justify-between relative overflow-hidden">
      <div className="absolute top-0 right-0 p-1 opacity-[0.02] pointer-events-none">
        <Plane className="w-24 h-24 rotate-45" />
      </div>
      
      <div className="space-y-6 relative z-10">
        <div className="w-12 h-12 rounded bg-zinc-900 border border-white/5 flex items-center justify-center group-hover:border-primary/40 transition-colors">
          <Plane className="w-5 h-5 text-zinc-500 group-hover:text-primary transition-colors duration-500" />
        </div>
        <div>
          <h4 className="text-[9px] font-black text-zinc-600 uppercase tracking-[0.3em] mb-2 font-mono">Carrier</h4>
          <p className="text-sm font-black text-white uppercase tracking-tight font-display">{data.airline || "AEROSTRAT"}</p>
        </div>
      </div>
      
      <div className="mt-8 lg:mt-0 flex items-center gap-3">
        <div className="flex flex-col gap-0.5">
          <div className="w-4 h-[1px] bg-zinc-800" />
          <div className="w-6 h-[1px] bg-zinc-700" />
          <div className="w-4 h-[1px] bg-zinc-800" />
        </div>
        <p className="text-[8px] font-black text-zinc-700 uppercase tracking-[0.4em] font-mono">OPR 2.4-FL</p>
      </div>
    </div>

    {/* Middle Section: Flight Path */}
    <div className="flex-1 p-8 flex flex-col justify-center relative bg-zinc-950/20">
      <div className="flex items-center justify-between mb-10 relative">
        <div className="space-y-2">
          <h5 className="text-3xl font-black text-white tracking-tighter font-display">{data.departureCode || "CAI"}</h5>
          <p className="text-[10px] font-bold text-zinc-500 font-mono tracking-widest">{data.departureTime || "08:30"}</p>
        </div>
        
        <div className="flex flex-col items-center gap-3 flex-1 px-10 relative">
          <div className="w-full flex items-center gap-3 opacity-20">
            <div className="h-[1px] flex-1 bg-zinc-500" />
            <Plane className="w-3.5 h-3.5 text-zinc-500 rotate-90" />
            <div className="h-[1px] flex-1 bg-zinc-500" />
          </div>
          <div className="flex items-center gap-2">
             <span className="text-[9px] font-black text-primary uppercase tracking-[0.4em] font-mono">{data.duration || "5H 45M"}</span>
          </div>
        </div>

        <div className="space-y-2 text-right">
          <h5 className="text-3xl font-black text-white tracking-tighter font-display">{data.arrivalCode || "LHR"}</h5>
          <p className="text-[10px] font-bold text-zinc-500 font-mono tracking-widest">{data.arrivalTime || "14:15"}</p>
        </div>
      </div>

      <div className="flex items-center gap-6 py-4 px-6 rounded-lg bg-zinc-950 border border-white/5 shadow-inner">
        <div className="flex-1">
          <p className="text-[8px] font-black text-zinc-600 uppercase tracking-widest mb-1.5 font-mono">Status</p>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <p className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">Confirmed</p>
          </div>
        </div>
        <div className="w-[1px] h-8 bg-zinc-800" />
        <div className="flex-1">
          <p className="text-[8px] font-black text-zinc-600 uppercase tracking-widest mb-1.5 font-mono">Terminal</p>
          <p className="text-[10px] font-black text-zinc-300 uppercase tracking-widest">Alpha-04</p>
        </div>
        <div className="w-[1px] h-8 bg-zinc-800" />
        <div className="flex-1">
          <p className="text-[8px] font-black text-zinc-600 uppercase tracking-widest mb-1.5 font-mono">Type</p>
          <p className="text-[10px] font-black text-primary uppercase tracking-widest">Business</p>
        </div>
      </div>
    </div>

    {/* Right Section: Price & Digital Barcode */}
    <div className="w-full lg:w-44 bg-zinc-950/50 p-8 flex flex-col justify-between items-center lg:items-end border-t lg:border-t-0 lg:border-l border-white/5 relative">
       <div className="text-center lg:text-right mb-8">
        <p className="text-[9px] font-black text-zinc-600 uppercase tracking-widest mb-2 font-mono">Cost</p>
        <p className="text-3xl font-black text-primary tracking-tighter font-mono">${data.price || "---"}</p>
      </div>

      <div className="flex flex-col items-center lg:items-end gap-6 w-full">
         {/* Simple Digital Barcode Placeholder */}
         <div className="flex gap-[2px] opacity-10 h-10 w-full justify-end group-hover:opacity-20 transition-opacity overflow-hidden">
            {[...Array(20)].map((_, i) => (
              <div key={i} className="bg-white" style={{ width: `${Math.random() * 4 + 1}px` }} />
            ))}
         </div>

         <button className="w-full py-3.5 bg-zinc-100 text-zinc-950 text-[10px] font-black uppercase tracking-[0.2em] rounded hover:bg-white transition-all duration-300 flex items-center justify-center gap-3 shadow-xl active:scale-95">
           DEPLOY <Zap className="w-3.5 h-3.5 fill-zinc-950" />
         </button>
      </div>
    </div>
  </motion.div>
);

// --- Hotel Card ---
export const HotelCard = ({ data }: { data: any }) => (
  <motion.div 
    whileHover={{ y: -2 }}
    className="bg-zinc-900/20 border border-white/5 rounded-xl group overflow-hidden shadow-2xl transition-all duration-500 hover:border-primary/20"
  >
    <div className="relative aspect-[16/9] overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-1000">
      <img 
        src={data.image || "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800"} 
        alt="Hotel" 
        className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-1000"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent opacity-80" />
      
      <div className="absolute top-6 left-6 flex items-center gap-2">
         <div className="w-1.5 h-1.5 rounded-full bg-primary" />
         <span className="text-[9px] font-black text-primary uppercase tracking-[0.4em] font-mono">Verified Node</span>
      </div>

      <div className="absolute bottom-6 left-8">
        <h4 className="text-2xl font-black text-white tracking-tighter font-display uppercase leading-tight mb-1">{data.name || "THE MONOLITH"}</h4>
        <div className="flex items-center gap-3 text-zinc-400">
           <MapPin className="w-3.5 h-3.5 text-zinc-600" />
           <span className="text-[10px] font-bold uppercase tracking-widest font-mono">{data.location || "SECTOR 7, LONDON"}</span>
        </div>
      </div>
      
      <div className="absolute bottom-6 right-8 flex items-center gap-2 px-3 py-1.5 rounded bg-zinc-950/80 border border-white/5 backdrop-blur-md">
        <Star className="w-3 h-3 text-primary fill-primary" />
        <span className="text-[10px] font-black text-white font-mono">{data.rating || "4.8"}</span>
      </div>
    </div>

    <div className="p-8 bg-zinc-950/50">
      <div className="flex items-center justify-between mb-8">
        <div className="flex gap-2">
          {[Wifi, Coffee, Wind].map((Icon, i) => (
            <div key={i} className="w-10 h-10 rounded bg-zinc-900 border border-white/5 flex items-center justify-center text-zinc-500 hover:text-primary hover:border-primary/20 transition-all duration-300">
              <Icon className="w-4 h-4" />
            </div>
          ))}
        </div>
        <div className="text-right">
          <p className="text-[9px] font-black text-zinc-700 uppercase tracking-widest mb-1.5 font-mono">Asset Rate</p>
          <p className="text-2xl font-black text-zinc-100 tracking-tighter font-mono">${data.price || "199"}</p>
        </div>
      </div>

      <button className="w-full py-4 bg-zinc-900/50 text-zinc-400 border border-white/5 text-[10px] font-black uppercase tracking-[0.2em] rounded hover:bg-zinc-100 hover:text-zinc-950 hover:border-zinc-100 transition-all duration-500 flex items-center justify-center gap-3 shadow-lg group">
        Secure Transaction <ShieldCheck className="w-4 h-4 group-hover:text-zinc-950" />
      </button>
    </div>
  </motion.div>
);

// --- Itinerary Card ---
export const ItineraryCard = ({ day, activities }: { day: number, activities: any[] }) => (
  <div className="relative pl-14 pb-16 last:pb-0">
    <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-zinc-900">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-8 rounded bg-zinc-950 border border-primary flex items-center justify-center shadow-[0_0_15px_rgba(99,102,241,0.2)]">
        <span className="text-[11px] font-black text-primary font-mono">{day}</span>
      </div>
    </div>
    
    <div className="mb-10">
      <div className="flex items-center gap-3 mb-2">
         <span className="text-[10px] font-black text-zinc-700 uppercase tracking-[0.4em] font-mono">Phase {day}</span>
         <div className="w-8 h-[1px] bg-zinc-900" />
      </div>
      <h3 className="text-2xl font-black text-zinc-100 tracking-tight font-display uppercase">Strategic Immersion</h3>
    </div>

    <div className="space-y-6">
      {activities.map((act, i) => (
        <motion.div 
          key={i} 
          whileHover={{ x: 6, backgroundColor: "rgba(255, 255, 255, 0.02)" }}
          className="bg-zinc-900/20 border border-white/5 p-6 rounded-lg flex gap-8 transition-all duration-300 cursor-default shadow-xl relative group"
        >
          <div className="absolute top-0 left-0 w-1 h-full bg-primary opacity-0 group-hover:opacity-40 transition-opacity" />
          
          <div className="flex flex-col items-center justify-center w-16 border-r border-white/5 shrink-0">
            <Clock className="w-3.5 h-3.5 text-zinc-700 mb-2 group-hover:text-primary transition-colors" />
            <span className="text-[11px] font-black text-zinc-500 font-mono tracking-tighter group-hover:text-zinc-300 transition-colors">{act.time || "09:00"}</span>
          </div>
          <div className="flex-1">
            <h5 className="text-[13px] font-black text-zinc-100 uppercase tracking-widest mb-2 group-hover:text-white transition-colors">{act.title || "Standard Operation"}</h5>
            <p className="text-[13px] text-zinc-500 leading-relaxed font-medium group-hover:text-zinc-400 transition-colors">{act.desc || "Operational objective details provided upon deployment."}</p>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
);
