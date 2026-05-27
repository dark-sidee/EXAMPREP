import React from "react";
import { SolutionPDF } from "../types";
import { FileText, Star, ShieldCheck, Lock, Unlock, Eye, Sparkles } from "lucide-react";
import { EXAM_CATEGORIES } from "../data";
import LucideIcon from "./LucideIcon";

interface ProductCardProps {
  product: SolutionPDF;
  isPurchased: boolean;
  onBuy: () => void;
  onRead: () => void;
  examName: string;
  key?: string;
}

export default function ProductCard({
  product,
  isPurchased,
  onBuy,
  onRead,
  examName,
}: ProductCardProps) {
  // Folder classification details
  const folderNames: Record<string, string> = {
    pyq: "Year-wise PYQs",
    mock: "Premium Mocks",
    book: "Premium Books",
    tips: "Tricks & Tips",
  };

  const category = EXAM_CATEGORIES.find((cat) => cat.id === product.examId);
  const categoryIconName = category ? category.icon : "FileText";

  const handleCardClick = () => {
    if (!isPurchased) {
      onBuy();
    } else {
      onRead();
    }
  };

  return (
    <div
      id={`product-card-${product.id}`}
      onClick={handleCardClick}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border transition-all duration-300 transform md:hover:-translate-y-1 cursor-pointer ${
        isPurchased
          ? "bg-emerald-500/5 border-emerald-500/30 hover:border-emerald-500/50 shadow-xl shadow-emerald-500/5"
          : "bg-slate-900/40 border-slate-800 hover:border-indigo-500/30 shadow-lg"
      }`}
    >
      {/* Locked Glassmorphic Overlay for Visual Feedback */}
      {!isPurchased && (
        <div className="absolute inset-x-0 bottom-0 top-0 bg-slate-950/20 backdrop-blur-[1px] group-hover:backdrop-blur-0 transition-all duration-300 z-[1] pointer-events-none" />
      )}

      {/* Folder Name Badge top-left */}
      <div className="absolute top-4 left-4 z-10">
        <span className="text-[9px] uppercase font-mono px-2 py-1 rounded bg-slate-900/90 text-indigo-400 border border-indigo-500/20 backdrop-blur-sm font-bold tracking-wider">
          {folderNames[product.categoryFolder] || "PDF Solutions"}
        </span>
      </div>

      {/* Subject Badge top-right */}
      <div className="absolute top-4 right-4 z-10">
        <span className={`text-[10px] uppercase font-mono px-2.5 py-1 rounded font-extrabold tracking-wider border ${
          product.subject === "Physics"
            ? "bg-cyan-950/90 text-cyan-400 border-cyan-800/40 backdrop-blur-sm"
            : product.subject === "Chemistry"
            ? "bg-amber-950/90 text-amber-400 border-amber-800/40 backdrop-blur-sm"
            : product.subject === "Mathematics"
            ? "bg-fuchsia-955/90 text-fuchsia-400 border-fuchsia-800/40 backdrop-blur-sm"
            : "bg-emerald-955/90 text-emerald-400 border-emerald-800/40 backdrop-blur-sm"
        }`}>
          {product.subject}
        </span>
      </div>

      {/* Main Card Content */}
      <div className={`p-6 pt-16 flex-1 flex flex-col ${!isPurchased ? "opacity-60 group-hover:opacity-85 transition-opacity" : ""}`}>
        {/* Singular Category Icon at the Top of Card Content */}
        <div className="mb-4 mt-1">
          <div className="inline-flex p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300 shadow-sm">
            <LucideIcon name={categoryIconName} className="h-5 w-5" />
          </div>
        </div>

        {/* Year Badge and Stats Row */}
        <div className="flex items-center space-x-2 text-slate-500 text-xs font-mono font-bold mb-3">
          <span className="bg-white/5 text-slate-300 px-2 py-0.5 border border-white/10 rounded">
            {product.yearRange}
          </span>
          <span>•</span>
          <span>{product.pages} Pages</span>
          <span>•</span>
          <span>{product.size}</span>
        </div>

        {/* Title */}
        <h3 className="text-base font-extrabold text-white tracking-tight group-hover:text-indigo-400 transition-colors duration-200 line-clamp-2">
          {product.title}
        </h3>

        {/* Rating and Reviews Row */}
        <div className="flex items-center space-x-2 mt-2">
          <div className="flex items-center text-amber-500">
            <Star className="h-4 w-4 fill-amber-500" />
            <span className="text-xs font-extrabold ml-1 text-slate-200">{product.rating}</span>
          </div>
          <span className="text-slate-500 text-xs font-medium">
            ({product.reviewCount} reviews)
          </span>
        </div>

        {/* Description */}
        <p className="text-slate-400 text-xs mt-4 leading-relaxed line-clamp-3 font-semibold">
          {product.description}
        </p>

        {/* Highlights Bullets */}
        <ul className="mt-5 space-y-2 border-t border-white/5 pt-4" aria-label="Solution Highlights">
          {product.highlights.slice(0, 3).map((highlight, index) => (
            <li key={index} className="flex items-start text-xs text-slate-450 font-semibold">
              <span className="text-indigo-400 mr-2 flex-shrink-0 mt-0.5">✓</span>
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Bottom Action Section */}
      <div className={`p-6 border-t z-10 ${
        isPurchased ? "bg-emerald-500/5 border-emerald-500/20" : "bg-white/[0.02] border-white/5"
      }`}>
        <div className="flex items-center justify-between gap-4">
          
          {/* Status Label to indicate Locked/Unlocked */}
          <div className="flex flex-col">
            <span className="text-slate-505 text-[9px] uppercase font-bold tracking-widest">
              Access Level
            </span>
            <div className="flex items-center space-x-1.5 mt-0.5">
              {isPurchased ? (
                <>
                  <Unlock className="h-3.5 w-3.5 text-emerald-400" />
                  <span className="text-xs font-black uppercase text-emerald-400 tracking-wider">Unlocked</span>
                </>
              ) : (
                <>
                  <Lock className="h-3.5 w-3.5 text-slate-400" />
                  <span className="text-xs font-black uppercase text-slate-400 tracking-wider">Locked</span>
                </>
              )}
            </div>
          </div>

          {/* Action Button */}
          {isPurchased ? (
            <button
              onClick={(e) => {
                e.stopPropagation(); // prevent double clicking
                onRead();
              }}
              className="flex-1 max-w-[210px] flex items-center justify-center space-x-2 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold py-3 px-4 rounded-xl transition-all shadow-md shadow-emerald-990/40 text-[10px] uppercase tracking-wider animate-pulse"
            >
              <Eye className="h-3.5 w-3.5" />
              <span>Read Solutions</span>
            </button>
          ) : (
            <button
              onClick={(e) => {
                e.stopPropagation(); // prevent double clicking
                onBuy();
              }}
              className="flex-1 max-w-[210px] flex items-center justify-center space-x-1 bg-gradient-to-r from-indigo-600 to-indigo-505 hover:from-indigo-500 hover:to-indigo-400 text-white font-extrabold py-3 px-2 rounded-xl transition-all shadow-md text-[10px] uppercase tracking-wider"
            >
              <Lock className="h-3 w-3 text-indigo-200" />
              <span>Unlock Vault</span>
            </button>
          )}

        </div>

        {/* Protective Watermarking Watermark Tag */}
        <div className="mt-3 flex items-center justify-center space-x-1 text-[9px] text-slate-500 uppercase font-black tracking-widest text-center">
          <ShieldCheck className={isPurchased ? "h-3 text-green-400" : "h-3 text-indigo-400"} />
          <span>Watermark Mapped</span>
        </div>
      </div>
    </div>
  );
}
