import React, { useState } from "react";
import { BookOpen, ShieldCheck, Library, Menu, X, Landmark, Cpu, LogIn, LogOut, User, UserPlus } from "lucide-react";

interface NavbarProps {
  purchasedCount: number;
  onOpenLibrary: () => void;
  onOpenSupport: () => void;
  onScrollToExams: () => void;
  onOpenAdmin: () => void;
  currentUserEmail: string | null;
  onOpenAuth: (mode?: "login" | "register") => void;
  onLogout: () => void;
}

export default function Navbar({
  purchasedCount,
  onOpenLibrary,
  onOpenSupport,
  onScrollToExams,
  onOpenAdmin,
  currentUserEmail,
  onOpenAuth,
  onLogout,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-40 bg-slate-900/40 backdrop-blur-xl border-b border-white/10 text-white shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo Brand */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            <div className="p-2 bg-indigo-600 rounded-lg flex items-center justify-center font-bold text-white shadow-lg shadow-indigo-500/10">
              <Landmark className="h-5 w-5" />
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight text-white">
                Exam<span className="text-indigo-400">Prep</span>.Pro
              </span>
              <span className="text-[9px] font-extrabold block text-slate-500 -mt-1 tracking-widest uppercase">
                Secure DRM Solutions
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <button
              onClick={onScrollToExams}
              className="text-sm font-medium text-slate-300 hover:text-indigo-400 transition transition-colors duration-200"
            >
              Browse Exams
            </button>
            <div className="flex items-center space-x-1.5 text-slate-400">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
              <span className="text-xs font-semibold uppercase tracking-wider">DRM Vault Active</span>
            </div>
            <button
              onClick={onOpenSupport}
              className="text-sm font-medium text-slate-300 hover:text-indigo-400 transition transition-colors duration-200"
            >
              FAQ & Support
            </button>
            <button
              onClick={onOpenAdmin}
              className="text-xs font-bold text-indigo-400 hover:text-indigo-300 flex items-center gap-1.5 bg-indigo-500/5 hover:bg-indigo-505/10 border border-indigo-500/25 py-1.5 px-3 rounded-xl transition"
            >
              <Cpu className="h-3.5 w-3.5" />
              <span>Admin Panel</span>
            </button>
          </div>

          {/* User Account Controls & Library */}
          <div className="hidden md:flex items-center space-x-4">
            
            {/* Library Button */}
            <button
              onClick={onOpenLibrary}
              className="relative group flex items-center space-x-2 bg-white/5 border border-white/10 hover:bg-white/10 text-white px-4 py-2 rounded-full transition-all duration-300 font-medium text-xs tracking-wide uppercase"
            >
              <Library className="h-3.5 w-3.5 text-indigo-400" />
              <span>My Library</span>
              {purchasedCount > 0 && (
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-indigo-600 text-[10px] font-bold text-white ml-1">
                  {purchasedCount}
                </span>
              )}
            </button>

            {/* Authenticated/Unauthenticated display */}
            {currentUserEmail ? (
              <div className="flex items-center space-x-3 bg-slate-950/60 border border-white/10 px-3 py-1.5 rounded-2xl">
                <div className="flex flex-col text-right">
                  <span className="text-[9px] uppercase font-bold text-slate-500">Student Profile</span>
                  <span className="text-xs text-indigo-350 font-extrabold max-w-[120px] truncate select-all">
                    {currentUserEmail}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onLogout}
                  title="Sign Out"
                  className="p-1 px-2 bg-rose-550/10 border border-rose-500/20 rounded-lg hover:bg-rose-500/20 text-rose-400 hover:text-rose-300 transition text-[10px] uppercase font-bold flex items-center gap-1"
                >
                  <LogOut className="h-3 w-3" />
                  <span>Exit</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <button
                  type="button"
                  onClick={() => onOpenAuth("login")}
                  className="text-xs font-bold text-slate-200 hover:text-white px-3 py-2 transition flex items-center gap-1.5"
                >
                  <LogIn className="h-3.5 w-3.5" />
                  <span>Sign In</span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenAuth("register")}
                  className="text-xs font-black bg-indigo-600 hover:bg-indigo-550 text-white px-4 py-2 rounded-xl transition flex items-center gap-1.5 shadow-md shadow-indigo-600/10 select-none"
                >
                  <UserPlus className="h-3.5 w-3.5" />
                  <span>Register</span>
                </button>
              </div>
            )}

          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 focus:outline-none"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-slate-900 border-b border-slate-800 px-4 py-4 space-y-3 font-sans">
          
          {/* Mobile user state */}
          {currentUserEmail ? (
            <div className="bg-slate-950/80 border border-white/5 p-3 rounded-2xl flex items-center justify-between">
              <div>
                <span className="text-[9px] uppercase font-bold text-slate-500 block">Logged Student</span>
                <span className="text-xs text-indigo-400 font-extrabold">{currentUserEmail}</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  onLogout();
                  setMobileMenuOpen(false);
                }}
                className="py-1.5 px-3 bg-rose-500/10 rounded-xl text-rose-400 text-xs font-extrabold flex items-center gap-1.5 border border-rose-500/20"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Logout</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2 bg-slate-950/40 p-2 rounded-2xl">
              <button
                type="button"
                onClick={() => {
                  onOpenAuth("login");
                  setMobileMenuOpen(false);
                }}
                className="py-2 text-center text-xs text-slate-300 font-bold hover:text-white border border-white/10 rounded-xl"
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  onOpenAuth("register");
                  setMobileMenuOpen(false);
                }}
                className="py-2 text-center text-xs text-white bg-indigo-650 hover:bg-indigo-600 rounded-xl font-bold"
              >
                Create Account
              </button>
            </div>
          )}

          <button
            onClick={() => {
              onScrollToExams();
              setMobileMenuOpen(false);
            }}
            className="block w-full text-left py-2 px-3 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 text-sm font-medium"
          >
            Browse Exams
          </button>
          <div className="flex items-center space-x-2 py-2 px-3 rounded-lg text-slate-300 text-sm font-medium">
            <ShieldCheck className="h-4 w-4 text-emerald-400" />
            <span>Anti-Piracy Vault Active</span>
          </div>
          <button
            onClick={() => {
              onOpenSupport();
              setMobileMenuOpen(false);
            }}
            className="block w-full text-left py-2 px-3 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 text-sm font-medium"
          >
            FAQ & Support
          </button>
          <button
            onClick={() => {
              onOpenAdmin();
              setMobileMenuOpen(false);
            }}
            className="w-full text-left py-2 px-3 rounded-lg text-indigo-400 hover:text-indigo-300 hover:bg-slate-850 text-sm font-bold flex items-center gap-2"
          >
            <Cpu className="h-4 w-4 shrink-0" />
            <span>Admin Control Panel</span>
          </button>
          
          <div className="border-t border-slate-800 pt-3">
            <button
              onClick={() => {
                onOpenLibrary();
                setMobileMenuOpen(false);
              }}
              className="flex items-center justify-between w-full py-2.5 px-3 bg-indigo-650 hover:bg-indigo-600 text-white rounded-xl text-sm font-medium"
            >
              <div className="flex items-center space-x-2">
                <Library className="h-4 w-4" />
                <span>My Library Solutions</span>
              </div>
              <span className="bg-emerald-500 text-slate-950 font-bold px-2.5 py-0.5 rounded-full text-xs">
                {purchasedCount} Purchased
              </span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
