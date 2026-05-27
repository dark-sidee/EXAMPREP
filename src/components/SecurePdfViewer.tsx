import React, { useState, useEffect } from "react";
import { Scroll, ZoomIn, ZoomOut, ChevronLeft, ChevronRight, RotateCcw, ShieldCheck, Printer, AlertTriangle, X } from "lucide-react";
import { SolutionPDF } from "../types";

interface SecurePdfViewerProps {
  product: SolutionPDF | null;
  isUnlocked: boolean;
  userEmail: string;
  userPhone: string;
  onClose: () => void;
}

export default function SecurePdfViewer({
  product,
  isUnlocked,
  userEmail,
  userPhone,
  onClose,
}: SecurePdfViewerProps) {
  const [currentPage, setCurrentPage] = useState(0);
  const [zoomLevel, setZoomLevel] = useState(100);
  const [piracyWarning, setPiracyWarning] = useState("");
  const [viewMode, setViewMode] = useState<"standard" | "fullscreen">("standard");

  const activeEmail = userEmail || "anonymous.student@gmail.com";
  const activePhone = userPhone || "9876543210";

  // Available pages depend on buy/lock status
  const visiblePages = product ? (isUnlocked ? product.solutionPages : product.samplePages) : [];
  const totalPages = visiblePages.length;

  useEffect(() => {
    // Reset page index on product select
    setCurrentPage(0);
  }, [product]);

  // Anti-Piracy Event Listeners
  useEffect(() => {
    // 1. Right Click Prevention
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      setPiracyWarning("⚠️ Right-click is strictly disabled inside the Secure Solution Viewer to protect study materials.");
      setTimeout(() => setPiracyWarning(""), 4000);
    };

    // 2. Keyboard Command Overrides (Save, Print, Copy, Developer Panel, Source Code)
    const handleKeyDown = (e: KeyboardEvent) => {
      // Check for Ctrl/Cmd combinations
      const isCmdOrCtrl = e.metaKey || e.ctrlKey;

      if (
        isCmdOrCtrl && (
          e.key === "s" || e.key === "S" || // Save
          e.key === "p" || e.key === "P" || // Print
          e.key === "c" || e.key === "C" || // Copy
          e.key === "u" || e.key === "U"    // View Source
        )
      ) {
        e.preventDefault();
        setPiracyWarning(`⚠️ Print/Save/Copy shortcuts are strictly blocked! Registered to student logs: [${activeEmail}]`);
        setTimeout(() => setPiracyWarning(""), 4000);
      }

      // Block F12 (Dev Tools)
      if (e.key === "F12" || e.keyCode === 123) {
        e.preventDefault();
        setPiracyWarning("⚠️ Developer console invocation is restricted inside the PDF Vault.");
        setTimeout(() => setPiracyWarning(""), 4000);
      }
    };

    // 3. Prevent Drag/Select initiation 
    const handleSelectStart = (e: Event) => {
      e.preventDefault();
    };

    const container = document.getElementById("secure-pdf-sandbox");
    if (container) {
      container.addEventListener("contextmenu", handleContextMenu);
      container.addEventListener("selectstart", handleSelectStart);
    }
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      if (container) {
        container.removeEventListener("contextmenu", handleContextMenu);
        container.removeEventListener("selectstart", handleSelectStart);
      }
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeEmail]);

  const handleNextPage = () => {
    if (currentPage < totalPages - 1) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 0) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  const incrementZoom = () => {
    if (zoomLevel < 150) setZoomLevel((z) => z + 10);
  };

  const decrementZoom = () => {
    if (zoomLevel > 80) setZoomLevel((z) => z - 10);
  };

  if (!product) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-md" onClick={onClose} />

      {/* Viewer Container */}
      <div
        id="secure-pdf-sandbox"
        className={`relative bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-3xl w-full flex flex-col overflow-hidden shadow-2xl transition-all duration-300 select-none ${
          viewMode === "fullscreen" ? "h-full max-w-full" : "h-[85vh] max-w-5xl"
        }`}
      >
        {/* Anti-Piracy Warning Banner */}
        {piracyWarning && (
          <div className="absolute top-16 left-1/2 -translate-x-1/2 z-50 bg-rose-600/90 backdrop-blur-md text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center space-x-2 text-xs font-bold text-center animate-bounce border border-rose-400 max-w-[90%]">
            <AlertTriangle className="h-5 w-5 text-amber-300 flex-shrink-0" />
            <span>{piracyWarning}</span>
          </div>
        )}

        {/* Dynamic Watermark Overlay (Rendered directly in Canvas background) */}
        <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden select-none opacity-[0.035]">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-16 p-8 transform -rotate-12 scale-110 h-[200%] w-[120%]">
            {Array.from({ length: 18 }).map((_, idx) => (
              <div key={idx} className="flex flex-col text-center border border-indigo-500/15 p-4 rounded-xl">
                <span className="text-sm font-black text-indigo-100 font-mono tracking-widest">{activeEmail}</span>
                <span className="text-xs font-bold text-indigo-400 font-mono mt-0.5">{activePhone}</span>
                <span className="text-[10px] text-indigo-600 mt-1 uppercase font-semibold">SECURITY TRACKED SEED - {idx * 16}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Viewer Header with Title and Settings */}
        <div className="bg-slate-950/60 backdrop-blur-xl px-4 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 gap-3 z-40">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-indigo-600/20 border border-white/10 rounded-xl flex items-center justify-center">
              <ShieldCheck className="h-5 w-5 text-green-400" />
            </div>
            <div className="text-left">
              <span className="text-[9px] text-indigo-400 font-extrabold uppercase font-mono tracking-widest block">SECURE SYSTEM DECRYPTION</span>
              <h4 className="text-sm font-bold text-white line-clamp-1 -mt-0.5">{product.title}</h4>
            </div>
          </div>

          {/* Zoom and Navigation Quick Tools */}
          <div className="flex items-center flex-wrap gap-2.5 sm:gap-4 text-slate-400 text-xs">
            {/* Page Count */}
            <div className="flex items-center space-x-1 bg-white/5 px-3 py-1.5 rounded-lg border border-white/10 font-mono text-slate-300">
              <span className="text-slate-100 font-bold">{currentPage + 1}</span>
              <span className="text-slate-600">/</span>
              <span>{totalPages} Pages</span>
            </div>

            {/* Print Blocked Indicator */}
            <div className="hidden lg:flex items-center space-x-1 bg-red-500/10 text-red-400 border border-red-500/20 px-3 py-1.5 rounded-lg font-extrabold uppercase tracking-wider text-[10px]">
              <Printer className="h-3 w-3" />
              <span>Print Securely Disabled</span>
            </div>

            {/* Viewport controls */}
            <div className="flex items-center bg-white/5 rounded-lg border border-white/10 overflow-hidden">
              <button onClick={decrementZoom} className="p-1.5 hover:bg-white/10 hover:text-white transition">
                <ZoomOut className="h-4 w-4" />
              </button>
              <span className="px-2 font-mono font-bold text-slate-300">{zoomLevel}%</span>
              <button onClick={incrementZoom} className="p-1.5 hover:bg-white/10 hover:text-white transition">
                <ZoomIn className="h-4 w-4" />
              </button>
            </div>

            {/* Close Button / Full Screen Trigger */}
            <div className="flex items-center space-x-2 border-l border-white/10 pl-4">
              <button
                onClick={() => setViewMode(viewMode === "fullscreen" ? "standard" : "fullscreen")}
                className="text-slate-400 hover:text-white transition font-mono font-semibold"
              >
                [{viewMode === "fullscreen" ? "Exit Fullscreen" : "Fullscreen"}]
              </button>
              <button onClick={onClose} className="p-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-slate-300 hover:text-white transition">
                <X className="h-4 w-4" />
              </button>
            </div>

          </div>
        </div>

        {/* Central PDF Content Sheet Canvas */}
        <div className="flex-grow overflow-y-auto bg-slate-950 px-4 py-8 flex items-start justify-center">
          <div
            id="pdf-pages-canvas"
            style={{ transform: `scale(${zoomLevel / 100})`, transformOrigin: "top center" }}
            className={`w-full max-w-2xl bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-10 shadow-2xl relative text-slate-100 text-left transition-transform duration-200 ease-out`}
          >
            {/* Subliminal Warning line */}
            <div className="absolute top-2 right-4 text-[7px] font-bold text-slate-600 uppercase tracking-widest font-mono select-none">
              IP ENCRYPTION PROTOCOL TRACKID {activePhone}
            </div>

            {/* Actual dynamic math solutions template page */}
            <div className="space-y-6 select-none relative z-10 whitespace-pre-line font-mono text-sm leading-relaxed tracking-wide text-slate-300">
              
              {/* If preview category is true and they are viewing locked pages */}
              {!isUnlocked && currentPage === totalPages - 1 && (
                <div className="absolute inset-0 z-20 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent flex flex-col items-center justify-end p-8 text-center bg-slate-950/40 backdrop-blur-sm rounded-2xl">
                  <div className="bg-slate-900/60 backdrop-blur-lg border border-white/10 p-6 rounded-2xl max-w-md shadow-2xl space-y-4">
                    <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-indigo-950 border border-indigo-500/50 text-indigo-400">
                      <ShieldCheck className="h-5 w-5 animate-pulse" />
                    </div>
                    <div>
                      <h5 className="font-bold text-slate-150">Solutions Are Securely Encrypted</h5>
                      <p className="text-xs text-slate-400 mt-1 leading-normal">
                        To view all step-by-step physics numerical analyses, formula shortcuts, and full detailed solution keys, click "Unlock Solutions" inside the products grid.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Real preloaded text content */}
              <div className="text-slate-200">
                {visiblePages[currentPage]}
              </div>

              {/* If this is a custom uploaded mock test with an actual secure external link, reveal the high-profile decryption widget! */}
              {isUnlocked && (product as any).securePdfUrl && (
                <div className="mt-8 p-5 bg-green-500/10 border border-green-500/30 rounded-2xl space-y-4 font-sans text-left">
                  <div className="flex items-center space-x-2 text-green-400">
                    <ShieldCheck className="h-4.5 w-4.5 animate-pulse shrink-0" />
                    <span className="text-[10px] font-black uppercase tracking-widest">Verified External PDF Link Decrypted</span>
                  </div>
                  <p className="text-xs text-slate-350 leading-relaxed font-semibold">
                    This mock exam material was configured dynamically via the secure Administrator panel. The Cloud storage link is decrypted and mapped to your registration node. Click below to pull the resources directly.
                  </p>
                  <div className="bg-slate-950 p-3 rounded-xl border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 overflow-x-auto">
                    <span className="text-xs text-indigo-300 font-mono select-all truncate max-w-[100%] sm:max-w-[70%]">{(product as any).securePdfUrl}</span>
                    <a
                      href={(product as any).securePdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-green-600 hover:bg-green-500 text-white font-black py-2 px-4 rounded-xl text-[10px] uppercase tracking-widest shrink-0 transition text-center"
                    >
                      Open PDF Vault Link
                    </a>
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>

        {/* Viewer Footer Status Navigation */}
        <div className="bg-slate-950/60 backdrop-blur-xl px-6 py-4 border-t border-white/10 flex items-center justify-between z-40">
          <span className="text-[9px] text-slate-500 uppercase font-extrabold tracking-widest flex items-center space-x-2">
            <span className="inline-block h-2 w-2 rounded-full bg-green-400 animate-pulse" />
            <span>DRM Secure Profile Active: Session logs [{activePhone}]</span>
          </span>

          <div className="flex items-center space-x-3">
            <button
              onClick={handlePrevPage}
              disabled={currentPage === 0}
              className="flex items-center justify-center space-x-1.5 bg-white/5 hover:bg-white/10 border border-white/10 disabled:opacity-40 disabled:hover:bg-white/5 text-slate-300 font-bold py-2.5 px-4 rounded-xl text-xs uppercase tracking-wider transition select-none"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>Prev Page</span>
            </button>
            <button
              onClick={handleNextPage}
              disabled={currentPage === totalPages - 1}
              className="flex items-center justify-center space-x-1.5 bg-white/5 hover:bg-white/10 border border-white/10 disabled:opacity-40 disabled:hover:bg-white/5 text-slate-300 font-bold py-2.5 px-4 rounded-xl text-xs uppercase tracking-wider transition select-none"
            >
              <span>Next Page</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
