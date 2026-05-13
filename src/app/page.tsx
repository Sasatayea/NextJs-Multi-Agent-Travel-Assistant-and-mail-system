"use client";

import React, { useState } from "react";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { ChatArea } from "@/components/dashboard/ChatArea";
import { AgentWorkflow } from "@/components/dashboard/AgentWorkflow";
import { FlightCard, HotelCard, ItineraryCard } from "@/components/dashboard/TravelCards";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Activity, Map as MapIcon, Globe, ClipboardList, Shield, Zap, Search } from "lucide-react";
import ReactMarkdown from "react-markdown";

export default function Dashboard() {
  const [messages, setMessages] = useState<any[]>([
    {
      id: "1",
      role: "assistant",
      content: "System initialized. Vesper Core standing by. Deploy operational parameters for your next expedition.",
    }
  ]);
  const [isThinking, setIsThinking] = useState(false);
  const [agentStatuses, setAgentStatuses] = useState<any>({
    supervisor: "waiting",
    planner: "waiting",
    flight: "waiting",
    hotel: "waiting",
  });

  const handleSendMessage = async (val: string) => {
    const userMsg = { id: Date.now().toString(), role: "user", content: val };
    setMessages(prev => [...prev, userMsg]);

    setIsThinking(true);
    setAgentStatuses({ supervisor: "active", planner: "waiting", flight: "waiting", hotel: "waiting" });

    try {
      // 1. Supervisor Phase
      setMessages(prev => [...prev, {
        id: "s1", role: "assistant",
        content: "--- INITIALIZING SUPERVISOR PROTOCOL ---",
        type: "system"
      }]);

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: val }),
      });

      const data = await response.json();
      if (data.error) throw new Error(data.error);

      // 2. Decision & Agent Selection
      setMessages(prev => [...prev, {
        id: "s2", role: "assistant",
        content: `DELEGATION: ${data.agent.toUpperCase()} | STATUS: ANALYZING`,
        type: "system"
      }]);

      // Simulate the "Planning/Searching" phase
      setAgentStatuses((prev: any) => ({ ...prev, supervisor: "completed", [data.agent]: "active" }));

      setTimeout(() => {
        setAgentStatuses((prev: any) => ({ ...prev, [data.agent]: "completed" }));
        setIsThinking(false);

        // 3. Completion Phase
        setMessages(prev => [...prev, {
          id: "s3", role: "assistant",
          content: `--- ${data.agent.toUpperCase()} TASK FINALIZED ---`,
          type: "system"
        }]);

        setMessages(prev => [...prev, {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: data.content,
          type: data.agent,
          data: data.structuredData
        }]);
      }, 1500);

    } catch (error: any) {
      console.error("Chat Error:", error);
      setIsThinking(false);
      setAgentStatuses((prev: any) => ({ ...prev, supervisor: "error" }));
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: "assistant",
        content: "Operational failure. Vesper Core unable to coordinate with child agents. Restarting session...",
      }]);
    }
  };

  return (
    <main className="flex h-screen bg-[#0c0e14] overflow-hidden text-zinc-100 relative">
      {/* Dynamic Background Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-500/5 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute top-[30%] right-[-5%] w-[30%] h-[30%] bg-violet-500/5 blur-[120px] rounded-full pointer-events-none" />

      <Sidebar />

      <section className="flex-1 flex flex-col relative z-10">
        {/* Header */}
        <header className="h-14 border-b border-white/5 flex items-center justify-between px-8 bg-[#0c0e14]/60 backdrop-blur-xl z-20">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2.5">
              <div className="w-2 h-2 rounded-full bg-primary shadow-[0_0_12px_rgba(129,140,248,0.8)] animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-100 font-display">Vesper Terminal</span>
            </div>
            <div className="h-4 w-[1px] bg-white/5" />
            <div className="flex items-center gap-4 text-zinc-500">
              <div className="flex items-center gap-1.5">
                <Zap className="w-3 h-3 text-primary/50" />
                <span className="text-[9px] font-bold uppercase tracking-widest">Low Latency</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Shield className="w-3 h-3 text-primary/50" />
                <span className="text-[9px] font-bold uppercase tracking-widest">Encrypted</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded border border-white/5 bg-zinc-900/40 hover:border-primary/30 transition-colors group cursor-pointer">
              <Search className="w-3 h-3 text-zinc-500 group-hover:text-primary transition-colors" />
              <span className="text-[9px] font-black text-zinc-500 uppercase tracking-widest">Global Search</span>
              <kbd className="text-[9px] font-black text-zinc-700 bg-zinc-950 px-1 rounded border border-white/5">⌘K</kbd>
            </div>
            <div className="w-8 h-8 rounded bg-white flex items-center justify-center border border-white/10 group cursor-pointer hover:bg-primary transition-all shadow-[0_0_15px_rgba(129,140,248,0.15)]">
              <Globe className="w-4 h-4 text-zinc-950 group-hover:rotate-12 group-hover:text-white transition-all" />
            </div>
          </div>
        </header>

        <div className="flex-1 flex overflow-hidden">
          {/* Left Column: Chat */}
          <div className="flex-1 flex flex-col border-r border-white/5 bg-[#0c0e14]/20">
            <ChatArea
              messages={messages}
              onSend={handleSendMessage}
              isThinking={isThinking}
            />
          </div>

          {/* Right Column: Workflow & Results */}
          <div className="w-[480px] bg-[#0c0e14]/40 flex flex-col p-8 overflow-y-auto relative backdrop-blur-sm">
            <div className="relative z-10">
              <div className="mb-10">
                <AgentWorkflow statuses={agentStatuses} />
              </div>

              <div className="space-y-8">
                <div className="flex items-center justify-between border-b border-white/5 pb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="p-1.5 bg-zinc-900/50 rounded border border-white/5">
                      <Sparkles className="w-3.5 h-3.5 text-primary" />
                    </div>
                    <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-zinc-400 font-display">Tactical Intel</h3>
                  </div>
                  <span className="text-[9px] font-black text-zinc-600 uppercase tracking-widest bg-zinc-900/50 px-2 py-0.5 rounded border border-white/5">Verified</span>
                </div>

                <AnimatePresence mode="wait">
                  {messages.filter(m => m.role === "assistant" && m.type).length > 0 ? (
                    <div className="space-y-8 pb-10">
                      {messages.filter(m => m.role === "assistant" && m.type).map((m, idx) => (
                        <motion.div
                          key={m.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: idx * 0.1 }}
                          className="space-y-8"
                        >
                          {m.type === "flight" && <FlightCard data={m.data || { airline: "SEARCHING...", price: "CHECKING" }} />}
                          {m.type === "hotel" && <HotelCard data={m.data || { name: "SECURED ASSET", price: "VERIFYING" }} />}
                          {m.type === "planner" && (
                            <div className="space-y-6">
                              <div className="flex items-center gap-3">
                                <ClipboardList className="w-4 h-4 text-zinc-600" />
                                <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-400 font-display">Strategic Analysis</h4>
                              </div>
                              <div className="premium-glass p-8 rounded-xl prose prose-premium prose-sm max-w-none">
                                <ReactMarkdown>{m.content}</ReactMarkdown>
                              </div>
                            </div>
                          )}
                          {(m.type === "flight" || m.type === "hotel") && (
                            <div className="p-6 rounded-lg bg-zinc-950/40 border border-white/5 relative overflow-hidden group shadow-xl">
                              <div className="absolute top-0 left-0 w-1 h-full bg-primary opacity-50" />
                              <p className="text-[8px] font-black text-zinc-600 uppercase tracking-[0.3em] mb-4 font-mono">Operational Insights</p>
                              <div className="text-[13px] text-zinc-400 leading-relaxed prose prose-premium max-w-none prose-sm">
                                <ReactMarkdown>{m.content}</ReactMarkdown>
                              </div>
                            </div>
                          )}
                        </motion.div>
                      ))}
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center py-32 text-center opacity-30">
                      <div className="w-12 h-12 rounded border border-dashed border-zinc-500 mb-6 flex items-center justify-center">
                        <Activity className="w-5 h-5 animate-pulse text-zinc-500" />
                      </div>
                      <p className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500">Awaiting Deployment Commands</p>
                    </div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}