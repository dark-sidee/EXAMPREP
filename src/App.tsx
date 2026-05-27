import React, { useState, useEffect, useMemo } from "react";
import { EXAM_CATEGORIES, SOLUTION_PDFS } from "./data";
import { SolutionPDF, ExamCategory } from "./types";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ExamCard from "./components/ExamCard";
import ProductCard from "./components/ProductCard";
import PaymentModal from "./components/PaymentModal";
import SecurePdfViewer from "./components/SecurePdfViewer";
import LibraryModal from "./components/LibraryModal";
import SupportModal from "./components/SupportModal";
import AdminModal from "./components/AdminModal";
import AuthModal from "./components/AuthModal";
import { Search, Sparkles, ShieldCheck, Layers, BookOpen, CheckCircle, FileText, ArrowRight, Lock, UserPlus } from "lucide-react";

export default function App() {
  // --- USER AUTHENTICATION STATES ---
  const [currentUserEmail, setCurrentUserEmail] = useState<string | null>(() => {
    return localStorage.getItem("examprep_session_email") || null;
  });

  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authPromptText, setAuthPromptText] = useState("");
  const [authInitialMode, setAuthInitialMode] = useState<"login" | "register">("login");

  // --- STATE PERSISTENCE & DATA MANAGEMENT ---
  // Store purchased Exam Category IDs. Matches bundle configuration.
  const [purchasedIds, setPurchasedIds] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem("examprep_purchased_ids");
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [sessionEmail, setSessionEmail] = useState(() => {
    return localStorage.getItem("examprep_session_email") || "";
  });

  const [sessionPhone, setSessionPhone] = useState(() => {
    return localStorage.getItem("examprep_session_phone") || "";
  });

  // --- RAZORPAY CONFIGURATION STATES (PERSISTED) ---
  const [upiId, setUpiId] = useState(() => {
    return localStorage.getItem("examprep_upi_id") || "rzp_test_SuLGBbe8PwKqQ2";
  });

  const [upiQrUrl, setUpiQrUrl] = useState(() => {
    return localStorage.getItem("examprep_upi_qr_url") || "kDKUlMUbhDnSzYLl9YCLtrQi";
  });

  // Dynamic exams list loaded from storage or static template
  const [exams, setExams] = useState<ExamCategory[]>(() => {
    try {
      const stored = localStorage.getItem("examprep_custom_exams");
      if (stored) {
        let parsed = JSON.parse(stored) as ExamCategory[];
        // Filter legacy separate 'isi' and 'cmi' categories
        parsed = parsed.filter((e) => e.id !== "isi" && e.id !== "cmi");
        // Add missing default categories (e.g. isi-cmi) if not present
        const missing = EXAM_CATEGORIES.filter(
          (defExam) => !parsed.some((e) => e.id === defExam.id)
        );
        if (missing.length > 0) {
          parsed = [...parsed, ...missing];
        }
        // Sanitize to make sure bundlePrice is never blank, empty, undefined or <= 0
        return parsed.map(exam => {
          if (exam.bundlePrice === undefined || exam.bundlePrice === null || isNaN(exam.bundlePrice) || exam.bundlePrice <= 0) {
            const defaultExam = EXAM_CATEGORIES.find(e => e.id === exam.id);
            return {
              ...exam,
              bundlePrice: defaultExam ? defaultExam.bundlePrice : 219
            };
          }
          return exam;
        });
      }
      return EXAM_CATEGORIES;
    } catch {
      return EXAM_CATEGORIES;
    }
  });

  // Dynamic mock tests and PDFs list loaded from storage or static template
  const [products, setProducts] = useState<SolutionPDF[]>(() => {
    try {
      const stored = localStorage.getItem("examprep_custom_products");
      if (stored) {
        let parsed = JSON.parse(stored) as SolutionPDF[];
        // Migrate examId from old 'isi'/'cmi' to new 'isi-cmi'
        parsed = parsed.map((p) => {
          if (p.examId === "isi" || p.examId === "cmi") {
            return { ...p, examId: "isi-cmi" };
          }
          return p;
        });
        const missing = SOLUTION_PDFS.filter(
          (defProd) => !parsed.some((p) => p.id === defProd.id)
        );
        if (missing.length > 0) {
          parsed = [...parsed, ...missing];
        }
        return parsed;
      }
      return SOLUTION_PDFS;
    } catch {
      return SOLUTION_PDFS;
    }
  });

  // --- NAVIGATION STATE PARAMETERS ---
  const [selectedExamId, setSelectedExamId] = useState<string>(() => {
    try {
      const stored = localStorage.getItem("examprep_custom_exams");
      let list = stored ? JSON.parse(stored) : EXAM_CATEGORIES;
      list = list.filter((e: any) => e.id !== "isi" && e.id !== "cmi");
      return list[0]?.id || EXAM_CATEGORIES[0].id;
    } catch {
      return EXAM_CATEGORIES[0].id;
    }
  });

  // Active folder section within target exam: pyq, mock, book, tips
  const [activeFolder, setActiveFolder] = useState<"pyq" | "mock" | "book" | "tips">("pyq");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Modal active visibility states
  const [isLibraryOpen, setIsLibraryOpen] = useState(false);
  const [isSupportOpen, setIsSupportOpen] = useState(false);
  const [isBuyModalOpen, setIsBuyModalOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [googleClientId, setGoogleClientId] = useState<string>(() => {
    return localStorage.getItem("examprep_google_client_id") || (import.meta as any).env.VITE_GOOGLE_CLIENT_ID || "1098679124446-dummygoogleclientid.apps.googleusercontent.com";
  });

  // Selected targets for modal processing
  const [activeBuyingExam, setActiveBuyingExam] = useState<ExamCategory | null>(null);
  const [activeReadingProduct, setActiveReadingProduct] = useState<SolutionPDF | null>(null);

  // --- SYNCHRONIZE ACTIVE PERSISTENT MAPPING ---
  // Listen for storage changes across tabs or states
  useEffect(() => {
    const handleStorageChange = () => {
      const activeEmail = localStorage.getItem("examprep_session_email");
      setCurrentUserEmail(activeEmail || null);
      if (activeEmail) {
        setSessionEmail(activeEmail);
        try {
          const storedUsers = localStorage.getItem("examprep_users");
          const db = storedUsers ? JSON.parse(storedUsers) : {};
          if (db[activeEmail]) {
            setPurchasedIds(db[activeEmail].purchasedIds || []);
          }
        } catch {}
      } else {
        setPurchasedIds([]);
        setSessionEmail("");
      }
    };

    window.addEventListener("storage", handleStorageChange);
    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  // Sync purchase IDs on live updates
  useEffect(() => {
    localStorage.setItem("examprep_purchased_ids", JSON.stringify(purchasedIds));
    
    // Auto-link purchase updates permanently inside the active user account profile record
    if (currentUserEmail) {
      try {
        const lowercaseEmail = currentUserEmail.toLowerCase();
        const stored = localStorage.getItem("examprep_users");
        const db = stored ? JSON.parse(stored) : {};
        if (db[lowercaseEmail]) {
          db[lowercaseEmail].purchasedIds = purchasedIds;
          localStorage.setItem("examprep_users", JSON.stringify(db));
        }
      } catch (e) {
        console.error(e);
      }
    }
  }, [purchasedIds, currentUserEmail]);

  useEffect(() => {
    localStorage.setItem("examprep_custom_exams", JSON.stringify(exams));
  }, [exams]);

  useEffect(() => {
    localStorage.setItem("examprep_custom_products", JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    if (sessionEmail) {
      localStorage.setItem("examprep_session_email", sessionEmail);
    } else {
      localStorage.removeItem("examprep_session_email");
    }
  }, [sessionEmail]);

  useEffect(() => {
    if (sessionPhone) {
      localStorage.setItem("examprep_session_phone", sessionPhone);
    } else {
      localStorage.removeItem("examprep_session_phone");
    }
  }, [sessionPhone]);

  useEffect(() => {
    localStorage.setItem("examprep_upi_id", upiId);
  }, [upiId]);

  useEffect(() => {
    localStorage.setItem("examprep_upi_qr_url", upiQrUrl);
  }, [upiQrUrl]);

  // --- GOOGLE IDENTITY SERVICES INITIALIZATION & JWT DECODING ---
  // Base64 JWT decoder function to extract user attributes securely without external dependencies
  const decodeJwt = (token: string) => {
    try {
      const base64Url = token.split(".")[1];
      const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
      const jsonPayload = decodeURIComponent(
        window
          .atob(base64)
          .split("")
          .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
          .join("")
      );
      return JSON.parse(jsonPayload);
    } catch (error) {
      console.error("JWT Decode failed:", error);
      return null;
    }
  };

  useEffect(() => {
    const initGoogleGSI = () => {
      try {
        const google = (window as any).google;
        if (!google || !google.accounts || !google.accounts.id) {
          // Retry initialization if GSI scripts are still loading asynchronously
          setTimeout(initGoogleGSI, 400);
          return;
        }

        google.accounts.id.initialize({
          client_id: googleClientId,
          use_fedcm_for_prompt: false,
          callback: (response: any) => {
            if (response && response.credential) {
              const decoded = decodeJwt(response.credential);
              if (decoded && decoded.email) {
                const googleEmail = decoded.email.trim().toLowerCase();
                
                try {
                  const stored = localStorage.getItem("examprep_users");
                  const db = stored ? JSON.parse(stored) : {};
                  let purchased: string[] = [];
                  
                  if (db[googleEmail]) {
                    purchased = db[googleEmail].purchasedIds || [];
                  } else {
                    db[googleEmail] = {
                      email: googleEmail,
                      createdAt: new Date().toISOString(),
                      purchasedIds: []
                    };
                    localStorage.setItem("examprep_users", JSON.stringify(db));
                  }
                  
                  handleAuthSuccess(googleEmail, purchased);
                  setIsAuthOpen(false);
                } catch {
                  handleAuthSuccess(googleEmail, []);
                  setIsAuthOpen(false);
                }
              }
            }
          },
          auto_select: false,
          cancel_on_tap_outside: false
        });

        // Auto display prompt of Google One Tap if not logged in
        if (!currentUserEmail) {
          try {
            google.accounts.id.prompt((notification: any) => {
              if (notification.isNotDisplayed() || notification.isSkippedMoment()) {
                console.log("One Tap not displayed or skipped:", notification.getNotDisplayedReason());
              }
            });
          } catch (promptErr) {
            console.warn("Google One Tap prompt blocked or rejected:", promptErr);
          }
        }
      } catch (err) {
        console.error("Error setting up Google Identity Services prompt:", err);
      }
    };

    if (!currentUserEmail) {
      initGoogleGSI();
    }
  }, [currentUserEmail, googleClientId]);

  const triggerGoogleOneTap = () => {
    try {
      const google = (window as any).google;
      if (google && google.accounts && google.accounts.id) {
        try {
          google.accounts.id.prompt((notification: any) => {
            console.log("Interactive One Tap trigger state:", notification);
          });
        } catch (innerErr) {
          console.warn("One tap trigger prompt rejected:", innerErr);
        }
      }
    } catch (err) {
      console.warn("Manual Google One Tap trigger warning:", err);
    }
  };

  const activeExamCategory = useMemo(() => {
    return exams.find((cat) => cat.id === selectedExamId) || exams[0] || EXAM_CATEGORIES[0];
  }, [exams, selectedExamId]);

  // Is the current selected exam bundle unlocked?
  const isPaid = useMemo(() => {
    return purchasedIds.includes(selectedExamId);
  }, [purchasedIds, selectedExamId]);

  // --- DYNAMIC QUERY COMPUTATION FOR PRODUCT SHELVES ---
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      // 1. Match active Exam Category
      if (product.examId !== selectedExamId) return false;

      // 2. Match active Folder Section classification
      if (product.categoryFolder !== activeFolder) return false;

      // 3. Match text search query (title, subject, description, etc)
      if (searchQuery.trim() !== "") {
        const query = searchQuery.toLowerCase();
        const matchesTitle = product.title.toLowerCase().includes(query);
        const matchesSubj = product.subject ? product.subject.toLowerCase().includes(query) : false;
        const matchesDesc = product.description.toLowerCase().includes(query);
        const matchesYears = product.yearRange.toLowerCase().includes(query);
        return matchesTitle || matchesSubj || matchesDesc || matchesYears;
      }

      return true;
    });
  }, [products, selectedExamId, activeFolder, searchQuery]);

  // Compute products the user has currently bought (belonging to unlocked exam vaults)
  const purchasedProductsList = useMemo(() => {
    return products.filter((prod) => purchasedIds.includes(prod.examId));
  }, [products, purchasedIds]);

  // --- HANDLERS ---
  const handleTriggerAuthPrompt = (prompt: string, initialMode: "login" | "register" = "login") => {
    setAuthPromptText(prompt);
    setAuthInitialMode(initialMode);
    setIsAuthOpen(true);
    setTimeout(() => {
      triggerGoogleOneTap();
    }, 200);
  };

  const handleAuthSuccess = (email: string, loadedPurchasedIds: string[]) => {
    setCurrentUserEmail(email);
    setSessionEmail(email);
    setPurchasedIds(loadedPurchasedIds);
    localStorage.setItem("examprep_session_email", email);
    localStorage.setItem("examprep_purchased_ids", JSON.stringify(loadedPurchasedIds));
  };

  const handleLogout = () => {
    setCurrentUserEmail(null);
    setSessionEmail("");
    setSessionPhone("");
    setPurchasedIds([]);
    localStorage.removeItem("examprep_session_email");
    localStorage.removeItem("examprep_session_phone");
    localStorage.setItem("examprep_purchased_ids", JSON.stringify([]));
  };

  const handleAddProduct = (newProduct: SolutionPDF, newExam?: ExamCategory) => {
    if (newExam) {
      setExams((prev) => [...prev, newExam]);
      setSelectedExamId(newExam.id);
    }
    setProducts((prev) => [newProduct, ...prev]);
  };

  const handleUpdateExamPrice = (examId: string, newPrice: number) => {
    setExams((prev) =>
      prev.map((e) => (e.id === examId ? { ...e, bundlePrice: newPrice } : e))
    );
  };

  const handleSelectExam = (examId: string) => {
    setSelectedExamId(examId);
    setTimeout(() => {
      const panel = document.getElementById("solutions-explorer-panel");
      if (panel) {
        panel.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 150);
  };

  const handleScrollToExams = () => {
    const section = document.getElementById("exam-catalog-section");
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleLaunchPurchase = (exam: ExamCategory) => {
    if (!currentUserEmail) {
      handleTriggerAuthPrompt("Please sign in or register student credentials first to safely bind purchases to your account.", "login");
      return;
    }
    setActiveBuyingExam(exam);
    setIsBuyModalOpen(true);
  };

  const handlePaymentSuccess = (email: string, phone: string, examId: string) => {
    const activeEmail = email || currentUserEmail || "student@example.com";
    setSessionEmail(activeEmail);
    setSessionPhone(phone);
    
    // Prevent duplicate entries
    let updatedPurchased = [...purchasedIds];
    if (!updatedPurchased.includes(examId)) {
      updatedPurchased.push(examId);
    }
    setPurchasedIds(updatedPurchased);

    // Ensure double synchronization under active logged student profile
    const targetEmail = activeEmail.toLowerCase();
    try {
      const stored = localStorage.getItem("examprep_users");
      const db = stored ? JSON.parse(stored) : {};
      
      if (!db[targetEmail]) {
        db[targetEmail] = {
          email: targetEmail,
          password: "student123", // default temp password
          createdAt: new Date().toISOString(),
          purchasedIds: []
        };
      }
      
      const userPurchases = db[targetEmail].purchasedIds || [];
      if (!userPurchases.includes(examId)) {
        db[targetEmail].purchasedIds = [...userPurchases, examId];
      }
      localStorage.setItem("examprep_users", JSON.stringify(db));
    } catch (e) {
      console.error(e);
    }
  };

  const handleLaunchReader = (prod: SolutionPDF) => {
    if (!currentUserEmail) {
      handleTriggerAuthPrompt("For anti-piracy record watermarking, please Sign In to view and decrypt the complete solutions pdf.", "login");
      return;
    }
    setActiveReadingProduct(prod);
  };

  // Safe handler to reset sandbox state
  const handleResetSandbox = () => {
    if (confirm("Would you like to reset all custom mock tests, registered dummy student accounts, catalog uploads, and lock decryptions back to defaults?")) {
      handleLogout();
      setExams(EXAM_CATEGORIES);
      setProducts(SOLUTION_PDFS);
      localStorage.removeItem("examprep_users");
      localStorage.removeItem("examprep_custom_exams");
      localStorage.removeItem("examprep_custom_products");
    }
  };

  return (
    <div id="exam-prep-body-wrapper" className="min-h-screen bg-slate-950 text-white font-sans selection:bg-indigo-505 selection:text-white flex flex-col">
      {/* Navbar Module */}
      <Navbar
        purchasedCount={purchasedIds.length}
        onOpenLibrary={() => setIsLibraryOpen(true)}
        onOpenSupport={() => setIsSupportOpen(true)}
        onScrollToExams={handleScrollToExams}
        onOpenAdmin={() => setIsAdminOpen(true)}
        currentUserEmail={currentUserEmail}
        onOpenAuth={(mode) => handleTriggerAuthPrompt("Sign in to your ExamVault profile to permanently map purchases and download solutions.", mode)}
        onLogout={handleLogout}
      />

      {/* Hero Header Module */}
      <Hero onBrowseExams={handleScrollToExams} />

      {/* Main Grid Section Header */}
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
        
        {/* EXAM CATEGORY DISCOVERY SECTION */}
        <section id="exam-catalog-section" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-white/10 pb-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Select Exam Category
              </h2>
              <p className="text-xs text-slate-500 mt-1 uppercase font-extrabold tracking-widest">
                Choose a targeted competitive exam category to reveal available subject solutions.
              </p>
            </div>
            {(purchasedIds.length > 0 || currentUserEmail) && (
              <button
                onClick={handleResetSandbox}
                className="text-[10px] uppercase tracking-wider font-extrabold text-rose-450 hover:text-rose-400 select-none pb-1 hover:underline"
              >
                [Reset Simulated System]
              </button>
            )}
          </div>

          {/* Core Interactive Exam Categories Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {exams.map((exam) => (
              <ExamCard
                key={exam.id}
                exam={exam}
                isSelected={selectedExamId === exam.id}
                onSelect={() => handleSelectExam(exam.id)}
              />
            ))}
          </div>
        </section>

        {/* ACTIVE SUB-EXAM PRODUCT EXPLORER PANEL */}
        <section id="solutions-explorer-panel" className="bg-white/5 backdrop-blur-md border border-white/10 p-6 sm:p-10 rounded-3xl space-y-8 relative">
          
          <div className="absolute top-0 left-10 w-44 h-1 bg-gradient-to-r from-indigo-500 to-transparent" />

          {/* Heading parameters and live search */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-white/10 font-sans">
            <div>
              <span className="text-[10px] text-indigo-400 font-extrabold uppercase font-mono tracking-widest block">
                Premium Vault Explorer
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight mt-0.5">
                {activeExamCategory.name} Exam Vault — 4 Folders Directory
              </h3>
              <p className="text-[10px] text-slate-500 mt-1 uppercase tracking-wider font-extrabold">
                {activeExamCategory.fullName} solutions configured inside security container.
              </p>
            </div>

            {/* Quick Live Search bar */}
            <div className="relative w-full lg:max-w-md">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500">
                <Search className="h-4 w-4" />
              </span>
              <input
                type="text"
                placeholder="Search resources inside folder..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-950/80 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-indigo-500/50 transition-all duration-200 font-medium font-sans"
              />
            </div>
          </div>

          {/* Premium Advertising / Lock Card and Visual Status */}
          {!isPaid ? (
            <div className="bg-gradient-to-r from-indigo-950/90 via-slate-900/90 to-indigo-950/90 border border-indigo-500/30 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between text-left gap-6 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
              <div className="space-y-2 relative z-10 max-w-xl">
                <div className="inline-flex items-center space-x-1 border border-indigo-500/30 px-2.5 py-1 rounded bg-indigo-500/10 text-indigo-400 font-mono text-[9px] font-extrabold uppercase tracking-widest">
                  <Sparkles className="h-3 w-3" />
                  <span>Vault Access: Restricted</span>
                </div>
                <h4 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                  Activate the complete {activeExamCategory.name} Vault
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed font-semibold">
                  Secure instant access to all premium contents inside the **{activeExamCategory.name}** study folders: step-by-step solutions, test papers, exam books, tricks, and direct cloud documents!
                </p>
                <div className="flex flex-wrap gap-4 pt-2 text-[10px] text-slate-400 font-mono uppercase font-black">
                  <span>📂 Verified Solved Sheets</span>
                  <span>🛡️ Anti-Screenshot Shield</span>
                  <span>📥 Instamojo Decryption Keys</span>
                </div>
              </div>
              
              <div className="relative z-10 flex flex-col items-center sm:items-end justify-center gap-1.5 min-w-[200px]">
                <span className="text-slate-500 text-[9px] uppercase font-bold tracking-widest">One-Time Lifetime Price</span>
                <div className="flex items-baseline space-x-1.5">
                  <span className="text-slate-400 line-through text-xs font-semibold font-mono">₹999</span>
                  <span className="text-white text-3xl font-black font-mono">₹{activeExamCategory.bundlePrice}</span>
                </div>
                <button
                  onClick={() => handleLaunchPurchase(activeExamCategory)}
                  className="w-full bg-indigo-600 hover:bg-indigo-550 text-white font-black py-3.5 px-6 rounded-xl transition duration-205 text-xs uppercase tracking-widest shadow-lg shadow-indigo-600/30 flex items-center justify-center space-x-2 animate-pulse"
                >
                  <span>🔓 Unlock Entire Vault</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-gradient-to-r from-emerald-950/30 via-slate-900/60 to-emerald-950/30 border border-emerald-500/25 rounded-2xl p-5 flex items-center justify-between text-left gap-4 shadow-md bg-transparent">
              <div className="flex items-center space-x-3">
                <div className="p-2.5 bg-emerald-500/10 rounded-xl text-emerald-400 border border-emerald-500/20">
                  <ShieldCheck className="h-5 w-5 text-emerald-400" />
                </div>
                <div>
                  <h5 className="text-sm font-extrabold text-white tracking-wide uppercase">Vault Status: Fully Unlocked</h5>
                  <p className="text-xs text-slate-400 font-semibold mt-0.5">Purchases mapped securely to: <span className="text-slate-200 font-extrabold">{currentUserEmail || sessionEmail || "Registered Node"}</span></p>
                </div>
              </div>
            </div>
          )}

          {/* 4 Beautiful Folders/Sections Selector */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { id: "pyq", label: "Year-wise PYQs", icon: "📂" },
              { id: "mock", label: "Premium Mocks", icon: "📝" },
              { id: "book", label: "Premium Books", icon: "📕" },
              { id: "tips", label: "Tricks & Tips", icon: "💡" },
            ].map((folder) => {
              const isActive = activeFolder === folder.id;
              return (
                <button
                  key={folder.id}
                  onClick={() => setActiveFolder(folder.id as any)}
                  className={`flex items-center space-x-3 p-4 rounded-xl border text-xs font-bold transition-all ${
                    isActive
                      ? "bg-indigo-650 border-indigo-500 text-white shadow-lg shadow-indigo-600/10"
                      : "bg-white/5 border-white/5 text-slate-400 hover:text-white hover:border-white/15"
                  }`}
                >
                  <span className="text-lg">{folder.icon}</span>
                  <span className="truncate">{folder.label}</span>
                </button>
              );
            })}
          </div>

          {/* Products grid lists */}
          {!currentUserEmail ? (
            /* Security Lock screen covering folder contents */
            <div className="py-14 px-6 text-center bg-slate-950/60 border border-white/5 rounded-3xl space-y-4 max-w-md mx-auto relative overflow-hidden backdrop-blur-md shadow-2xl">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-32 bg-indigo-600/10 rounded-full blur-2xl pointer-events-none" />
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-950 border border-indigo-805/40 text-indigo-400 font-bold text-center text-lg shadow-md">
                🔒
              </div>
              <div className="space-y-1">
                <span className="text-[10px] text-indigo-400 uppercase font-black tracking-widest font-mono block">
                  Security Authentication Required
                </span>
                <h4 className="text-md font-black text-slate-100 tracking-tight">
                  Sign In to Explore Academic Solutions
                </h4>
                <p className="text-xs text-slate-400 max-w-xs mx-auto leading-relaxed">
                  In compliance with our student watermarking framework, you must register or log into a student profile with email and password to explore directories, mock folders, books, and tips.
                </p>
              </div>
              <div className="flex justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => handleTriggerAuthPrompt("Sign in with email/password to decrypt academic volumes.", "login")}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white text-[10px] font-extrabold uppercase tracking-widest px-5 py-2.5 rounded-xl transition duration-150 shadow-md shadow-indigo-600/10"
                >
                  Sign In Securely
                </button>
                <button
                  type="button"
                  onClick={() => handleTriggerAuthPrompt("Register a free student profile to unlock and view solutions.", "register")}
                  className="bg-white/5 hover:bg-white/10 text-white text-[10px] font-extrabold uppercase tracking-widest px-5 py-2.5 rounded-xl transition border border-white/10"
                >
                  Create Account
                </button>
              </div>
            </div>
          ) : filteredProducts.length === 0 ? (
            /* Search Empty state */
            <div className="py-16 text-center space-y-4">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-white/5 border border-white/10 text-slate-400">
                <Layers className="h-5 w-5" />
              </div>
              <div className="font-sans">
                <p className="text-sm font-bold text-slate-200 uppercase tracking-widest">No mock PDF files inside this folder</p>
                <p className="text-xs text-slate-505 max-w-sm mx-auto leading-relaxed mt-1">
                  Try adjusting search parameters or selecting a different folder using the directory tabs.
                </p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((prod) => (
                <ProductCard
                  key={prod.id}
                  product={prod}
                  isPurchased={isPaid}
                  onBuy={() => handleLaunchPurchase(activeExamCategory)}
                  onRead={() => handleLaunchReader(prod)}
                  examName={activeExamCategory.name}
                />
              ))}
            </div>
          )}

        </section>

        {/* SECURITY REASSURANCE STRIP */}
        <section className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 flex flex-col items-center text-center space-y-4 max-w-4xl mx-auto">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-950 border border-indigo-800/40 text-indigo-400">
            <ShieldCheck className="h-6 w-6 text-green-400" />
          </div>
          <div className="space-y-1.5 max-w-2xl font-sans">
            <h4 className="text-sm font-extrabold uppercase tracking-widest text-slate-150">Military-Grade Anti-Piracy Watermarking Engine</h4>
            <p className="text-xs text-slate-450 leading-relaxed font-semibold">
              Every solutions packet is rendered in an encrypted sandboxed DOM inside the browser. High-opacity rotatable seed watermarks mapped to your verified mobile number and academic email are dynamically overlaid to completely discourage screenshot and unauthorized distribution activities.
            </p>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="bg-slate-950/40 backdrop-blur-xl border-t border-white/10 py-12 mt-16 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-center md:text-left">
          
          <div className="space-y-2 font-sans text-left">
            <div className="flex items-center justify-center md:justify-start space-x-2 text-slate-300 font-bold">
              <span className="bg-indigo-600 h-2 w-2 rounded-full" />
              <span className="text-xs uppercase font-extrabold tracking-widest text-white">ExamVault Solutions Ltd.</span>
            </div>
            <p className="text-[10px] uppercase font-semibold text-slate-500">&copy; 2026 ExamVault Solutions. All Rights Reserved. • Support: exanprep.pro.ty@gmail.com</p>
            <p className="text-[10px] text-slate-600 leading-relaxed font-semibold">
              Our solved products are developed independently by certified subject experts. For any help, reach out to our dedicated support desk at <span className="text-slate-400 font-bold underline">exanprep.pro.ty@gmail.com</span>
            </p>
            <p className="text-[10px] text-indigo-455 font-bold">
              Need help? Contact us at exanprep.pro.ty@gmail.com
            </p>
          </div>

          {/* Quick links footer */}
          <div className="flex flex-wrap justify-center gap-6 text-slate-400 font-extrabold text-[10px] uppercase tracking-wider">
            <button onClick={() => setIsSupportOpen(true)} className="hover:text-indigo-400 transition cursor-pointer">
              Customer Support FAQ
            </button>
            <span>•</span>
            <button onClick={() => setIsLibraryOpen(true)} className="hover:text-indigo-400 transition cursor-pointer">
              My Unlocked PDFs Library
            </button>
            <span>•</span>
            <button onClick={handleResetSandbox} className="text-rose-455 hover:text-rose-400 transition cursor-pointer">
              System Reset
            </button>
          </div>

        </div>
      </footer>

      {/* --- CORE MODALS STATE MOUNTING --- */}
      
      {/* 0. Account Authentication Modal */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onAuthSuccess={handleAuthSuccess}
        titlePrompt={authPromptText}
        initialMode={authInitialMode}
        googleClientId={googleClientId}
        onGoogleClientIdChange={setGoogleClientId}
      />

      {/* 1. Razorpay checkout popup */}
      <PaymentModal
        isOpen={isBuyModalOpen}
        exam={activeBuyingExam}
        onClose={() => {
          setIsBuyModalOpen(false);
          setActiveBuyingExam(null);
        }}
        onSuccess={handlePaymentSuccess}
        prefillEmail={currentUserEmail || ""}
        prefillPhone={sessionPhone}
      />

      {/* 2. Secure Anti-Piracy Document PDF Viewer and Sandbox */}
      {activeReadingProduct && (
        <SecurePdfViewer
          product={activeReadingProduct}
          isUnlocked={purchasedIds.includes(activeReadingProduct.examId)}
          userEmail={currentUserEmail || sessionEmail || "student@example.com"}
          userPhone={sessionPhone || "9876543210"}
          onClose={() => setActiveReadingProduct(null)}
        />
      )}

      {/* 3. My Library Drawer Panel */}
      <LibraryModal
        isOpen={isLibraryOpen}
        purchasedProducts={purchasedProductsList}
        onClose={() => setIsLibraryOpen(false)}
        onReadProduct={handleLaunchReader}
        onNavigateToCatalog={handleScrollToExams}
      />

      {/* 4. Help & Support Manual panel */}
      <SupportModal
        isOpen={isSupportOpen}
        onClose={() => setIsSupportOpen(false)}
      />

      {/* 5. Administrator Upload Terminal Panel */}
      <AdminModal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        existingExams={exams}
        onAddProduct={handleAddProduct}
        upiId={upiId}
        setUpiId={setUpiId}
        upiQrUrl={upiQrUrl}
        setUpiQrUrl={setUpiQrUrl}
        onUpdateExamPrice={handleUpdateExamPrice}
      />

    </div>
  );
}
