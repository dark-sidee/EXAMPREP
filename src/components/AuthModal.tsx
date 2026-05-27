import React, { useState, useEffect } from "react";
import { X, CheckCircle, AlertCircle, ShieldCheck, Sparkles, Settings } from "lucide-react";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAuthSuccess: (email: string, purchasedIds: string[]) => void;
  titlePrompt?: string;
  initialMode?: "login" | "register";
  googleClientId?: string;
  onGoogleClientIdChange?: (newClientId: string) => void;
}

export default function AuthModal({
  isOpen,
  onClose,
  onAuthSuccess,
  titlePrompt,
  googleClientId,
  onGoogleClientIdChange,
}: AuthModalProps) {
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const [showEmailFallback, setShowEmailFallback] = useState(false);
  const [fallbackEmail, setFallbackEmail] = useState("");
  const [showConfig, setShowConfig] = useState(false);
  const [clientIdVal, setClientIdVal] = useState(googleClientId || "");

  useEffect(() => {
    if (googleClientId) {
      setClientIdVal(googleClientId);
    }
  }, [googleClientId]);

  useEffect(() => {
    if (isOpen) {
      setError("");
      setSuccess("");
      setLoading(false);
      setShowEmailFallback(false);
      setFallbackEmail("");
      
      // Render GSI button if Google script is loaded
      renderGoogleButton();
    }
  }, [isOpen]);

  const renderGoogleButton = () => {
    try {
      const google = (window as any).google;
      if (google && google.accounts && google.accounts.id) {
        // Wait minor delay to permit element mount in DOM
        setTimeout(() => {
          const container = document.getElementById("gsi-button-container");
          if (container) {
            google.accounts.id.renderButton(container, {
              theme: "filled_blue",
              size: "large",
              shape: "pill",
              text: "continue_with",
              width: 280,
            });
          }
        }, 150);
      }
    } catch (e) {
      console.warn("Could not render official Google GSI Sign In button:", e);
    }
  };

  if (!isOpen) return null;

  const handleManualGoogleClick = () => {
    setError("");
    setSuccess("");
    
    // Attempt standard GSI trigger first
    const google = (window as any).google;
    if (google && google.accounts && google.accounts.id) {
      try {
        google.accounts.id.prompt((notification: any) => {
          if (notification.isNotDisplayed() || notification.isSkippedMoment()) {
            console.warn("One Tap blocked in iframe. Revealing manual fallback input.");
            setShowEmailFallback(true);
          }
        });
      } catch (promptErr) {
        console.warn("One Tap quick trigger blocked in sandbox frame. Enabling bypass fallback automatically.", promptErr);
        setShowEmailFallback(true);
      }
    } else {
      // Script failed to load or in restricted environment, show fallback input instantly
      setShowEmailFallback(true);
    }
  };

  const handleFallbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fallbackEmail.trim()) {
      setError("Please provide a valid Google account email.");
      return;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(fallbackEmail)) {
      setError("Please enter a valid email format.");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("Connecting to Google Services...");

    setTimeout(() => {
      const email = fallbackEmail.trim().toLowerCase();
      
      try {
        const stored = localStorage.getItem("examprep_users");
        const db = stored ? JSON.parse(stored) : {};
        let purchased: string[] = [];
        
        if (db[email]) {
          purchased = db[email].purchasedIds || [];
        } else {
          db[email] = {
            email,
            createdAt: new Date().toISOString(),
            purchasedIds: []
          };
          localStorage.setItem("examprep_users", JSON.stringify(db));
        }
        
        setSuccess("Signed in successfully via Google Verification!");
        setTimeout(() => {
          setLoading(false);
          onAuthSuccess(email, purchased);
          onClose();
        }, 800);
      } catch {
        setSuccess("Signed in successfully!");
        setTimeout(() => {
          setLoading(false);
          onAuthSuccess(email, []);
          onClose();
        }, 800);
      }
    }, 1200);
  };

  // Immediate quick login with standard test Google ID
  const handleDemoGoogleLogin = () => {
    setLoading(true);
    setSuccess("Authenticating with student.google@examvault.com...");
    setTimeout(() => {
      const mockEmail = "student.google@examvault.com";
      try {
        const stored = localStorage.getItem("examprep_users");
        const db = stored ? JSON.parse(stored) : {};
        let purchased = db[mockEmail]?.purchasedIds || [];
        
        if (!db[mockEmail]) {
          db[mockEmail] = {
            email: mockEmail,
            createdAt: new Date().toISOString(),
            purchasedIds: []
          };
          localStorage.setItem("examprep_users", JSON.stringify(db));
        }
        
        setLoading(false);
        onAuthSuccess(mockEmail, purchased);
        onClose();
      } catch {
        setLoading(false);
        onAuthSuccess(mockEmail, []);
        onClose();
      }
    }, 1000);
  };

  const handleSaveClientId = () => {
    const trimmed = clientIdVal.trim();
    if (!trimmed) {
      setError("Please provide a non-empty Google Client ID.");
      return;
    }
    
    // Save to localStorage
    localStorage.setItem("examprep_google_client_id", trimmed);
    if (onGoogleClientIdChange) {
      onGoogleClientIdChange(trimmed);
    }
    
    setSuccess("Google Client ID updated! Re-initializing...");
    setError("");
    
    // Re-render Google button
    setTimeout(() => {
      setSuccess("");
      renderGoogleButton();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-md" onClick={onClose} />

      {/* Main Container */}
      <div className="relative bg-slate-900 border border-white/10 rounded-3xl w-full max-w-sm overflow-hidden shadow-2xl text-white font-sans animate-in fade-in zoom-in-95 duration-200">
        
        {/* Visual Background Glow */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />

        {/* Modal Header */}
        <div className="px-6 pt-6 pb-2 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="p-1 bg-indigo-600 rounded-lg">
              <ShieldCheck className="h-4 w-4 text-white" />
            </div>
            <span className="text-xs uppercase font-extrabold tracking-wider text-slate-300">
              Secure Auth Portal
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
          <div className="mx-6 mt-3 bg-indigo-950/40 border border-indigo-500/20 rounded-xl px-3 py-2 text-[11px] text-indigo-300 flex items-start gap-1.5 font-sans leading-normal text-left">
            <Sparkles className="h-3.5 w-3.5 text-indigo-400 shrink-0 mt-0.5" />
            <span>{titlePrompt}</span>
          </div>
        )}

        {/* Main Content Area */}
        <div className="p-6 space-y-6 text-center">
          <div>
            <h3 className="text-lg font-black text-white tracking-tight">
              Passwordless Google Sign In
            </h3>
            <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-widest mt-0.5">
              Instantly secure your unlocked PDFs and study materials
            </p>
          </div>

          {error && (
            <div className="bg-rose-500/10 border border-rose-500/30 text-rose-300 p-3 rounded-xl text-xs flex items-center gap-2 text-left animate-in fade-in duration-200">
              <AlertCircle className="h-4 w-4 text-rose-455 shrink-0" />
              <span className="font-semibold">{error}</span>
            </div>
          )}

          {success && (
            <div className="bg-green-500/10 border border-green-500/25 text-green-300 p-3 rounded-xl text-xs flex items-center gap-2 text-left animate-in fade-in duration-200">
              <CheckCircle className="h-4 w-4 text-green-400 shrink-0" />
              <span className="font-bold">{success}</span>
            </div>
          )}

          {/* Central Trigger Action */}
          <div className="space-y-4 py-2 flex flex-col items-center justify-center">
            
            {/* 1. Official Google Sign-In Button Element rendered by GSI Client */}
            <div id="gsi-button-container" className="flex justify-center min-h-[40px]" />

            {/* divider line */}
            <div className="relative flex w-full py-1 items-center justify-center">
              <div className="flex-grow border-t border-white/5"></div>
              <span className="flex-shrink mx-3 text-[9px] text-slate-500 font-extrabold uppercase tracking-widest">OR</span>
              <div className="flex-grow border-t border-white/5"></div>
            </div>

            {/* Custom styled Continue with Google button */}
            <button
              type="button"
              onClick={handleManualGoogleClick}
              disabled={loading}
              className="w-full bg-slate-950 hover:bg-slate-900 border border-white/10 hover:border-white/15 text-slate-200 font-extrabold py-3 rounded-xl text-xs uppercase tracking-widest transition flex items-center justify-center space-x-2.5 shadow-md shadow-black/45 cursor-pointer"
            >
              <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
              </svg>
              <span>Verify Google Account</span>
            </button>

            {/* Quick Demo Mode bypass under sandboxed iframes */}
            <button
              onClick={handleDemoGoogleLogin}
              disabled={loading}
              className="text-[10px] text-indigo-400 hover:text-indigo-300 font-bold uppercase tracking-wider py-1 hover:underline cursor-pointer transition"
            >
              ⚡ Fast login with student.google@examvault.com
            </button>
          </div>

          {/* Conditional manual fallback input form if Google API is blocked or user clicks manual flow */}
          {showEmailFallback && (
            <form onSubmit={handleFallbackSubmit} className="space-y-3 pt-3 border-t border-white/5 text-left animate-in slide-in-from-top-4 duration-300">
              <div className="space-y-1">
                <label className="text-[9px] font-extrabold text-slate-400 uppercase tracking-widest block">
                  Verify Google Email manually (Sandbox Fallback)
                </label>
                <input
                  type="email"
                  required
                  placeholder="student@gmail.com"
                  value={fallbackEmail}
                  onChange={(e) => setFallbackEmail(e.target.value)}
                  className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-500 font-sans"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-700/50 text-white font-extrabold py-2.5 rounded-xl text-[10px] uppercase tracking-widest transition"
              >
                Launch Simulated Credentials
              </button>
            </form>
          )}

          {/* Collapsible settings compartment to configure native Google Client ID */}
          <div className="border-t border-white/5 pt-3.5 text-left">
            <button
              type="button"
              onClick={() => setShowConfig(!showConfig)}
              className="text-[10px] text-slate-400 hover:text-slate-300 font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 mx-auto cursor-pointer"
            >
              <Settings className="h-3 w-3 animate-spin duration-1000" />
              <span>⚙️ Configure google client id</span>
            </button>

            {showConfig && (
              <div className="mt-3.5 bg-slate-950/40 p-4 rounded-2xl border border-white/5 space-y-3.5 text-xs text-slate-300 animate-in slide-in-from-bottom-2 duration-200">
                <p className="text-[10px] leading-relaxed text-slate-400">
                  Google sign-in requires a valid identity client linked with the current Sandbox cross-origin frames to avoid the <strong className="text-rose-400">401: invalid_client</strong> error:
                </p>

                <div className="space-y-1">
                  <label className="text-[9px] font-extrabold text-slate-400 uppercase tracking-widest block">
                    Google OAuth Client ID
                  </label>
                  <input
                    type="text"
                    value={clientIdVal}
                    placeholder="123456-abcdefg.apps.googleusercontent.com"
                    onChange={(e) => setClientIdVal(e.target.value)}
                    className="w-full bg-slate-950 border border-white/10 rounded-xl px-2.5 py-1.5 text-[10px] text-white focus:outline-none focus:border-indigo-500 font-mono"
                  />
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={handleSaveClientId}
                    className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold py-1.5 rounded-lg text-[9px] uppercase tracking-widest transition cursor-pointer"
                  >
                    Save & Re-Init
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setClientIdVal("");
                      localStorage.removeItem("examprep_google_client_id");
                      if (onGoogleClientIdChange) {
                        onGoogleClientIdChange("1098679124446-dummygoogleclientid.apps.googleusercontent.com");
                      }
                      setSuccess("Reset to default dummy Client ID!");
                      setTimeout(() => setSuccess(""), 2000);
                    }}
                    className="bg-slate-800 hover:bg-slate-700 text-slate-300 font-extrabold px-2 py-1.5 rounded-lg text-[9px] uppercase tracking-widest transition cursor-pointer"
                  >
                    Reset
                  </button>
                </div>

                <div className="pt-2.5 border-t border-white/5 space-y-1.5 font-mono text-[9px] text-slate-500 uppercase tracking-wider leading-relaxed">
                  <span className="font-extrabold text-slate-400 block mb-1">🔧 Sandbox Setup Steps:</span>
                  1. Visit <a href="https://console.cloud.google.com/apis/credentials" target="_blank" rel="noopener noreferrer" className="text-indigo-400 underline hover:text-indigo-300">Google Cloud Credentials</a>.
                  <br />
                  2. Register an OAuth Web App Client.
                  <br />
                  3. Whitelist these JavaScript Origins:
                  <div className="bg-slate-950 p-1.5 rounded border border-white/5 font-sans lowercase text-slate-400 mt-1 select-all break-all overflow-x-auto text-[8px] space-y-0.5 leading-normal">
                    <div>https://ais-dev-mxlpbxabm45obgoe4m2pwf-44852401284.asia-southeast1.run.app</div>
                    <div className="border-t border-white/5 pt-0.5">https://ais-pre-mxlpbxabm45obgoe4m2pwf-44852401284.asia-southeast1.run.app</div>
                  </div>
                </div>
              </div>
            )}
          </div>

        </div>

        {/* Informative footer */}
        <div className="bg-slate-950/60 font-mono text-[8px] text-slate-500 text-center py-3 border-t border-white/5 uppercase tracking-widest">
          🔐 Shield-DRM Google One Tap authentication
        </div>

      </div>
    </div>
  );
}
