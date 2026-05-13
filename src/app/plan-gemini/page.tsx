"use client";

import React from "react";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { 
  Sparkles, 
  Brain, 
  Zap, 
  Globe, 
  Compass, 
  Loader2, 
  CheckCircle2, 
  ListTodo, 
  Terminal,
  ChevronRight,
  FileText,
  Command
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ReactMarkdown from "react-markdown";

export default function PlanGeminiPage() {
  const [task, setTask] = React.useState("");
  const [isPlanning, setIsPlanning] = React.useState(false);
  const [result, setResult] = React.useState<any>(null);
  const [activeTab, setActiveTab] = React.useState<"results" | "summary">("results");

  const handleStartPlan = async () => {
    if (!task) return;
    setIsPlanning(true);
    setResult(null);
    setActiveTab("results");

    try {
      const res = await fetch("/api/plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ task }),
      });
      const data = await res.json();
      setResult(data);
    } catch (error) {
      console.error("Planning error:", error);
    } finally {
      setIsPlanning(false);
    }
  };

  return (
    <main className="flex h-screen bg-[#0c0e14] overflow-hidden text-zinc-100 relative">
      <Sidebar />
      
      <section className="flex-1 flex flex-col relative overflow-y-auto custom-scrollbar z-10">
        {/* Dynamic Background Glows */}
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/10 blur-[160px] rounded-full pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-500/5 blur-[150px] rounded-full pointer-events-none" />
        <div className="absolute top-[20%] right-[-10%] w-[40%] h-[40%] bg-violet-500/5 blur-[140px] rounded-full pointer-events-none" />

        <header className="h-14 border-b border-white/5 flex items-center justify-between px-8 bg-[#0c0e14]/60 backdrop-blur-xl sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-primary shadow-[0_0_12px_rgba(129,140,248,0.8)] animate-pulse" />
            <h2 className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-100 font-display">Genesis Engine</h2>
          </div>
          <div className="flex items-center gap-6 text-[9px] font-bold text-zinc-500 uppercase tracking-widest">
            <span className="flex items-center gap-1.5"><Zap className="w-3 h-3 text-primary" /> Gemini 1.5 L0</span>
            <div className="w-[1px] h-3 bg-white/5" />
            <span className="flex items-center gap-1.5"><Brain className="w-3 h-3 text-zinc-400" /> Multi-Step Reasoning</span>
          </div>
        </header>

        <div className="max-w-7xl mx-auto w-full p-6 md:p-12 relative z-10">
          {/* Hero Section */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-20">
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="lg:col-span-7 space-y-10"
            >
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-zinc-900/50 border border-white/5 text-primary text-[9px] font-black uppercase tracking-[0.2em] font-mono">
                  <Sparkles className="w-3 h-3" />
                  Stratagem Protocol v2.4
                </div>
                <h1 className="text-5xl md:text-7xl font-black leading-[0.95] tracking-tighter text-white font-display">
                  ENGINEER <br />
                  <span className="text-primary italic">TOTAL IMMERSION</span>
                </h1>
                <p className="text-lg text-zinc-500 leading-relaxed max-w-xl font-medium">
                  Deploy high-fidelity travel architectures. Gemini Core decomposes your vision into logical operational phases, simulating every vector for maximum reliability.
                </p>
              </div>
              
              <div className="relative group max-w-2xl">
                <div className="relative bg-zinc-900/40 border border-white/10 rounded-xl overflow-hidden focus-within:border-primary/40 focus-within:ring-1 focus-within:ring-primary/20 transition-all duration-500 shadow-2xl backdrop-blur-sm">
                  <textarea 
                    value={task}
                    onChange={(e) => setTask(e.target.value)}
                    placeholder="Input mission parameters (e.g. 5 days in Tokyo, focus on subterranean culture...)"
                    className="w-full bg-transparent py-6 px-8 focus:outline-none transition-all resize-none min-h-[180px] text-lg text-zinc-100 placeholder:text-zinc-700 font-medium leading-relaxed"
                  />
                  <div className="flex items-center justify-between px-8 py-5 bg-zinc-950/40 border-t border-white/5">
                    <div className="flex items-center gap-2 text-[9px] font-black text-zinc-600 uppercase tracking-widest font-mono">
                      <Command className="w-3 h-3" />
                      <span>Awaiting parameters</span>
                    </div>
                    <button 
                      onClick={handleStartPlan}
                      disabled={isPlanning || !task}
                      className="bg-zinc-100 px-8 py-3 rounded font-black text-zinc-950 text-[10px] uppercase tracking-[0.2em] flex items-center gap-2.5 hover:bg-white transition-all disabled:opacity-30 shadow-[0_0_30px_rgba(255,255,255,0.1)] active:scale-95"
                    >
                      {isPlanning ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Processing</span>
                        </>
                      ) : (
                        <>
                          <Zap className="w-4 h-4 fill-zinc-950" />
                          <span>Initialize Plan</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-5"
            >
              <div className="bg-zinc-900/20 rounded-xl border border-white/5 h-full min-h-[450px] flex flex-col overflow-hidden shadow-2xl relative backdrop-blur-md">
                <div className="p-5 border-b border-white/5 bg-zinc-950/50 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <Terminal className="w-4 h-4 text-zinc-600" />
                    <span className="text-[10px] font-black text-zinc-600 uppercase tracking-widest font-mono">Logic Monitor</span>
                  </div>
                  <div className="flex gap-1.5 opacity-30">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  </div>
                </div>
                
                <div className="flex-1 p-6 font-mono text-sm overflow-y-auto custom-scrollbar bg-black/20">
                  <AnimatePresence mode="popLayout">
                    {isPlanning ? (
                      <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="space-y-3"
                      >
                        <p className="text-primary animate-pulse font-bold">{">"} INITIALIZING AGENTIC WORKFLOW...</p>
                        <p className="text-white/40">{">"} ANALYZING PROMPT PARAMETERS...</p>
                        <p className="text-white/40">{">"} CALLING GEMINI-1.5-FLASH-LLM...</p>
                        <div className="flex items-center gap-3 py-6">
                          <Brain className="w-8 h-8 text-primary animate-pulse" />
                          <div className="space-y-1">
                            <div className="h-1 w-40 bg-white/5 rounded-full overflow-hidden">
                              <motion.div 
                                initial={{ x: "-100%" }}
                                animate={{ x: "100%" }}
                                transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                                className="h-full w-full bg-primary shadow-[0_0_10px_rgba(129,140,248,0.5)]"
                              />
                            </div>
                            <p className="text-[9px] text-primary/60 uppercase tracking-[0.2em] font-black">Synthesizing Logic</p>
                          </div>
                        </div>
                      </motion.div>
                    ) : result ? (
                      <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="space-y-4"
                      >
                        <p className="text-emerald-500 font-bold">{">"} PLAN GENERATED SUCCESSFULLY</p>
                        <p className="text-white/60">{">"} EXECUTION STEPS: {result.steps?.length}</p>
                        <div className="space-y-2 pt-2 border-t border-white/5">
                          {result.steps?.map((step: string, i: number) => (
                            <div key={i} className="flex items-center gap-2 text-white/40 text-[11px]">
                              <ChevronRight className="w-3 h-3 text-primary" />
                              <span>{step}</span>
                            </div>
                          ))}
                        </div>
                        <p className="text-primary mt-6 animate-pulse font-bold">{">"} ALL SYSTEMS GO.</p>
                      </motion.div>
                    ) : (
                      <div className="h-full flex flex-col items-center justify-center opacity-20">
                        <Compass className="w-12 h-12 mb-4 text-zinc-500" />
                        <p className="text-center font-black uppercase tracking-widest text-[9px] text-zinc-500">Awaiting Deployment Parameters...</p>
                      </div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Results Section */}
          <AnimatePresence mode="wait">
            {result && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-12"
              >
                <div className="flex items-center justify-between border-b border-white/5 pb-4">
                  <div className="flex items-center gap-12">
                    <button 
                      onClick={() => setActiveTab("results")}
                      className={`text-[10px] font-black uppercase tracking-[0.4em] pb-4 border-b-2 transition-all font-display ${activeTab === 'results' ? 'border-primary text-zinc-100' : 'border-transparent text-zinc-600 hover:text-zinc-300'}`}
                    >
                      LOGS
                    </button>
                    <button 
                      onClick={() => setActiveTab("summary")}
                      className={`text-[10px] font-black uppercase tracking-[0.4em] pb-4 border-b-2 transition-all font-display ${activeTab === 'summary' ? 'border-primary text-zinc-100' : 'border-transparent text-zinc-600 hover:text-zinc-300'}`}
                    >
                      REPORT
                    </button>
                  </div>
                  <div className="flex items-center gap-3 text-[9px] font-black text-zinc-600 uppercase tracking-widest font-mono">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    <span>Verified Intelligence Node</span>
                  </div>
                </div>

                {activeTab === "results" ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-20">
                    {result.results?.map((res: any, i: number) => (
                      <motion.div 
                        key={i}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className="bg-zinc-900/20 border border-white/5 p-8 rounded-xl group hover:border-primary/40 transition-all duration-500 shadow-2xl relative overflow-hidden"
                      >
                        <div className="absolute top-0 left-0 w-1 h-full bg-primary opacity-0 group-hover:opacity-40 transition-opacity" />
                        
                        <div className="flex items-start justify-between mb-8">
                          <div className="space-y-2">
                            <span className="text-[9px] font-black text-primary uppercase tracking-[0.4em] font-mono">VECTOR {i+1}</span>
                            <h4 className="text-lg font-black text-zinc-100 uppercase tracking-tight group-hover:text-white transition-colors font-display leading-tight">{res.step}</h4>
                          </div>
                          <div className="w-12 h-12 rounded bg-zinc-950/50 border border-white/5 flex items-center justify-center shadow-inner">
                            <CheckCircle2 className="w-5 h-5 text-emerald-500/20 group-hover:text-emerald-500 transition-colors" />
                          </div>
                        </div>
                        <div className="p-6 rounded bg-zinc-950/60 border border-white/5 text-[13px] text-zinc-400 leading-relaxed font-mono shadow-inner group-hover:text-zinc-300 transition-colors">
                          {res.result}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.99 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="premium-glass p-12 md:p-20 rounded-2xl relative overflow-hidden shadow-2xl mb-20"
                  >
                    <div className="absolute top-0 right-0 p-12 opacity-[0.03] pointer-events-none">
                      <FileText className="w-80 h-80" />
                    </div>
                    <div className="relative z-10 prose prose-premium max-w-none">
                      <ReactMarkdown>{result.summary}</ReactMarkdown>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </main>
  );
}
