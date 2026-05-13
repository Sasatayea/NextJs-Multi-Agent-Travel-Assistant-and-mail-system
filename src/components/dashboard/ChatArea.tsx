"use client";

import React, { useState, useRef, useEffect } from "react";
import { Send, Sparkles, User, Paperclip, Mic, Command, Terminal } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import ReactMarkdown from "react-markdown";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  type?: "text" | "flights" | "hotels" | "itinerary";
  data?: any;
}

export const AIMessage = ({ content, role, isStreaming, type }: { content: string, role: "user" | "assistant", isStreaming?: boolean, type?: string }) => {
  if (type === "system") {
    return (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex justify-center my-10"
      >
        <div className="px-4 py-1.5 rounded bg-zinc-950 border border-white/5 text-[9px] font-black uppercase tracking-[0.3em] text-zinc-600 flex items-center gap-3 shadow-2xl">
          <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
          <span className="font-mono">{content}</span>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "flex gap-6 mb-12 last:mb-0",
        role === "user" ? "flex-row-reverse" : "flex-row"
      )}
    >
      <div className={cn(
        "w-9 h-9 rounded-lg flex items-center justify-center shrink-0 border transition-all duration-500",
        role === "assistant" 
          ? "bg-white border-zinc-200 shadow-[0_0_20px_rgba(129,140,248,0.2)]" 
          : "bg-zinc-900 border-white/5"
      )}>
        {role === "assistant" 
          ? <Sparkles className="w-4 h-4 text-zinc-950" /> 
          : <User className="w-4 h-4 text-zinc-500" />
        }
      </div>

      <div className={cn(
        "max-w-[85%] group relative",
        role === "user" ? "text-right" : "text-left"
      )}>
        <div className={cn(
          "flex items-center gap-3 mb-2",
          role === "user" ? "justify-end" : "justify-start"
        )}>
           <span className="text-[10px] font-black text-zinc-100 uppercase tracking-[0.2em] font-display">
             {role === "assistant" ? "VESPER CORE" : "OPERATOR"}
           </span>
           <div className="w-1 h-1 rounded-full bg-zinc-800" />
           <span className="text-[8px] font-mono text-zinc-600 uppercase tracking-widest">
             {role === "assistant" ? "VERIFIED" : "DEPLOYED"}
           </span>
        </div>

        <div className={cn(
          "inline-block relative",
          role === "user" 
            ? "bg-zinc-900/40 border border-white/5 rounded-xl px-6 py-4 text-zinc-200" 
            : "text-zinc-300"
        )}>
          {role === "user" && (
            <div className="absolute top-0 right-0 w-8 h-8 opacity-[0.03] pointer-events-none p-1">
              <Terminal className="w-full h-full" />
            </div>
          )}
          <div className="prose prose-premium prose-sm sm:prose-base max-w-none">
            <ReactMarkdown>{content}</ReactMarkdown>
            {isStreaming && (
              <motion.span 
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 0.8, repeat: Infinity }}
                className="inline-block w-1.5 h-4 bg-primary ml-1 translate-y-0.5"
              />
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export const ChatArea = ({ messages, onSend, isThinking }: { messages: Message[], onSend: (val: string) => void, isThinking?: boolean }) => {
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isThinking]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    onSend(input);
    setInput("");
  };

  return (
    <div className="flex flex-col h-full overflow-hidden relative bg-zinc-950/20">
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto px-8 py-10 space-y-4 scroll-smooth"
      >
        <AnimatePresence initial={false}>
          {messages.map((m) => (
            <AIMessage key={m.id} content={m.content} role={m.role} type={m.type} />
          ))}
        </AnimatePresence>
        
        {isThinking && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex gap-6"
          >
            <div className="w-8 h-8 rounded-lg bg-zinc-100 flex items-center justify-center shrink-0 border border-zinc-200 shadow-lg shadow-white/5">
              <Sparkles className="w-4 h-4 text-zinc-950 animate-pulse" />
            </div>
            <div className="flex items-center gap-3 text-[11px] font-bold text-zinc-500 uppercase tracking-[0.2em] bg-white/5 px-4 py-2 rounded-lg border border-white/5">
              <div className="flex gap-1">
                <span className="w-1 h-1 rounded-full bg-primary animate-bounce [animation-delay:-0.3s]" />
                <span className="w-1 h-1 rounded-full bg-primary animate-bounce [animation-delay:-0.15s]" />
                <span className="w-1 h-1 rounded-full bg-primary animate-bounce" />
              </div>
              Processing Intelligence...
            </div>
          </motion.div>
        )}
      </div>

      {/* Input Section */}
      <div className="p-8 border-t border-white/5 bg-[#0c0e14]/80 backdrop-blur-md">
        <div className="max-w-4xl mx-auto mb-6 flex flex-wrap gap-2">
          {[
            "Plan 5 days in Tokyo",
            "Flights to London",
            "Hotels in Cairo"
          ].map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => setInput(prompt)}
              className="px-3 py-1 rounded-md bg-zinc-900 border border-white/5 text-[10px] font-bold uppercase tracking-widest text-zinc-500 hover:text-zinc-100 hover:border-zinc-700 transition-all"
            >
              {prompt}
            </button>
          ))}
        </div>

        <form 
          onSubmit={handleSubmit}
          className="relative max-w-4xl mx-auto"
        >
          <div className="relative flex items-end gap-3 bg-zinc-900/50 border border-white/10 rounded-xl p-2.5 focus-within:border-primary/40 focus-within:ring-1 focus-within:ring-primary/20 transition-all duration-300">
            <button type="button" className="p-2 text-zinc-500 hover:text-zinc-300 transition-colors">
              <Paperclip className="w-4 h-4" />
            </button>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSubmit(e);
                }
              }}
              placeholder="Deploy operational request..."
              className="w-full bg-transparent border-none focus:ring-0 text-[13px] text-zinc-100 placeholder:text-zinc-600 resize-none py-2 px-1 min-h-[44px] max-h-[200px] leading-relaxed"
              rows={1}
            />
            <div className="flex items-center gap-2 pr-1">
              <div className="hidden sm:flex items-center gap-1.5 px-2 py-1 rounded border border-white/5 bg-zinc-950/50 text-[10px] font-bold text-zinc-600 uppercase tracking-tighter">
                <Command className="w-2.5 h-2.5" />
                <span>Enter</span>
              </div>
              <button 
                type="submit"
                disabled={!input.trim()}
                className={cn(
                  "p-2.5 rounded-lg transition-all duration-300",
                  input.trim() 
                    ? "bg-primary text-white shadow-[0_0_20px_rgba(99,102,241,0.3)]" 
                    : "bg-zinc-800 text-zinc-600"
                )}
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="flex items-center justify-between mt-4 px-1">
            <p className="text-[9px] font-bold text-zinc-700 uppercase tracking-[0.3em]">
              Vesper Operational Terminal • Alpha 2.0
            </p>
            <div className="flex items-center gap-4">
               <button type="button" className="text-[9px] font-bold text-zinc-600 hover:text-zinc-400 uppercase tracking-widest flex items-center gap-1.5 transition-colors">
                <Mic className="w-3 h-3" />
                Voice Auth
               </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
