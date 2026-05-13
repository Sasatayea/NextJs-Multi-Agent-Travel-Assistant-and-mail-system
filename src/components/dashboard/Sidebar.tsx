"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Plane, 
  PlusCircle, 
  History, 
  Settings, 
  Bot, 
  LayoutDashboard,
  LogOut,
  MapPin,
  Mail,
  Sparkles,
  Heart,
  ChevronRight,
  Database,
  Terminal
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const NavItem = ({ icon: Icon, label, href, active = false }: { icon: any, label: string, href: string, active?: boolean }) => (
  <Link href={href} className="block group">
    <motion.div
      whileHover={{ x: 4 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={cn(
        "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-300 relative",
        active 
          ? "text-zinc-100 bg-white/5 border border-white/5" 
          : "text-zinc-500 hover:text-zinc-200 hover:bg-zinc-900/50 border border-transparent"
      )}
    >
      <Icon className={cn("w-[16px] h-[16px] transition-transform duration-500", active ? "text-primary scale-110" : "text-zinc-600 group-hover:text-zinc-400 group-hover:scale-105")} />
      <span className={cn("text-[11px] font-bold uppercase tracking-[0.1em]", active ? "text-zinc-100" : "text-zinc-500")}>{label}</span>
      
      {active && (
        <motion.div 
          layoutId="activeNavIndicator" 
          className="absolute left-[-2px] w-[3px] h-4 bg-primary rounded-full shadow-[0_0_10px_rgba(99,102,241,0.5)]" 
        />
      )}
      
      {active && (
        <motion.div
          initial={{ opacity: 0, x: -5 }}
          animate={{ opacity: 1, x: 0 }}
          className="ml-auto"
        >
          <div className="w-1 h-1 rounded-full bg-primary animate-pulse" />
        </motion.div>
      )}
    </motion.div>
  </Link>
);

export const Sidebar = () => {
  const pathname = usePathname();
  const [uptime, setUptime] = useState("00:00:00");

  useEffect(() => {
    const start = Date.now();
    const interval = setInterval(() => {
      const diff = Date.now() - start;
      const h = Math.floor(diff / 3600000).toString().padStart(2, '0');
      const m = Math.floor((diff % 3600000) / 60000).toString().padStart(2, '0');
      const s = Math.floor((diff % 60000) / 1000).toString().padStart(2, '0');
      setUptime(`${h}:${m}:${s}`);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <aside className="w-64 h-screen border-r border-white/5 bg-[#0f111a] flex flex-col p-8 sticky top-0 z-30 shadow-[4px_0_24px_rgba(0,0,0,0.3)]">
      {/* Brand Section */}
      <div className="mb-12 px-1">
        <Link href="/" className="flex items-center gap-4 group">
          <div className="w-10 h-10 rounded bg-white flex items-center justify-center border border-white/10 group-hover:bg-primary transition-all duration-500 rotate-0 group-hover:rotate-6 shadow-[0_0_20px_rgba(129,140,248,0.2)]">
            <Plane className="text-zinc-950 w-5 h-5 rotate-45 group-hover:text-white transition-colors" />
          </div>
          <div className="flex flex-col">
            <h1 className="text-[12px] font-black tracking-[0.3em] text-white font-display">
              VESPER
            </h1>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="text-[8px] text-primary font-black uppercase tracking-widest bg-primary/10 px-1 rounded">CORE</span>
              <span className="text-[8px] text-zinc-600 font-bold uppercase tracking-widest">v4.0.2</span>
            </div>
          </div>
        </Link>
      </div>

      <Link href="/" className="mb-10">
        <motion.button 
          whileHover={{ scale: 1.02, backgroundColor: "#fff", boxShadow: "0 0 20px rgba(255,255,255,0.1)" }}
          whileTap={{ scale: 0.98 }}
          className="w-full bg-zinc-100 py-3 rounded border border-white/10 flex items-center justify-center gap-2.5 font-black text-[10px] text-zinc-950 uppercase tracking-[0.2em] transition-all"
        >
          <PlusCircle className="w-3.5 h-3.5" />
          New Expedition
        </motion.button>
      </Link>

      <nav className="flex-1 space-y-10">
        <div>
          <div className="flex items-center justify-between px-3 mb-4">
             <p className="text-[9px] font-black text-zinc-700 uppercase tracking-[0.3em]">Operational</p>
             <div className="w-8 h-[1px] bg-zinc-900" />
          </div>
          <div className="space-y-1">
            <NavItem icon={LayoutDashboard} label="Dashboard" href="/" active={pathname === "/"} />
            <NavItem icon={Sparkles} label="Genesis Engine" href="/plan-gemini" active={pathname === "/plan-gemini"} />
            <NavItem icon={Mail} label="Comms Hub" href="/mail-sender" active={pathname === "/mail-sender"} />
          </div>
        </div>
        
        <div>
          <div className="flex items-center justify-between px-3 mb-4">
             <p className="text-[9px] font-black text-zinc-700 uppercase tracking-[0.3em]">Intelligence</p>
             <div className="w-8 h-[1px] bg-zinc-900" />
          </div>
          <div className="space-y-1">
            <NavItem icon={Database} label="Agent Cluster" href="#" />
            <NavItem icon={MapPin} label="Geospatial" href="#" />
            <NavItem icon={History} label="Archives" href="#" />
          </div>
        </div>
      </nav>

      {/* Telemetry Footer */}
      <div className="mt-auto pt-8 border-t border-white/5 space-y-6">
        <div className="px-3 py-4 rounded bg-zinc-900/30 border border-white/5 relative overflow-hidden group">
           <div className="absolute top-0 left-0 w-1 h-full bg-primary/20" />
           <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-[8px] font-black text-zinc-600 uppercase tracking-widest flex items-center gap-1.5">
                  <Terminal className="w-2.5 h-2.5" />
                  Uptime
                </span>
                <span className="text-[9px] font-mono text-primary">{uptime}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[8px] font-black text-zinc-600 uppercase tracking-widest flex items-center gap-1.5">
                  <Database className="w-2.5 h-2.5" />
                  Status
                </span>
                <span className="text-[8px] font-black text-emerald-500 uppercase tracking-widest">Nominal</span>
              </div>
           </div>
        </div>

        <div className="space-y-1">
          <NavItem icon={Heart} label="Support" href="/donate" active={pathname === "/donate"} />
          <NavItem icon={Settings} label="System" href="#" />
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-zinc-600 hover:text-rose-500 hover:bg-rose-500/5 transition-all group border border-transparent hover:border-rose-500/10">
            <LogOut className="w-[14px] h-[14px] group-hover:rotate-12 transition-transform" />
            <span className="text-[10px] font-black uppercase tracking-[0.1em]">Terminate</span>
          </button>
        </div>
      </div>
    </aside>
  );
};
