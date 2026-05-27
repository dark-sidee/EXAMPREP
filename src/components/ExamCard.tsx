import React from "react";
import { ExamCategory } from "../types";
import LucideIcon from "./LucideIcon";
import { ChevronRight } from "lucide-react";

interface ExamCardProps {
  key?: string;
  exam: ExamCategory;
  isSelected: boolean;
  onSelect: () => void;
}

export default function ExamCard({ exam, isSelected, onSelect }: ExamCardProps) {
  return (
    <div
      onClick={onSelect}
      id={`exam-card-${exam.id}`}
      className={`group relative overflow-hidden rounded-2xl p-6 cursor-pointer border transition-all duration-300 transform hover:-translate-y-1 ${
        isSelected
          ? "bg-indigo-500/10 border-indigo-500/50 backdrop-blur-md ring-1 ring-indigo-500/50 shadow-xl shadow-indigo-500/5"
          : "bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20 backdrop-blur-sm shadow-md"
      }`}
    >
      {/* Glow Effect when selected */}
      {isSelected && (
        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none" />
      )}

      {/* Header with Icon and Badge */}
      <div className="flex items-start justify-between mb-4">
        <div className={`p-3 rounded-xl transition-all duration-300 ${
          isSelected
            ? "bg-indigo-600 text-white"
            : "bg-white/5 border border-white/5 text-slate-300 group-hover:bg-slate-800 group-hover:text-white"
        }`}>
          <LucideIcon name={exam.icon} className="h-6 w-6" />
        </div>
        
        {exam.badge && (
          <span className={`text-[10px] uppercase tracking-wider font-extrabold px-2.5 py-1 rounded-full ${
            isSelected
              ? "bg-indigo-500/20 text-indigo-300 border border-indigo-500/30"
              : "bg-white/5 text-slate-400 border border-white/5"
          }`}>
            {exam.badge}
          </span>
        )}
      </div>

      {/* Title */}
      <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-indigo-400 transition-colors duration-200">
        {exam.name}
      </h3>
      
      {/* Subtitle / Full Name */}
      <p className="text-xs font-semibold text-indigo-400 mt-1 uppercase tracking-wider">
        {exam.fullName}
      </p>

      {/* Description */}
      <p className="text-slate-400 text-sm mt-3 line-clamp-2 leading-relaxed">
        {exam.description}
      </p>

      {/* Action / Subject Counts */}
      <div className="mt-5 border-t border-white/10 pt-4 flex items-center justify-between">
        <span className="text-[10px] text-slate-500 font-extrabold uppercase tracking-widest font-mono">
          {exam.subjectStreams.length - 1} Subject Streams
        </span>
        <span className={`flex items-center text-xs font-semibold gap-1 transition-all duration-200 ${
          isSelected ? "text-indigo-400 hover:text-indigo-300" : "text-slate-400 group-hover:text-slate-200"
        }`}>
          <span>Select Exam</span>
          <ChevronRight className={`h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5 ${
            isSelected ? "translate-x-0.5" : ""
          }`} />
        </span>
      </div>
    </div>
  );
}
