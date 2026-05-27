import React from "react";
import { ShieldCheck, BookMarked, DownloadCloud, Sparkles, CheckCircle2 } from "lucide-react";

interface HeroProps {
  onBrowseExams: () => void;
}

export default function Hero({ onBrowseExams }: HeroProps) {
  return (
    <div className="relative overflow-hidden bg-slate-950 text-white pt-16 pb-20 sm:pt-24 sm:pb-28">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(99,102,241,0.15),transparent_50%)]" />
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-indigo-500/15 rounded-full blur-3xl" />
      
      {/* Structural grid background lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Anti-Piracy Notice Badge */}
        <div className="inline-flex items-center space-x-2 bg-slate-900/40 backdrop-blur-xl border border-white/10 px-4 py-2 rounded-full text-indigo-300 text-xs font-semibold mb-8 tracking-wider animate-pulse">
          <ShieldCheck className="h-4 w-4 text-green-400" />
          <span>SECURED VAULT-HARDENED ANTI-PIRACY TECHNOLOGY IS LIVE</span>
        </div>

        {/* Hero Headlines */}
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white max-w-5xl mx-auto leading-tight">
          Unlock Top Ranks: <br />
          <span className="text-indigo-400">The Ultimate Vault for JEE, NEET, CUET, CEE, IAT, ISI & CMI</span>
        </h1>

        <p className="mt-6 text-base sm:text-lg text-slate-400 max-w-3xl mx-auto leading-relaxed">
          Get instant access to step-by-step verifiable solutions, Premium Mocks, and Curated Premium Books to secure your seat in top colleges.
        </p>

        {/* Action Button & Trust indicators */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
          <button
            onClick={onBrowseExams}
            className="w-full sm:w-auto px-8 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl shadow-2xl shadow-indigo-500/30 active:scale-95 transition-all text-sm uppercase tracking-wider flex items-center justify-center space-x-3 group"
          >
            <span>Browse Solutions</span>
            <BookMarked className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </button>
          
          <div className="flex items-center space-x-2 text-xs uppercase tracking-widest text-slate-500 font-bold">
            <CheckCircle2 className="h-4 w-4 text-green-400" />
            <span>Anti-Piracy Encrypted</span>
          </div>
        </div>

        {/* Dynamic Trust Badges Grid */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto border-t border-white/5 pt-10 px-4">
          <div className="text-center group bg-white/5 border border-white/10 backdrop-blur-sm p-5 rounded-2xl transition hover:border-indigo-500/30">
            <div className="text-xl sm:text-2xl font-bold text-white group-hover:text-indigo-400 transition">
              Step-by-Step
            </div>
            <div className="text-[10px] text-slate-500 mt-1 uppercase font-extrabold tracking-widest">
              Proofs & Handwritings
            </div>
          </div>
          <div className="text-center group bg-white/5 border border-white/10 backdrop-blur-sm p-5 rounded-2xl transition hover:border-indigo-500/30">
            <div className="text-xl sm:text-2xl font-bold text-indigo-300 group-hover:text-amber-400 transition font-mono">
              ₹219 - ₹499
            </div>
            <div className="text-[10px] text-slate-500 mt-1 uppercase font-extrabold tracking-widest">
              No High Cost Subscriptions
            </div>
          </div>
          <div className="text-center group bg-white/5 border border-white/10 backdrop-blur-sm p-5 rounded-2xl transition hover:border-indigo-500/30">
            <div className="text-xl sm:text-2xl font-bold text-emerald-400 group-hover:text-emerald-300 transition">
              100% Protected
            </div>
            <div className="text-[10px] text-slate-500 mt-1 uppercase font-extrabold tracking-widest">
              Secure Stream-Only DRM
            </div>
          </div>
          <div className="text-center group bg-white/5 border border-white/10 backdrop-blur-sm p-5 rounded-2xl transition hover:border-indigo-500/30">
            <div className="text-xl sm:text-2xl font-bold text-white group-hover:text-rose-400 transition">
              SME Verified
            </div>
            <div className="text-[10px] text-slate-500 mt-1 uppercase font-extrabold tracking-widest">
              No AI Hallucinations
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
