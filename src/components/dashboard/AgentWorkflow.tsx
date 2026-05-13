"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, Circle, Loader2, Sparkles, User, Plane, Hotel, ClipboardList, Activity, Cpu, Zap, Radio } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

type AgentStatus = "waiting" | "active" | "completed" | "error";

interface AgentCardProps {
  name: string;
  role: string;
  status: AgentStatus;
  icon: any;
  delay?: number;
}

const AgentCard = ({ name, role, status, icon: Icon, delay = 0 }: AgentCardProps) => {
  const [metrics, setMetrics] = useState({ load: 0, sync: 0 });

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics({
        load: Math.floor(Math.random() * 30) + (status === "active" ? 60 : 5),
        sync: Math.floor(Math.random() * 10) + 90
      });
    }, 2000);
    return () => clearInterval(interval);
  }, [status]);

  const statusConfig = {
    waiting: { color: "text-zinc-600", bg: "bg-zinc-900/40", border: "border-white/5", label: "IDLE", accent: "bg-zinc-800" },
    active: { color: "text-primary", bg: "bg-primary/5", border: "border-primary/40", label: "ACTIVE", accent: "bg-primary" },
    completed: { color: "text-emerald-400", bg: "bg-emerald-400/5", border: "border-emerald-400/20", label: "READY", accent: "bg-emerald-500" },
    error: { color: "text-rose-400", bg: "bg-rose-400/5", border: "border-rose-400/20", label: "FAIL", accent: "bg-rose-500" },
  };

  const config = statusConfig[status];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay }}
      className={cn(
        "relative flex flex-col p-4 rounded-xl border transition-all duration-700 overflow-hidden group",
        config.bg,
        config.border,
        status === "active" && "shadow-[0_0_30px_rgba(99,102,241,0.15)] ring-1 ring-primary/30"
      )}
    >
      {/* Background Tech Pattern */}
      <div className="absolute top-0 right-0 p-2 opacity-[0.03] group-hover:opacity-[0.07] transition-opacity">
        <Cpu className="w-16 h-16 rotate-12" />
      </div>

      <div className="flex items-center justify-between mb-4">
        <div className={cn(
          "w-9 h-9 rounded-lg border flex items-center justify-center transition-all duration-500",
          status === "active" ? "bg-primary text-white border-primary shadow-[0_0_15px_rgba(99,102,241,0.5)]" : "bg-zinc-950 text-zinc-500 border-white/5"
        )}>
          <Icon className="w-4.5 h-4.5" />
        </div>
        <div className="flex flex-col items-end">
          <div className={cn("text-[8px] font-black tracking-[0.2em] mb-0.5", config.color)}>
            {config.label}
          </div>
          <div className="flex gap-0.5">
             {[1, 2, 3].map(i => (
               <div key={i} className={cn("w-1 h-1 rounded-full", i <= (status === "active" ? 3 : status === "completed" ? 3 : 1) ? config.accent : "bg-zinc-800")} />
             ))}
          </div>
        </div>
      </div>

      <div className="mb-4">
        <h3 className="text-[12px] font-black text-zinc-100 uppercase tracking-tight mb-0.5">{name}</h3>
        <p className="text-[9px] text-zinc-500 font-bold uppercase tracking-widest">{role}</p>
      </div>

      {/* Metrics Row */}
      <div className="mt-auto pt-3 border-t border-white/5 flex items-center justify-between">
        <div className="space-y-1">
          <p className="text-[7px] font-black text-zinc-600 uppercase tracking-widest">Load</p>
          <div className="flex items-center gap-1.5">
            <div className="w-12 h-1 bg-zinc-800 rounded-full overflow-hidden">
              <motion.div 
                className={cn("h-full", config.accent)}
                animate={{ width: `${metrics.load}%` }}
              />
            </div>
            <span className="text-[8px] font-mono text-zinc-500">{metrics.load}%</span>
          </div>
        </div>
        <div className="text-right">
          <p className="text-[7px] font-black text-zinc-600 uppercase tracking-widest mb-0.5">Sync</p>
          <p className="text-[9px] font-mono text-zinc-400">{metrics.sync}.0</p>
        </div>
      </div>

      {status === "active" && (
        <motion.div 
          className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent -translate-x-full"
          animate={{ translateX: ["100%", "-100%"] }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        />
      )}
    </motion.div>
  );
};

export const AgentWorkflow = ({ statuses }: { statuses: Record<string, AgentStatus> }) => {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-zinc-900 border border-white/5 flex items-center justify-center">
            <Radio className="w-4 h-4 text-primary animate-pulse" />
          </div>
          <div>
            <h2 className="text-[11px] font-black text-zinc-100 uppercase tracking-[0.3em]">Compute Cluster Status</h2>
            <p className="text-[8px] text-zinc-500 font-bold uppercase tracking-widest">Real-time Node Telemetry</p>
          </div>
        </div>
        <div className="flex items-center gap-4 bg-zinc-900/50 px-3 py-1.5 rounded-lg border border-white/5">
          <div className="flex items-center gap-2">
            <div className="relative">
              <span className="block w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span className="absolute inset-0 w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
            </div>
            <span className="text-[9px] font-black text-zinc-300 uppercase tracking-widest">Systems Nominal</span>
          </div>
          <div className="w-[1px] h-3 bg-white/10" />
          <div className="flex items-center gap-2 text-zinc-500">
            <Zap className="w-3 h-3" />
            <span className="text-[9px] font-black uppercase tracking-widest">Direct Link</span>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <AgentCard 
          name="Supervisor" 
          role="Global Orchestrator" 
          status={statuses.supervisor || "waiting"} 
          icon={Sparkles}
          delay={0}
        />
        <AgentCard 
          name="Planner" 
          role="Stratagem Analysis" 
          status={statuses.planner || "waiting"} 
          icon={ClipboardList}
          delay={0.1}
        />
        <AgentCard 
          name="Aviation" 
          role="Logistics Engine" 
          status={statuses.flight || "waiting"} 
          icon={Plane}
          delay={0.2}
        />
        <AgentCard 
          name="Habitation" 
          role="Asset Management" 
          status={statuses.hotel || "waiting"} 
          icon={Hotel}
          delay={0.3}
        />
      </div>
    </div>
  );
};
