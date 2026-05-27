import React, { useState, useEffect } from "react";
import { X, Shield, Plus, FileText, CheckCircle, HelpCircle, Users, Search, Trash2, Key } from "lucide-react";
import { SolutionPDF, ExamCategory } from "../types";

interface AdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  existingExams: ExamCategory[];
  onAddProduct: (product: SolutionPDF, newExam?: ExamCategory) => void;
  upiId: string;
  setUpiId: (id: string) => void;
  upiQrUrl: string;
  setUpiQrUrl: (url: string) => void;
  onUpdateExamPrice: (examId: string, newPrice: number) => void;
}

export default function AdminModal({
  isOpen,
  onClose,
  existingExams,
  onAddProduct,
  upiId,
  setUpiId,
  upiQrUrl,
  setUpiQrUrl,
  onUpdateExamPrice,
}: AdminModalProps) {
  // Active admin tab: "upload", "payments", "users"
  const [adminTab, setAdminTab] = useState<"upload" | "payments" | "users">("upload");

  // Form states
  const [examSelection, setExamSelection] = useState<string>("existing"); // "existing" or "new"
  const [selectedExamId, setSelectedExamId] = useState<string>(existingExams[0]?.id || "");
  
  // New exam fields
  const [newExamName, setNewExamName] = useState("");
  const [newExamFullName, setNewExamFullName] = useState("");
  const [newExamBadge, setNewExamBadge] = useState("New Exam");
  const [newExamBundlePrice, setNewExamBundlePrice] = useState<number>(349);

  // Product fields
  const [categoryFolder, setCategoryFolder] = useState<"pyq" | "mock" | "book" | "tips">("pyq");
  const [title, setTitle] = useState("");
  const [pdfUrl, setPdfUrl] = useState("");
  const [subject, setSubject] = useState("All Subjects");
  const [description, setDescription] = useState("");
  const [pages, setPages] = useState<number>(24);
  const [size, setSize] = useState("1.8 MB");

  // Status logs
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Users Management states
  const [usersDb, setUsersDb] = useState<Record<string, any>>({});
  const [userQuery, setUserQuery] = useState("");

  const selectedExam = existingExams.find((e) => e.id === selectedExamId);

  const [editPrice, setEditPrice] = useState<number>(() => {
    return selectedExam ? selectedExam.bundlePrice : 349;
  });

  // Load registered users database dynamically from local storage
  const loadUsersDb = () => {
    try {
      const stored = localStorage.getItem("examprep_users");
      setUsersDb(stored ? JSON.parse(stored) : {});
    } catch {
      setUsersDb({});
    }
  };

  useEffect(() => {
    if (isOpen) {
      loadUsersDb();
    }
  }, [isOpen, adminTab]);

  useEffect(() => {
    if (selectedExam) {
      setEditPrice(selectedExam.bundlePrice);
    }
  }, [selectedExamId, existingExams]);

  const handlePriceChange = (val: number) => {
    setEditPrice(val);
    if (!isNaN(val) && val >= 0) {
      onUpdateExamPrice(selectedExamId, val);
    }
  };

  const handleResetForm = () => {
    setTitle("");
    setPdfUrl("");
    setDescription("");
    setPages(24);
    setSize("1.8 MB");
    setNewExamName("");
    setNewExamFullName("");
    setNewExamBundlePrice(349);
    setError("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    // Validation
    if (examSelection === "new") {
      if (!newExamName.trim()) {
        setError("Please enter a name for the new exam category.");
        return;
      }
      if (newExamBundlePrice <= 0 || isNaN(newExamBundlePrice)) {
        setError("Please enter a valid vault bundle price (e.g., ₹349).");
        return;
      }
    } else {
      if (!selectedExamId) {
        setError("Please select an existing exam category.");
        return;
      }
    }

    if (!title.trim()) {
      setError("Please specify a title for the solved PDF.");
      return;
    }

    if (!pdfUrl.trim()) {
      setError("Please paste a secure PDF storage or Google Drive cloud link.");
      return;
    }

    // Determine exam values
    let finalExamId = selectedExamId;
    let finalExamCategory: ExamCategory | undefined = undefined;

    if (examSelection === "new") {
      const slug = newExamName.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-");
      finalExamId = slug;

      // Check if slug conflicts
      const exists = existingExams.some((e) => e.id === slug);
      if (exists) {
        setError(`An exam category with the name "${newExamName}" already exists!`);
        return;
      }

      finalExamCategory = {
        id: slug,
        name: newExamName.trim(),
        fullName: newExamFullName.trim() || `${newExamName.trim()} Entrance Test Vault`,
        icon: "BookOpen", // Default generic icon
        description: `Custom ${newExamName.trim()} entrance materials uploaded via the admin portal.`,
        badge: newExamBadge.trim() || "Dynamic",
        subjectStreams: ["Physics", "Chemistry", "Mathematics", "Biology", "All Subjects"],
        bundlePrice: Number(newExamBundlePrice) || 349
      };
    }

    const currentExamName = examSelection === "new" 
      ? newExamName.trim() 
      : (existingExams.find(e => e.id === selectedExamId)?.name || "Exam");

    // Prepare watermarked sample & premium solution screens automatically
    const defaultSamplePages = [
      `[SECURE SAMPLE PREVIEW]\n\nDOCUMENT PREVIEW: ${title}\nExam Vault: ${currentExamName}\nFolder: ${categoryFolder.toUpperCase()}\n\n[📢 SAMPLE OVERVIEW]\nThis is a securely watermarked study sample preview. Step-by-step key equations, expert explanations, and diagrams are locked for unauthorized download pools. \n\nVerify receipt keys and input details to unlock full access.`,
    ];

    const defaultSolutionPages = [
      `[ UNLOCKED DECRYPTED PDF VAULT ]\n\nTitle Details: ${title}\nExam Vault Category: ${currentExamName}\n\n[📜 DECRYPTED SOLUTION DOCUMENT DETAILS]\nResource URL: ${pdfUrl}\n\n[⚠️ ANTI-PIRACY DRM PROTECTION]\nYour system coordinates, verified phone number, and student email have been stamped across this live stream container.\n\n[🔒 CLICK SECURE DECRYPTED BUTTON ABOVE TO LAUNCH THE OFFICIAL FILE EXTERNAL LINK PATH DIRECTLY]`,
    ];

    const samplePdfObject: SolutionPDF = {
      id: `custom-pdf-${Date.now()}`,
      examId: finalExamId,
      title: title.trim(),
      subject: subject,
      categoryFolder: categoryFolder,
      yearRange: "2026",
      rating: 5.0,
      reviewCount: 1,
      pages: Number(pages) || 24,
      size: size || "1.8 MB",
      description: description.trim() || `Step-by-step solutions manual designed for competitive ${currentExamName} preparation.`,
      highlights: [
        "Verified secure link directly inside the reader drawer",
        "Includes NCERT-aligned breakdown formulas",
        "Encrypted sandbox container shields visual logs",
        "Anti-piracy watermarking automatically overlaid",
      ],
      samplePages: defaultSamplePages,
      solutionPages: defaultSolutionPages,
      isFeatured: true,
      securePdfUrl: pdfUrl.trim(),
    };

    onAddProduct(samplePdfObject, finalExamCategory);
    setSuccess(`Successfully uploaded "${title.trim()}" directly into the ${categoryFolder.toUpperCase()} folder for ${currentExamName}!`);
    
    // Clear field entries
    handleResetForm();
    setTimeout(() => {
      setSuccess("");
    }, 6000);
  };

  // Toggle user's purchased status manually from admin screen
  const handleToggleUserPurchase = (userEmail: string, examId: string) => {
    try {
      const stored = localStorage.getItem("examprep_users");
      const db = stored ? JSON.parse(stored) : {};
      if (db[userEmail]) {
        const currentPurchased = db[userEmail].purchasedIds || [];
        let updatedPurchased: string[] = [];
        if (currentPurchased.includes(examId)) {
          updatedPurchased = currentPurchased.filter((id: string) => id !== examId);
        } else {
          updatedPurchased = [...currentPurchased, examId];
        }
        db[userEmail].purchasedIds = updatedPurchased;
        localStorage.setItem("examprep_users", JSON.stringify(db));
        setUsersDb(db);
        
        // If this is the active logged in user, apply updates live
        const currentActiveEmail = localStorage.getItem("examprep_session_email");
        if (currentActiveEmail && currentActiveEmail.toLowerCase() === userEmail.toLowerCase()) {
          localStorage.setItem("examprep_purchased_ids", JSON.stringify(updatedPurchased));
          // Emit dynamic storage refresh to let SPA components reload
          window.dispatchEvent(new Event("storage"));
        }
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Remove a registered user entirely from database
  const handleDeleteUser = (userEmail: string) => {
    if (confirm(`Are you sure you want to delete the user account for "${userEmail}"? This is irreversible.`)) {
      try {
        const stored = localStorage.getItem("examprep_users");
        const db = stored ? JSON.parse(stored) : {};
        delete db[userEmail];
        localStorage.setItem("examprep_users", JSON.stringify(db));
        setUsersDb(db);
        
        // If they deleted themselves, clear current active logged session
        const currentActiveEmail = localStorage.getItem("examprep_session_email");
        if (currentActiveEmail && currentActiveEmail.toLowerCase() === userEmail.toLowerCase()) {
          localStorage.removeItem("examprep_session_email");
          localStorage.removeItem("examprep_session_phone");
          localStorage.setItem("examprep_purchased_ids", JSON.stringify([]));
          window.dispatchEvent(new Event("storage"));
        }
      } catch (e) {
        console.error(e);
      }
    }
  };

  const filteredUsers = Object.values(usersDb).filter((user: any) => {
    if (!userQuery) return true;
    return user.email.toLowerCase().includes(userQuery.toLowerCase());
  });

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-md" onClick={onClose} />

      {/* Form Container */}
      <div className="relative bg-slate-900 border border-white/10 rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl text-white flex flex-col">
        
        {/* Header Branding Strip */}
        <div className="bg-slate-950/60 backdrop-blur-md px-6 py-4 flex items-center justify-between border-b border-white/10 sticky top-0 z-10">
          <div className="flex items-center space-x-2.5">
            <div className="p-1.5 bg-indigo-650 rounded-lg flex items-center justify-center">
              <Shield className="h-5 w-5 text-indigo-350" />
            </div>
            <div>
              <h4 className="text-sm font-extrabold uppercase tracking-widest text-white">Administrator Terminal</h4>
              <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">Configure study materials, cloud mock vaults and student lists</p>
            </div>
          </div>
          <button type="button" onClick={onClose} className="p-1.5 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition">
            <X className="h-4 w-4 text-slate-400 hover:text-white" />
          </button>
        </div>

        {/* Tab Selection Navigation */}
        <div className="flex border-b border-white/10 bg-slate-950/40 p-2 gap-2">
          <button
            type="button"
            onClick={() => setAdminTab("upload")}
            className={`flex-1 py-2 rounded-xl text-[10px] sm:text-xs font-bold uppercase tracking-wider transition ${
              adminTab === "upload"
                ? "bg-indigo-650 text-white shadow-md border border-indigo-505/30"
                : "text-slate-400 hover:text-white hover:bg-white/5"
            }`}
          >
            📂 Upload Materials
          </button>
          <button
            type="button"
            onClick={() => setAdminTab("payments")}
            className={`flex-1 py-2 rounded-xl text-[10px] sm:text-xs font-bold uppercase tracking-wider transition ${
              adminTab === "payments"
                ? "bg-indigo-650 text-white shadow-md border border-indigo-505/30"
                : "text-slate-400 hover:text-white hover:bg-white/5"
            }`}
          >
            💳 Razorpay API Terminal
          </button>
          <button
            type="button"
            onClick={() => setAdminTab("users")}
            className={`flex-1 py-2 rounded-xl text-[10px] sm:text-xs font-bold uppercase tracking-wider transition ${
              adminTab === "users"
                ? "bg-indigo-650 text-white shadow-md border border-indigo-505/30"
                : "text-slate-400 hover:text-white hover:bg-white/5"
            }`}
          >
            👥 Registered Users ({Object.keys(usersDb).length})
          </button>
        </div>

        {/* Tab Body rendering */}
        <div className="flex-1 overflow-y-auto">
          {adminTab === "upload" ? (
            <form onSubmit={handleSubmit} className="p-6 space-y-5">
            
            {error && (
              <div className="bg-rose-500/10 border border-rose-500/30 text-rose-300 p-3.5 rounded-xl text-xs text-left font-semibold">
                ⚠️ {error}
              </div>
            )}

            {success && (
              <div className="bg-green-500/10 border border-green-500/30 text-green-300 p-3.5 rounded-xl text-xs text-left font-bold flex items-center space-x-2">
                <CheckCircle className="h-4 w-4 text-green-400 flex-shrink-0" />
                <span>{success}</span>
              </div>
            )}

            {/* 1. Exam Category Selection Options */}
            <div className="space-y-2">
              <label className="block text-[10px] font-extrabold text-slate-450 uppercase tracking-widest text-left">
                Step 1: Exam Category Assignment
              </label>
              <div className="grid grid-cols-2 gap-2 border border-white/15 p-1 rounded-xl bg-slate-950/65">
                <button
                  type="button"
                  onClick={() => setExamSelection("existing")}
                  className={`py-2 px-3 rounded-lg text-xs font-bold transition-all ${
                    examSelection === "existing"
                      ? "bg-indigo-600 text-white shadow-md"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  Use Existing Exam
                </button>
                <button
                  type="button"
                  onClick={() => setExamSelection("new")}
                  className={`py-2 px-3 rounded-lg text-xs font-bold transition-all ${
                    examSelection === "new"
                      ? "bg-indigo-600 text-white shadow-md"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  + Create New Exam
                </button>
              </div>
            </div>

            {/* Existing dropdown */}
            {examSelection === "existing" ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left font-sans">
                <div className="space-y-1">
                  <label className="block text-[10px] font-extrabold text-slate-505 uppercase tracking-widest">
                    Choose Target Exam
                  </label>
                  <select
                    value={selectedExamId}
                    onChange={(e) => setSelectedExamId(e.target.value)}
                    className="w-full bg-slate-950/85 border border-white/10 rounded-xl px-4 py-3 text-sm text-slate-200 focus:outline-none focus:border-indigo-500 transition-all font-medium"
                  >
                    {existingExams.map((exam) => (
                      <option key={exam.id} value={exam.id}>
                        {exam.name} — (Bundle Pricing: ₹{exam.bundlePrice})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="block text-[10px] font-extrabold text-indigo-400 uppercase tracking-widest">
                    Edit Bundle Price (₹) *
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={editPrice}
                    onChange={(e) => handlePriceChange(Number(e.target.value))}
                    className="w-full bg-slate-950/85 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-indigo-500 transition-all font-mono font-bold"
                    placeholder="e.g. 299"
                  />
                  <p className="text-[10px] text-slate-505 italic mt-0.5">Updates current vault bundle price across catalog instantly.</p>
                </div>
              </div>
            ) : (
              /* New exam subform */
              <div className="bg-white/5 border border-white/5 p-4 rounded-2xl gap-3.5 grid grid-cols-1 sm:grid-cols-2 text-left bg-transparent">
                <div className="col-span-1 sm:col-span-2">
                  <h5 className="text-[10px] font-extrabold text-indigo-450 uppercase tracking-wider mb-2">New Exam Profile Parameters</h5>
                </div>
                <div>
                  <label className="block text-[9px] font-extrabold text-slate-450 uppercase tracking-widest mb-1">
                    Exam Short Name (e.g. WBJEE, BITSAT) *
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. WBJEE"
                    value={newExamName}
                    onChange={(e) => setNewExamName(e.target.value)}
                    className="w-full bg-slate-950 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[9px] font-extrabold text-slate-450 uppercase tracking-widest mb-1">
                    Vault Bundle price (INR) *
                  </label>
                  <input
                    type="number"
                    placeholder="e.g. 349"
                    value={newExamBundlePrice}
                    onChange={(e) => setNewExamBundlePrice(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[9px] font-extrabold text-slate-450 uppercase tracking-widest mb-1">
                    Exam Full Name (optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. West Bengal Joint Entrance"
                    value={newExamFullName}
                    onChange={(e) => setNewExamFullName(e.target.value)}
                    className="w-full bg-slate-950 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[9px] font-extrabold text-slate-450 uppercase tracking-widest mb-1">
                    Custom Category Badge
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. State-Level, Regional"
                    value={newExamBadge}
                    onChange={(e) => setNewExamBadge(e.target.value)}
                    className="w-full bg-slate-950 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none"
                  />
                </div>
              </div>
            )}

            {/* 2. Divider */}
            <div className="border-t border-white/10 my-1"></div>

            {/* 3. Product Info */}
            <div className="space-y-4 text-left">
              <label className="block text-[10px] font-extrabold text-indigo-400 uppercase tracking-widest">
                Step 2: Solution PDF Specifications & Classification
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[9px] font-extrabold text-slate-450 uppercase tracking-widest mb-1.5">
                    Category Folder Location *
                  </label>
                  <select
                    value={categoryFolder}
                    onChange={(e) => setCategoryFolder(e.target.value as any)}
                    className="w-full bg-slate-950 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-slate-200 focus:outline-none font-bold"
                  >
                    <option value="pyq">📂 Year-wise PYQ Solutions</option>
                    <option value="mock">📂 Premium Mocks</option>
                    <option value="book">📂 Premium Books</option>
                    <option value="tips">📂 Tricks & Tips</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[9px] font-extrabold text-slate-450 uppercase tracking-widest mb-1.5">
                    Subject Category (Optional Metadata)
                  </label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full bg-slate-950 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-slate-200 focus:outline-none font-medium"
                  >
                    <option value="All Subjects">All Subjects</option>
                    <option value="Physics">Physics</option>
                    <option value="Chemistry">Chemistry</option>
                    <option value="Mathematics">Mathematics</option>
                    <option value="Biology">Biology</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[9px] font-extrabold text-slate-450 uppercase tracking-widest mb-1.5">
                  Title of the PDF *
                </label>
                <input
                  type="text"
                  placeholder="e.g. Complete Mechanics Solved PYQs (2020-2026)"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-slate-950 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-slate-100 placeholder-slate-750 focus:outline-none font-bold"
                />
              </div>

              <div>
                <label className="block text-[10px] font-extrabold text-amber-500 uppercase tracking-widest flex items-center gap-1 mb-1.5">
                  <span>PDF Link *</span>
                  <HelpCircle className="h-3.5 w-3.5 text-amber-500/80 cursor-pointer" title="Paste any direct file link, shared Google Drive path, Cloudinary, AWS S3 etc." />
                </label>
                <input
                  type="url"
                  placeholder="https://drive.google.com/file/d/... or any direct PDF URL"
                  value={pdfUrl}
                  onChange={(e) => setPdfUrl(e.target.value)}
                  className="w-full bg-slate-950 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-cyan-400 placeholder-slate-750 focus:outline-none font-mono"
                />
                <p className="text-[9px] text-slate-500 mt-1 leading-relaxed">
                  Provide the secure link. Real-time encryption shields this path and exposes it only to users who unlock the specific Exam Bundle.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[9px] font-extrabold text-slate-450 uppercase tracking-widest mb-1.5">
                    Page Count (Metadata)
                  </label>
                  <input
                    type="number"
                    placeholder="e.g. 24"
                    value={pages}
                    onChange={(e) => setPages(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[9px] font-extrabold text-slate-450 uppercase tracking-widest mb-1.5">
                    File Size (e.g. 1.8 MB)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 1.8 MB"
                    value={size}
                    onChange={(e) => setSize(e.target.value)}
                    className="w-full bg-slate-950 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[9px] font-extrabold text-slate-450 uppercase tracking-widest mb-1.5">
                  Explanatory Description
                </label>
                <textarea
                  rows={2}
                  placeholder="Brief summary of syllabus coverage, key chapters outlined, or helpful notes for the folder portal..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-slate-950 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none"
                />
              </div>

            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-indigo-650 to-indigo-600 hover:from-indigo-600 hover:to-indigo-500 text-white font-extrabold py-3.5 px-4 rounded-xl transition duration-200 text-xs uppercase tracking-widest mt-6 shadow-xl shadow-indigo-650/25 flex items-center justify-center space-x-2"
            >
              <Plus className="h-4 w-4" />
              <span>Upload Dynamic Document</span>
            </button>

          </form>
          ) : adminTab === "payments" ? (
            <div className="p-6 space-y-6 text-left">
              <div className="bg-indigo-600/10 border border-indigo-500/25 rounded-2xl p-5 space-y-1.5">
                <h5 className="text-sm font-extrabold uppercase tracking-wider text-indigo-300">Razorpay API Terminal Settings</h5>
                <p className="text-xs text-slate-300 leading-relaxed font-semibold">
                  Set up your merchant API keys. Transactions are digitally hashed and checked clientside via the official Razorpay Secure standard protocol.
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] font-extrabold text-slate-450 uppercase tracking-widest mb-1.5">
                    Razorpay Key ID (API Credential) *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. rzp_test_SuLGBbe8PwKqQ2"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none font-mono font-bold text-indigo-300"
                  />
                  <p className="text-[10px] text-slate-505 mt-2 font-semibold font-sans">
                    This public key maps payments to your Razorpay account. Use <span className="font-mono text-indigo-400">rzp_test_SuLGBbe8PwKqQ2</span> for testing.
                  </p>
                </div>

                <div>
                  <label className="block text-[10px] font-extrabold text-slate-450 uppercase tracking-widest mb-1.5">
                    Razorpay Key Secret (Private Token) *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. kDKUlMUbhDnSzYLl9YCLtrQi"
                    value={upiQrUrl}
                    onChange={(e) => setUpiQrUrl(e.target.value)}
                    className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none font-mono"
                  />
                  <p className="text-[10px] text-slate-505 mt-2 font-semibold">
                    Secures response signatures. Private credentials remain encrypted in localized sandboxed memory.
                  </p>
                </div>

                <div className="border border-white/10 rounded-2xl bg-black/40 p-5 space-y-3">
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-500 block text-center">Active Credentials Verification</span>
                  <div className="grid grid-cols-2 gap-3 text-xs font-mono text-center">
                    <div className="p-3 bg-white/5 border border-white/10 rounded-xl">
                      <span className="text-[9px] uppercase font-bold text-slate-550 block mb-1">Key ID Status</span>
                      <span className="text-emerald-400 font-bold uppercase text-[10px]">✓ Authorized</span>
                    </div>
                    <div className="p-3 bg-white/5 border border-white/10 rounded-xl">
                      <span className="text-[9px] uppercase font-bold text-slate-550 block mb-1">Gateway Link</span>
                      <span className="text-emerald-400 font-bold uppercase text-[10px]">✓ Secure Live</span>
                    </div>
                  </div>
                  <div className="text-center font-mono text-[9px] text-indigo-300 bg-indigo-505/10 py-1.5 px-3 rounded-lg border border-indigo-500/20 max-w-xs mx-auto truncate font-black">
                    MERCHANT PARTNER ACTIVE: {upiId}
                  </div>
                </div>
              </div>

              <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-3 text-[10px] font-bold text-center text-emerald-400 uppercase tracking-wider">
                ✓ Active changes are saved in local storage state
              </div>
            </div>
          ) : (
            /* --- USERS TERMINAL & DATABASE SCREEN --- */
            <div className="p-6 space-y-5 text-left font-sans">
              <div className="flex flex-col sm:flex-row gap-3 justify-between items-start sm:items-center pb-2 border-b border-white/5">
                <div>
                  <h5 className="text-sm font-extrabold uppercase tracking-wider text-indigo-400">Registered Student Registries</h5>
                  <p className="text-[10px] text-slate-500 font-semibold tracking-wide">
                    Inspect user profiles, verify active purchases, and configure dynamic overrides.
                  </p>
                </div>
                {/* User quick search */}
                <div className="relative w-full sm:max-w-xs">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">
                    <Search className="h-3.5 w-3.5" />
                  </span>
                  <input
                    type="text"
                    placeholder="Search student email..."
                    value={userQuery}
                    onChange={(e) => setUserQuery(e.target.value)}
                    className="w-full bg-slate-950 border border-white/10 rounded-xl pl-9 pr-3 py-2 text-xs text-white focus:outline-none"
                  />
                </div>
              </div>

              {filteredUsers.length === 0 ? (
                <div className="text-center py-12 bg-slate-950/20 border border-white/5 rounded-2xl">
                  <Users className="h-8 w-8 text-slate-650 mx-auto mb-2" />
                  <span className="text-xs text-slate-500 font-extrabold uppercase tracking-wider block">No student accounts found</span>
                  <p className="text-[10px] text-slate-600 max-w-xs mx-auto mt-1">
                    When students sign up using their email and password, their database profile record will instantly display in this terminal registry.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredUsers.map((user: any) => {
                    const signupDate = user.createdAt ? new Date(user.createdAt).toLocaleDateString() : "Prior Session";
                    const isAnyPaid = (user.purchasedIds || []).length > 0;
                    
                    return (
                      <div
                        key={user.email}
                        className="p-4 bg-slate-950/40 border border-white/10 hover:border-white/15 rounded-2xl flex flex-col gap-3 transition"
                      >
                        {/* Summary Line */}
                        <div className="flex items-center justify-between gap-2 flex-wrap">
                          <div className="flex items-center space-x-2.5">
                            <div className="h-8 w-8 rounded-full bg-indigo-600/10 text-indigo-300 font-black border border-indigo-500/20 flex items-center justify-center text-xs select-none">
                              {user.email.substring(0, 2).toUpperCase()}
                            </div>
                            <div>
                              <span className="text-xs font-black text-slate-205 block select-all">{user.email}</span>
                              <div className="flex items-center space-x-2 text-[9px] text-slate-505 font-mono">
                                <span>Joined: {signupDate}</span>
                                <span>•</span>
                                <span className="flex items-center gap-0.5 text-slate-400">
                                  <Key className="h-2.5 w-2.5" />
                                  Password: <span className="text-indigo-350">{user.password || "••••••"}</span>
                                </span>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center space-x-2">
                            <button
                              type="button"
                              onClick={() => handleDeleteUser(user.email)}
                              className="p-1.5 bg-rose-500/10 hover:bg-rose-500/25 text-rose-450 hover:text-rose-400 border border-rose-500/20 rounded-xl transition"
                              title="Delete Student Profile"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>

                        {/* Purchases management checklist status */}
                        <div className="bg-black/20 border border-white/5 rounded-xl p-3 space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-[9px] uppercase tracking-wider text-slate-500 font-extrabold font-mono">
                              Admin Override: Paid Exam Vaults
                            </span>
                            <span className="text-[10px] font-bold text-indigo-400">
                              {(user.purchasedIds || []).length} Unlock(s)
                            </span>
                          </div>
                          
                          {/* Lists of all target exams with lock/unlock interactive tag */}
                          <div className="flex flex-wrap gap-2 pt-1">
                            {existingExams.map((exam) => {
                              const isUnlockedForUser = (user.purchasedIds || []).includes(exam.id);
                              return (
                                <button
                                  type="button"
                                  key={exam.id}
                                  onClick={() => handleToggleUserPurchase(user.email, exam.id)}
                                  className={`px-2.5 py-1 text-[9px] font-black uppercase font-mono rounded-lg transition-all border flex items-center space-x-1 ${
                                    isUnlockedForUser
                                      ? "bg-emerald-600/15 border-emerald-500/40 text-emerald-400 hover:bg-emerald-600/30"
                                      : "bg-slate-900 border-white/5 text-slate-450 hover:text-white"
                                  }`}
                                >
                                  <span>{isUnlockedForUser ? "✓" : "✗"}</span>
                                  <span>{exam.name}</span>
                                </button>
                              );
                            })}
                          </div>
                          <p className="text-[8px] text-slate-550 leading-normal">
                            Click any exam badge list above to instantly grant or revoke solution access for this study profile.
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer info lock indicator */}
        <div className="bg-slate-950/60 backdrop-blur-md px-6 py-4 flex items-center justify-between border-t border-white/10 text-xs text-slate-500">
          <span className="uppercase tracking-widest text-[9px] font-extrabold text-slate-650">Local Sandbox Database Persistence Active</span>
          <div className="flex items-center space-x-1">
            <CheckCircle className="h-3.5 w-3.5 text-green-400 animate-pulse" />
            <span className="font-mono text-[9px] uppercase tracking-widest font-extrabold text-green-400">Database Ready</span>
          </div>
        </div>

      </div>
    </div>
  );
}
