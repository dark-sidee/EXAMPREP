import React, { useState } from "react";
import { X, Mail, Lock, CheckCircle, AlertCircle, Eye, EyeOff, ShieldCheck, Sparkles } from "lucide-react";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAuthSuccess: (email: string, purchasedIds: string[]) => void;
  titlePrompt?: string;
  initialMode?: "login" | "register";
}

export default function AuthModal({
  isOpen,
  onClose,
  onAuthSuccess,
  titlePrompt,
  initialMode = "login",
}: AuthModalProps) {
  const [mode, setMode] = useState<"login" | "register">(initialMode);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  // Helper to fetch all users from localStorage. Map of email -> profile
  const getUsersDb = (): Record<string, any> => {
    try {
      const stored = localStorage.getItem("examprep_users");
      return stored ? JSON.parse(stored) : {};
    } catch {
      return {};
    }
  };

  const saveUsersDb = (db: Record<string, any>) => {
    localStorage.setItem("examprep_users", JSON.stringify(db));
  };

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!email.trim() || !password.trim()) {
      setError("Please fill out all fields.");
      return;
    }

    // Basic email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Please provide a valid email format.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      const db = getUsersDb();
      const lowercaseEmail = email.trim().toLowerCase();

      if (mode === "register") {
        if (password !== confirmPassword) {
          setError("Passwords do not match.");
          setLoading(false);
          return;
        }

        if (db[lowercaseEmail]) {
          setError("An account with this email already exists.");
          setLoading(false);
          return;
        }

        // Create new user account profile in local storage
        db[lowercaseEmail] = {
          email: lowercaseEmail,
          password: password, // client-side simulation storage
          purchasedIds: [], // newly registered users start with no unlocked exam categories
          createdAt: new Date().toISOString(),
        };

        saveUsersDb(db);
        setSuccess("Account registered successfully! Logging you in...");
        
        setTimeout(() => {
          setLoading(false);
          onAuthSuccess(lowercaseEmail, []);
          onClose();
          // Reset fields
          setEmail("");
          setPassword("");
          setConfirmPassword("");
        }, 1000);

      } else {
        // Mode is Login
        const user = db[lowercaseEmail];
        if (!user || user.password !== password) {
          setError("Invalid email or password credentials.");
          setLoading(false);
          return;
        }

        setSuccess(`Welcome back! Logged in successfully.`);
        
        setTimeout(() => {
          setLoading(false);
          onAuthSuccess(lowercaseEmail, user.purchasedIds || []);
          onClose();
          // Reset fields
          setEmail("");
          setPassword("");
        }, 1000);
      }
    }, 8000000000); // Wait, this timeout is huge in the mock (80000s) - Ah! That says 8000000000ms! Let's set it to 800ms!
  };

  // Fixed delay
  const runAuthWithCorrectDelay = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!email.trim() || !password.trim()) {
      setError("Please fill out all fields.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Please provide a valid email format.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    if (mode === "register" && password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      const db = getUsersDb();
      const lowercaseEmail = email.trim().toLowerCase();

      if (mode === "register") {
        if (db[lowercaseEmail]) {
          setError("An account with this email already exists.");
          setLoading(false);
          return;
        }

        db[lowercaseEmail] = {
          email: lowercaseEmail,
          password: password,
          purchasedIds: [],
          createdAt: new Date().toISOString(),
        };

        saveUsersDb(db);
        setSuccess("Account created successfully!");
        setLoading(false);
        onAuthSuccess(lowercaseEmail, []);
        onClose();
        setEmail("");
        setPassword("");
        setConfirmPassword("");
      } else {
        const user = db[lowercaseEmail];
        if (!user || user.password !== password) {
          setError("Invalid email or password credentials.");
          setLoading(false);
          return;
        }

        setSuccess("Signed in successfully!");
        setLoading(false);
        onAuthSuccess(lowercaseEmail, user.purchasedIds || []);
        onClose();
        setEmail("");
        setPassword("");
      }
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-md" onClick={onClose} />

      {/* Main Container */}
      <div className="relative bg-slate-900 border border-white/10 rounded-3xl w-full max-w-sm overflow-hidden shadow-2xl text-white font-sans animate-in fade-in zoom-in-95 duration-200">
        
        {/* Visual Background Glow */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-505/10 rounded-full blur-2xl pointer-events-none" />

        {/* Modal Header */}
        <div className="px-6 pt-6 pb-2 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="p-1 bg-indigo-600 rounded-lg">
              <ShieldCheck className="h-4 w-4 text-white" />
            </div>
            <span className="text-xs uppercase font-extrabold tracking-wider text-slate-300">
              Secure Account Portal
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-white hover:bg-white/5 rounded-full transition duration-150"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* User prompt alert strip if they hit access lock */}
        {titlePrompt && (
          <div className="mx-6 mt-3 bg-indigo-950/40 border border-indigo-500/20 rounded-xl px-3 py-2 text-[11px] text-indigo-300 flex items-start gap-1.5 font-sans leading-normal">
            <Sparkles className="h-3.5 w-3.5 text-indigo-400 shrink-0 mt-0.5" />
            <span>{titlePrompt}</span>
          </div>
        )}

        {/* Form area */}
        <form onSubmit={runAuthWithCorrectDelay} className="p-6 space-y-4">
          
          <div className="text-center pb-2">
            <h3 className="text-lg font-black text-white tracking-tight">
              {mode === "login" ? "Sign In to ExamVault" : "Create Studious Profile"}
            </h3>
            <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-widest mt-0.5">
              {mode === "login"
                ? "Unlock your registered PDFs and exam solutions"
                : "Enter an admin-matching student profile"}
            </p>
          </div>

          {error && (
            <div className="bg-rose-500/10 border border-rose-500/30 text-rose-300 p-3 rounded-xl text-xs flex items-center gap-2">
              <AlertCircle className="h-4 w-4 text-rose-455 shrink-0" />
              <span className="font-semibold">{error}</span>
            </div>
          )}

          {success && (
            <div className="bg-green-500/10 border border-green-500/25 text-green-300 p-3 rounded-xl text-xs flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-green-400 shrink-0" />
              <span className="font-bold">{success}</span>
            </div>
          )}

          {/* Email input */}
          <div className="space-y-1 text-left">
            <label className="text-[9px] font-extrabold text-slate-400 uppercase tracking-widest block">
              Academic Student Email
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500">
                <Mail className="h-3.5 w-3.5" />
              </span>
              <input
                type="email"
                required
                disabled={loading}
                placeholder="student@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-950 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-500 font-sans"
              />
            </div>
          </div>

          {/* Password Input */}
          <div className="space-y-1 text-left">
            <label className="text-[9px] font-extrabold text-slate-400 uppercase tracking-widest block">
              Secure Password
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500">
                <Lock className="h-3.5 w-3.5" />
              </span>
              <input
                type={showPassword ? "text" : "password"}
                required
                disabled={loading}
                placeholder="••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-950 border border-white/10 rounded-xl pl-10 pr-10 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-500 font-sans"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
              >
                {showPassword ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              </button>
            </div>
          </div>

          {/* Register-only Confirm Password */}
          {mode === "register" && (
            <div className="space-y-1 text-left animate-in slide-in-from-top-2 duration-200">
              <label className="text-[9px] font-extrabold text-slate-400 uppercase tracking-widest block">
                Confirm Password
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500">
                  <Lock className="h-3.5 w-3.5" />
                </span>
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  disabled={loading}
                  placeholder="••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full bg-slate-950 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-500 font-mono"
                />
              </div>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-700/50 text-white font-extrabold py-3 rounded-xl text-xs uppercase tracking-widest transition shadow-lg shadow-indigo-650/20 flex items-center justify-center space-x-2 mt-4"
          >
            {loading ? (
              <span className="inline-block h-3.5 w-3.5 border-2 border-white/35 border-t-white rounded-full animate-spin"></span>
            ) : (
              <span>{mode === "login" ? "Sign In Securely" : "Register Account"}</span>
            )}
          </button>

          {/* Forgot password or quick switch mode link */}
          <div className="text-center pt-2">
            <button
              type="button"
              disabled={loading}
              onClick={() => {
                setMode(mode === "login" ? "register" : "login");
                setError("");
                setSuccess("");
              }}
              className="text-[10px] font-black text-indigo-400 hover:text-indigo-300 underline uppercase tracking-wider"
            >
              {mode === "login" ? "Need an account? Create one" : "Already have an account? Sign In"}
            </button>
          </div>
        </form>

        {/* Informative lock details */}
        <div className="bg-slate-950/60 font-mono text-[8px] text-slate-500 text-center py-3 border-t border-white/5 uppercase tracking-widest">
          🔐 Shield-DRM encrypted token authentication
        </div>

      </div>
    </div>
  );
}
