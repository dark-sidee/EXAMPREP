import React from "react";
import { X, Library, ShieldCheck, Eye, Compass, Heart, AlertCircle } from "lucide-react";
import { SolutionPDF } from "../types";

interface LibraryModalProps {
  purchasedProducts: SolutionPDF[];
  isOpen: boolean;
  onClose: () => void;
  onReadProduct: (product: SolutionPDF) => void;
  onNavigateToCatalog: () => void;
}

export default function LibraryModal({
  purchasedProducts,
  isOpen,
  onClose,
  onReadProduct,
  onNavigateToCatalog,
}: LibraryModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-md" onClick={onClose} />

      {/* Box */}
      <div className="relative bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl text-white">
        
        {/* Header */}
        <div className="bg-slate-950/60 backdrop-blur-md px-6 py-4 flex items-center justify-between border-b border-white/10">
          <div className="flex items-center space-x-2.5">
            <Library className="h-5 w-5 text-indigo-400" />
            <div>
              <h4 className="text-sm font-extrabold uppercase tracking-widest text-white">Academic Library Shelf</h4>
              <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">Accessible watermarked files for the active session</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition">
            <X className="h-4 w-4 text-slate-400 hover:text-white" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 max-h-[60vh] overflow-y-auto">
          {purchasedProducts.length === 0 ? (
            /* Empty State Container */
            <div className="py-12 text-center space-y-4">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-xl bg-white/5 border border-white/10 text-slate-400">
                <Compass className="h-8 w-8" />
              </div>
              <div className="space-y-1 font-sans">
                <p className="text-base font-bold text-slate-200 uppercase tracking-wide">Your Study Library Shelf is Empty</p>
                <p className="text-xs text-slate-450 max-w-sm mx-auto leading-relaxed">
                  Unlock fully-curated, verified step-by-step competitive JEE, NEET and math solution files to access them in this dynamic shelf instantly.
                </p>
              </div>
              <button
                onClick={() => {
                  onNavigateToCatalog();
                  onClose();
                }}
                className="inline-flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-2.5 px-5 rounded-xl transition text-xs tracking-wider uppercase mt-3"
              >
                <span>Browse Solution Catalogs</span>
              </button>
            </div>
          ) : (
            /* Solutions active lists */
            <div className="space-y-4 font-sans">
              <div className="p-3 bg-green-500/10 border border-green-500/30 rounded-xl flex items-start space-x-2.5 text-green-300 text-xs text-left">
                <ShieldCheck className="h-4.5 w-4.5 text-green-400 flex-shrink-0 mt-0.5" />
                <p className="leading-relaxed font-semibold uppercase tracking-wider text-[10px]">
                  Anti-piracy systems are active. Direct distribution, screenshot captures, or PDF source scraping will trigger automated security protocol bans.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                {purchasedProducts.map((prod) => (
                  <div
                    key={prod.id}
                    className="bg-white/5 border border-white/10 hover:border-indigo-500/30 p-4 rounded-xl flex flex-col justify-between transition-all"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-[9px] uppercase font-mono font-bold bg-white/5 border border-white/10 text-indigo-300 px-2 py-0.5 rounded">
                          {prod.subject}
                        </span>
                        <span className="text-[10px] font-mono text-slate-500">{prod.yearRange}</span>
                      </div>
                      <h5 className="font-bold text-sm text-slate-200 mt-2.5 line-clamp-1">{prod.title}</h5>
                      <p className="text-[10px] uppercase font-extrabold tracking-widest text-slate-500 mt-1">{prod.pages} Pages • DRM Secured</p>
                    </div>

                    <button
                      onClick={() => {
                        onReadProduct(prod);
                        onClose();
                      }}
                      className="mt-4 w-full flex items-center justify-center space-x-1.5 bg-indigo-600/20 hover:bg-indigo-600 border border-indigo-500/30 text-indigo-200 hover:text-white font-extrabold py-2 px-3 rounded-lg text-xs uppercase tracking-wider transition-all"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>View Secure Document</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer info lock indicator */}
        <div className="bg-slate-950/60 backdrop-blur-md px-6 py-4 flex items-center justify-between border-t border-white/10 text-xs text-slate-500">
          <span className="uppercase tracking-wider text-[10px] font-extrabold text-slate-600">Active Session Library Shelf v1.0</span>
          <div className="flex items-center space-x-1">
            <ShieldCheck className="h-3.5 w-3.5 text-green-400 animate-pulse" />
            <span className="font-mono text-[9px] uppercase tracking-widest font-extrabold">Anti-Piracy Protected</span>
          </div>
        </div>

      </div>
    </div>
  );
}
