"use client";

import React from "react";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { Mail, Send, User, MessageSquare, Sparkles, Clock, Loader2, Zap, Shield, Terminal } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function MailSenderPage() {
  const [prompt, setPrompt] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [isSending, setIsSending] = React.useState(false);
  const [status, setStatus] = React.useState<{ success?: boolean; message?: string } | null>(null);

  const handleSendReminder = async () => {
    if (!prompt) return;
    setIsSending(true);
    setStatus(null);

    try {
      const res = await fetch("/api/remind", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, email }),
      });
      const data = await res.json();
      setStatus(data);
    } catch (error) {
      setStatus({ success: false, message: "CRITICAL_ERROR: Connection failed." });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <main className="flex h-screen bg-[#0c0e14] overflow-hidden text-white font-outfit relative">
      <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary/10 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-violet-500/5 blur-[150px] rounded-full pointer-events-none" />
      
      <Sidebar />
      
      <section className="flex-1 flex flex-col relative overflow-y-auto z-10">
        <header className="h-20 border-b border-white/5 flex items-center justify-between px-10 bg-[#0c0e14]/60 backdrop-blur-xl sticky top-0 z-20">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded bg-zinc-900 border border-white/5 flex items-center justify-center">
               <Mail className="w-4 h-4 text-primary" />
            </div>
            <div>
              <h2 className="text-[12px] font-black uppercase tracking-[0.3em] text-white font-display">
                Communications Hub
              </h2>
              <p className="text-[8px] font-mono text-zinc-500 uppercase tracking-widest mt-0.5">Secure Channel • Alpha-01</p>
            </div>
          </div>
          <div className="flex items-center gap-6">
             <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[9px] font-black text-zinc-500 uppercase tracking-widest">Signal: Strong</span>
             </div>
             <div className="w-[1px] h-4 bg-white/10" />
             <div className="text-[10px] font-mono text-zinc-600">LN_SEC_COORD: 40.7128° N</div>
          </div>
        </header>

        <div className="max-w-5xl mx-auto w-full p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-7 space-y-10"
            >
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-primary/10 border border-primary/20 text-[9px] font-black text-primary uppercase tracking-[0.2em] font-mono">
                  Agent Protocol: Remind-v2
                </div>
                <h1 className="text-4xl font-black text-white tracking-tight font-display uppercase leading-none">
                  Smart <span className="text-primary">Intelligence</span> <br /> Reminders
                </h1>
                <p className="text-zinc-500 text-lg leading-relaxed max-w-xl">
                  Deploy specific reminder protocols. Our agents will process the request, synchronize with your timeline, and ensure zero-latency delivery.
                </p>
              </div>

              <div className="space-y-8 bg-zinc-900/20 border border-white/5 p-10 rounded-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-[0.02] pointer-events-none">
                   <Terminal className="w-40 h-40" />
                </div>

                <div className="space-y-3">
                  <label className="text-[9px] font-black uppercase tracking-[0.3em] text-zinc-600 font-mono ml-1">Operational Directive</label>
                  <div className="relative">
                    <MessageSquare className="absolute left-5 top-5 w-4 h-4 text-zinc-700" />
                    <textarea 
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      placeholder="e.g., Remind me to check my Tokyo flight status tomorrow at 10 AM"
                      className="w-full bg-zinc-950/50 border border-white/5 rounded-xl py-5 pl-14 pr-6 focus:border-primary/40 focus:ring-1 focus:ring-primary/20 outline-none transition-all resize-none min-h-[160px] text-sm text-zinc-100 placeholder:text-zinc-700 font-medium"
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-[9px] font-black uppercase tracking-[0.3em] text-zinc-600 font-mono ml-1">Destination Node (Email)</label>
                  <div className="relative">
                    <User className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-700" />
                    <input 
                      type="email" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Defaults to authorized account"
                      className="w-full bg-zinc-950/50 border border-white/5 rounded-xl py-5 pl-14 pr-6 focus:border-primary/40 focus:ring-1 focus:ring-primary/20 outline-none transition-all text-sm text-zinc-100 placeholder:text-zinc-700 font-medium"
                    />
                  </div>
                </div>

                {status && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={cn(
                      "p-5 rounded-xl text-[11px] font-black uppercase tracking-widest font-mono",
                      status.success ? "bg-emerald-500/5 text-emerald-500 border border-emerald-500/20" : "bg-rose-500/5 text-rose-500 border border-rose-500/20"
                    )}
                  >
                    {status.success ? "DEPLOYMENT_SUCCESS: " : "ERROR_DETECTED: "}
                    {status.message}
                  </motion.div>
                )}

                <div className="flex items-center justify-between pt-4">
                  <div className="flex items-center gap-3 text-[10px] font-bold text-zinc-600 uppercase tracking-widest font-mono">
                    <Clock className="w-3.5 h-3.5 text-primary" />
                    Real-time Scheduling
                  </div>
                  <button 
                    onClick={handleSendReminder}
                    disabled={isSending || !prompt}
                    className="bg-zinc-100 px-10 py-4 rounded font-black text-[10px] text-zinc-950 uppercase tracking-[0.2em] flex items-center gap-3 hover:bg-white active:scale-95 transition-all disabled:opacity-30 disabled:scale-100 shadow-2xl shadow-white/5"
                  >
                    {isSending ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Send className="w-3.5 h-3.5" />
                    )}
                    Deploy Reminder
                  </button>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-5 space-y-8"
            >
              <div className="bg-zinc-900/10 border border-white/5 p-8 rounded-2xl space-y-8 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-zinc-800" />
                
                <div>
                   <h3 className="text-[11px] font-black text-zinc-100 uppercase tracking-[0.3em] font-display mb-6">Security Protocols</h3>
                   <div className="space-y-4">
                      {[
                        { icon: Shield, label: "End-to-End Encryption", status: "Active" },
                        { icon: Zap, label: "Quantum Resilient", status: "Enabled" },
                        { icon: Sparkles, label: "Neural Validation", status: "Processing" }
                      ].map((item, i) => (
                        <div key={i} className="flex items-center justify-between p-4 rounded bg-zinc-950/50 border border-white/5">
                           <div className="flex items-center gap-3">
                              <item.icon className="w-3.5 h-3.5 text-zinc-600" />
                              <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">{item.label}</span>
                           </div>
                           <span className="text-[9px] font-mono text-primary uppercase">{item.status}</span>
                        </div>
                      ))}
                   </div>
                </div>

                <div className="pt-8 border-t border-white/5">
                   <h3 className="text-[11px] font-black text-zinc-100 uppercase tracking-[0.3em] font-display mb-4">Node Telemetry</h3>
                   <div className="space-y-1.5">
                      <div className="flex justify-between text-[10px] font-mono text-zinc-600">
                         <span>CPU_LOAD</span>
                         <span>12.4%</span>
                      </div>
                      <div className="w-full h-1 bg-zinc-900 rounded-full overflow-hidden">
                         <div className="h-full bg-primary w-[12.4%]" />
                      </div>
                   </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}
