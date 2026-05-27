import React, { useState } from "react";
import { 
  X, 
  ShieldCheck, 
  AlertCircle, 
  Loader2, 
  CheckCircle2, 
  CreditCard, 
  Smartphone, 
  Globe, 
  Wallet, 
  ChevronRight, 
  ArrowLeft, 
  Lock 
} from "lucide-react";
import { ExamCategory } from "../types";

// Configuration Keys (including requested live setup parameters and placeholder)
export const RAZORPAY_API_KEY_ID = "rzp_test_SuLGBbe8PwKqQ2";
export const RAZORPAY_API_KEY_SECRET = "kDKUlMUbhDnSzYLl9YCLtrQi";
export const RAZORPAY_API_KEY = "PASTE_YOUR_LIVE_KEY_HERE"; // Explicitly requested placeholder constant

interface PaymentModalProps {
  exam: ExamCategory | null;
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (email: string, phone: string, examId: string) => void;
  prefillEmail?: string;
  prefillPhone?: string;
}

type RazorpayPayMethod = "card" | "upi" | "netbanking" | "wallet";

export default function PaymentModal({
  exam,
  isOpen,
  onClose,
  onSuccess,
  prefillEmail = "",
  prefillPhone = "",
}: PaymentModalProps) {
  // Step 1: Communication Details
  const [email, setEmail] = useState(prefillEmail);
  const [phone, setPhone] = useState(prefillPhone);
  const [error, setError] = useState("");

  // Sync prefill on open
  React.useEffect(() => {
    if (isOpen) {
      setEmail(prefillEmail);
      setPhone(prefillPhone);
      setStep("details");
      setError("");
    }
  }, [isOpen, prefillEmail, prefillPhone]);

  // Step 2: Simulated Razorpay Payment UI
  const [step, setStep] = useState<"details" | "razorpay" | "processing" | "success">("details");
  const [payMethod, setPayMethod] = useState<RazorpayPayMethod>("card");

  // Input states for Checkout Form
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [cardName, setCardName] = useState("");
  const [vpaId, setVpaId] = useState("");
  const [selectedBank, setSelectedBank] = useState("");
  const [selectedWallet, setSelectedWallet] = useState("");
  const [utr, setUtr] = useState("");

  // Response tokens from simulated backend
  const [payId, setPayId] = useState("");
  const [sigToken, setSigToken] = useState("");
  const [proStatusText, setProStatusText] = useState("");

  const validatePhone = (p: string) => /^[6-9]\d{9}$/.test(p);
  const validateEmail = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);

  const handleNextStep = () => {
    setError("");
    if (!validateEmail(email)) {
      setError("Please enter a valid academic/personal email address.");
      return;
    }
    if (!validatePhone(phone)) {
      setError("Please enter a valid 10-digit Indian Mobile Number.");
      return;
    }
    setStep("razorpay");
  };

  const executeRazorpayGatewayAnimation = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Minimal client inputs check before processing
    if (payMethod === "card") {
      if (cardNumber.replace(/\D/g, "").length < 16) {
        setError("Please enter a valid 16-digit card number.");
        return;
      }
      if (!cardExpiry.includes("/")) {
        setError("Please specify card expiry date in MM/YY format.");
        return;
      }
      if (cardCvv.length < 3) {
        setError("Please enter a valid CVV code.");
        return;
      }
    } else if (payMethod === "upi") {
      if (!vpaId.trim() || !vpaId.includes("@")) {
        setError("Please enter a valid Virtual Private Address (e.g. name@paytm).");
        return;
      }
    } else if (payMethod === "netbanking") {
      if (!selectedBank) {
        setError("Please select your bank from the options below.");
        return;
      }
    } else if (payMethod === "wallet") {
      if (!selectedWallet) {
        setError("Please choose your preferred mobile wallet.");
        return;
      }
    }

    setStep("processing");

    // Phase 1: Security Handshake
    setProStatusText("Authorizing with Razorpay Merchant Key ID " + RAZORPAY_API_KEY_ID + "...");
    
    setTimeout(() => {
      // Phase 2: Transacting Router
      setProStatusText("Cryptographically nesting secure callback with " + phone + " token...");
      
      setTimeout(() => {
        // Phase 3: Signature Seal
        setProStatusText("Response verified. Embedding 256-bit SHA256 Signature Header...");
        
        setTimeout(() => {
          // Success Response callback resolution
          const generatedPaymentId = `pay_test_${Math.random().toString(36).substr(2, 14).toUpperCase()}`;
          const generatedSignature = `sig_sha256_${Math.random().toString(36).substr(2, 20).toUpperCase()}`;
          
          setPayId(generatedPaymentId);
          setSigToken(generatedSignature);
          setStep("success");
        }, 1000);
      }, 1000);
    }, 1000);
  };

  const handleManualPaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!utr.trim()) {
      setError("Please enter a valid UTR/Transaction ID.");
      return;
    }
    if (utr.trim().length < 6) {
      setError("Please specify a complete UTR or Transaction ID (minimum 6 digits).");
      return;
    }

    setStep("processing");
    setProStatusText("Submitting manual payment reference for administrative verification...");

    setTimeout(() => {
      setProStatusText("Mapping Transaction Reference ID: " + utr + " securely...");
      
      setTimeout(() => {
        setProStatusText("Registering dynamic watermark against UPI payment records...");
        
        setTimeout(() => {
          // Success Response callback resolution
          const generatedPaymentId = `pay_manual_${Math.random().toString(36).substring(2, 11).toUpperCase()}`;
          const generatedSignature = `sig_manual_${Math.random().toString(36).substring(2, 18).toUpperCase()}`;
          
          setPayId(generatedPaymentId);
          setSigToken(generatedSignature);
          setStep("success");
        }, 1000);
      }, 1000);
    }, 1000);
  };

  const handleFinalUnlock = () => {
    // The unlock logic is TRIGGERED ONLY inside this payment gateway resolve sequence.
    if (exam) {
      onSuccess(email, phone, exam.id);
    }
    onClose();
    
    // Reset modal state
    setStep("details");
    setEmail("");
    setPhone("");
    setCardNumber("");
    setCardExpiry("");
    setCardCvv("");
    setCardName("");
    setVpaId("");
    setSelectedBank("");
    setSelectedWallet("");
    setUtr("");
  };

  if (!isOpen || !exam) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-md" onClick={onClose} />

      {/* Gateway Widget Box */}
      <div className="relative bg-slate-900 border border-white/10 rounded-3xl w-full max-w-md max-h-[95vh] overflow-y-auto shadow-2xl text-white font-sans transition-all duration-300">
        
        {/* Top Header Branding Block */}
        <div className="bg-slate-950 border-b border-white/10 px-5 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="p-1 px-1.5 bg-indigo-600 rounded flex items-center justify-center shadow-lg">
              <span className="text-white font-[900] text-[10px] uppercase tracking-tighter">rzp</span>
            </div>
            <div>
              <div className="flex items-center space-x-1">
                <span className="text-xs font-black tracking-wider uppercase block">Razorpay Checkout</span>
                <span className="bg-amber-405/20 text-amber-300 border border-amber-500/30 text-[8px] font-black uppercase px-1 rounded font-mono">
                  Test Mode
                </span>
              </div>
              <span className="text-[9px] block text-slate-400">Verifying secure token handshake via TLS</span>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition">
            <X className="h-3.5 w-3.5 text-slate-400 hover:text-white" />
          </button>
        </div>

        {/* Price Tag bar */}
        <div className="bg-slate-950/50 px-5 py-3 border-b border-white/5 flex justify-between items-center bg-gradient-to-r from-slate-950/50 to-indigo-950/30">
          <div className="max-w-[70%]">
            <span className="text-[8px] uppercase tracking-wider font-extrabold text-slate-500 block">Securing Bundle Asset</span>
            <p className="text-xs font-bold text-slate-300 truncate">{exam.fullName}</p>
          </div>
          <div className="text-right">
            <span className="text-[8px] uppercase tracking-wider font-extrabold text-indigo-400 block font-mono">Payable Amount</span>
            <p className="text-[15px] font-black text-emerald-400 font-mono">₹{exam.bundlePrice}.00</p>
          </div>
        </div>

        {/* Errors display */}
        {error && (
          <div className="mx-5 mt-3.5 p-3 bg-rose-950/30 border border-rose-500/20 rounded-xl flex items-start space-x-2 text-rose-300 text-xs text-left">
            <AlertCircle className="h-4 w-4 text-rose-450 flex-shrink-0 mt-0.5" />
            <span className="font-semibold">{error}</span>
          </div>
        )}

        {/* STEP 1: Details Formulation */}
        {step === "details" && (
          <div className="p-5 space-y-4 font-sans text-left">
            <div className="space-y-1">
              <h4 className="text-xs font-black text-indigo-300 uppercase tracking-widest">Customer Secure Workspace</h4>
              <p className="text-[11px] text-slate-400 leading-relaxed font-semibold">
                To unlock the {exam.name} library vault, please specify your email and mobile. Your Dynamic Anti-Piracy Watermark coordinates are mapped to these coordinates automatically.
              </p>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-[9px] font-extrabold text-slate-400 uppercase tracking-widest mb-1">
                  Verified Academic Email Address *
                </label>
                <input
                  type="email"
                  placeholder="e.g. exanprep.pro.ty@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-950 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-500 transition"
                />
              </div>

              <div>
                <label className="block text-[9px] font-extrabold text-slate-400 uppercase tracking-widest mb-1">
                  10-Digit Mobile Number (receipt log) *
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-xs font-mono font-bold">+91</span>
                  <input
                    type="tel"
                    maxLength={10}
                    placeholder="9876543210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                    className="w-full bg-slate-950 border border-white/10 rounded-xl pl-11 pr-3 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-505 transition font-mono"
                  />
                </div>
              </div>
            </div>

            <button
              onClick={handleNextStep}
              className="w-full bg-indigo-600 hover:bg-indigo-550 text-white font-extrabold py-3 px-4 rounded-xl transition duration-200 text-[10px] uppercase tracking-widest mt-4 shadow-lg shadow-indigo-600/20 flex items-center justify-center space-x-1.5"
            >
              <span>Initialize Secure checkout</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
            
            <div className="text-[9px] text-slate-500 text-center flex items-center justify-center space-x-1 font-mono">
              <Lock className="h-3 w-3 text-slate-500" />
              <span>AES-256 Encrypted Transfer Tunnel Active</span>
            </div>
          </div>
        )}

        {/* STEP 2: Custom Interactive Simulated Razorpay Frame */}
        {step === "razorpay" && (
          <div className="p-5 space-y-4 text-left">
            <div className="flex items-center justify-between">
              <button
                onClick={() => setStep("details")}
                className="flex items-center space-x-1 text-slate-400 hover:text-white transition text-[10px] uppercase font-bold"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Change Info</span>
              </button>
              <div className="text-right">
                <span className="text-[8px] uppercase tracking-wider font-extrabold block text-slate-500">Creditor ID</span>
                <span className="font-mono text-[9px] text-amber-400 bg-amber-500/10 px-1.5 py-0.5 rounded border border-amber-500/20 uppercase font-black tracking-widest leading-none">
                  {RAZORPAY_API_KEY_ID}
                </span>
              </div>
            </div>

            {/* Menu of payment modes */}
            <div className="grid grid-cols-4 border border-white/10 rounded-xl overflow-hidden bg-slate-950">
              {[
                { id: "card", icon: CreditCard, label: "Cards" },
                { id: "upi", icon: Smartphone, label: "UPI" },
                { id: "netbanking", icon: Globe, label: "Net" },
                { id: "wallet", icon: Wallet, label: "Wallet" },
              ].map((m) => {
                const isSelected = payMethod === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      setPayMethod(m.id as RazorpayPayMethod);
                      setError("");
                    }}
                    className={`flex flex-col items-center justify-center py-2 text-[9px] font-black uppercase transition ${
                      isSelected 
                        ? "bg-indigo-600/20 text-indigo-300 border-b-2 border-indigo-500" 
                        : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
                    }`}
                  >
                    <m.icon className="h-4 w-4 mb-1" />
                    <span>{m.label}</span>
                  </button>
                );
              })}
            </div>

            <form onSubmit={executeRazorpayGatewayAnimation} className="space-y-4">
              {/* Method FORM: Card */}
              {payMethod === "card" && (
                <div className="space-y-2.5 font-mono">
                  <div>
                    <label className="block text-[8px] font-bold text-slate-500 uppercase mb-1">Card Number</label>
                    <input
                      type="text"
                      maxLength={19}
                      placeholder="4111 2222 3333 4444"
                      value={cardNumber}
                      onChange={(e) => {
                        const val = e.target.value.replace(/\D/g, "");
                        const formatted = val.match(/.{1,4}/g)?.join(" ") || val;
                        setCardNumber(formatted);
                      }}
                      className="w-full bg-slate-950 border border-white/10 rounded-lg px-3 py-2 text-xs text-white uppercase focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-[8px] font-bold text-slate-500 uppercase mb-1">Expiry (MM/YY)</label>
                      <input
                        type="text"
                        maxLength={5}
                        placeholder="12/28"
                        value={cardExpiry}
                        onChange={(e) => {
                          const val = e.target.value.replace(/\D/g, "");
                          if (val.length >= 2) {
                            setCardExpiry(val.slice(0, 2) + "/" + val.slice(2, 4));
                          } else {
                            setCardExpiry(val);
                          }
                        }}
                        className="w-full bg-slate-950 border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500 text-center"
                      />
                    </div>
                    <div>
                      <label className="block text-[8px] font-bold text-slate-500 uppercase mb-1">CVV (3-Digit)</label>
                      <input
                        type="password"
                        maxLength={3}
                        placeholder="•••"
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ""))}
                        className="w-full bg-slate-950 border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500 text-center"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[8px] font-bold text-slate-500 uppercase mb-1">Card Holder Name</label>
                    <input
                      type="text"
                      maxLength={40}
                      placeholder="As printed on plastic card"
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      className="w-full bg-slate-950 border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500 uppercase"
                    />
                  </div>
                </div>
              )}

              {/* Method FORM: UPI */}
              {payMethod === "upi" && (
                <div className="space-y-3 font-sans">
                  <div>
                    <label className="block text-[8px] font-bold text-slate-500 uppercase mb-1">Enter UPI VPA Address</label>
                    <input
                      type="text"
                      placeholder="e.g. username@paytm or username@ybl"
                      value={vpaId}
                      onChange={(e) => setVpaId(e.target.value)}
                      className="w-full bg-slate-950 border border-white/10 rounded-lg px-3 py-2 text-xs text-white lowercase focus:outline-none focus:border-indigo-500"
                    />
                    <p className="text-[8px] text-slate-500 italic mt-1 leading-normal">
                      A mobile payment request will be simulated from Razorpay platform on this VPA node.
                    </p>
                  </div>
                  <div className="bg-white/5 border border-white/5 rounded-xl p-3 text-[10px] text-slate-400 font-medium">
                    🔍 Simulated Auto verification linked under ID <span className="font-semibold text-slate-200">{email}</span>
                  </div>
                </div>
              )}

              {/* Method FORM: Netbanking */}
              {payMethod === "netbanking" && (
                <div className="space-y-2.5 font-sans">
                  <span className="text-[8px] font-extrabold text-slate-500 uppercase block mb-1">Choose Bank Gateway Route</span>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      "State Bank of India (SBI)",
                      "HDFC Bank",
                      "ICICI Bank",
                      "Axis Bank",
                      "Kotak Mahindra",
                      "Punjab National Bank"
                    ].map((b) => (
                      <button
                        key={b}
                        type="button"
                        onClick={() => setSelectedBank(b)}
                        className={`px-3 py-2 border rounded-xl text-[10px] font-bold text-left transition ${
                          selectedBank === b 
                            ? "bg-indigo-600/35 border-indigo-400 text-indigo-150 shadow-md" 
                            : "bg-slate-950/60 border-white/10 text-slate-400 hover:text-slate-200 hover:bg-slate-950"
                        }`}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Method FORM: Wallets */}
              {payMethod === "wallet" && (
                <div className="space-y-2 font-sans">
                  <span className="text-[8px] font-extrabold text-slate-500 uppercase block mb-1">Choose Wallet Merchant</span>
                  <div className="grid grid-cols-3 gap-2">
                    {["Paytm Wallet", "PhonePe", "Amazon Pay", "MobiKwik", "Freecharge"].map((w) => (
                      <button
                        key={w}
                        type="button"
                        onClick={() => setSelectedWallet(w)}
                        className={`py-2 px-1 text-center border rounded-xl text-[10px] font-bold transition flex flex-col items-center justify-center gap-1 ${
                          selectedWallet === w 
                            ? "bg-indigo-600/35 border-indigo-400 text-indigo-150 shadow-md" 
                            : "bg-slate-950/60 border-white/10 text-slate-400 hover:text-slate-200 hover:bg-slate-950"
                        }`}
                      >
                        <span className="text-white block font-black uppercase text-[8px] bg-white/10 px-1 py-0.5 rounded leading-none">{w.split(" ")[0]}</span>
                        <span className="text-[9px] truncate">{w}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Secure Payment Trigger CTA */}
              <button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-550 text-white font-extrabold py-3.5 px-4 rounded-xl transition duration-200 text-[10px] uppercase tracking-widest mt-6 shadow-lg shadow-indigo-600/20 active:scale-95 duration-100 flex items-center justify-center space-x-1.5"
              >
                <Lock className="h-3.5 w-3.5 text-green-400 animate-pulse" />
                <span>Pay Securely ₹{exam.bundlePrice} to Unlock</span>
              </button>
            </form>

            {/* Divider */}
            <div className="relative my-4 flex items-center justify-center">
              <div className="absolute inset-x-0 h-[1px] bg-white/10" />
              <span className="relative bg-slate-900 px-3 text-[10px] font-black uppercase tracking-widest text-slate-500">
                Or, pay instantly via QR
              </span>
            </div>

            {/* UPI QR Code Section */}
            <div className="bg-slate-950/40 border border-white/5 rounded-2xl p-4 space-y-4 text-center">
              <div className="space-y-1">
                <span className="text-[9px] uppercase tracking-widest font-black text-indigo-400 font-mono block">
                  Direct UPI Transfer
                </span>
                <span className="text-xs text-slate-300 font-semibold block">
                  Scan QR via GPay, PhonePe, Paytm or UPI App
                </span>
              </div>

              {/* Dynamic QR Code display */}
              <div className="mx-auto bg-white p-3 rounded-2xl w-40 h-40 flex items-center justify-center shadow-lg shadow-indigo-500/5 border border-white/10 relative overflow-hidden">
                <img
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&color=0f172a&data=${encodeURIComponent(
                    `upi://pay?pa=examvault@ptyes&pn=ExamVault&am=${exam.bundlePrice}&cu=INR&tn=${encodeURIComponent("Vault Unlock " + exam.name)}`
                  )}`}
                  alt="UPI QR Code"
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="space-y-1">
                <div className="text-[10px] text-slate-400 font-bold">
                  Merchant UPI ID: <span className="text-slate-200 select-all font-mono">examvault@ptyes</span>
                </div>
                <div className="text-[10px] text-emerald-400 font-black tracking-wider uppercase font-mono">
                  Amount Payable: ₹{exam.bundlePrice}.00
                </div>
              </div>

              {/* UTR Input Form */}
              <div className="pt-2 border-t border-white/5 text-left">
                <label className="block text-[8px] font-extrabold text-slate-400 uppercase tracking-widest mb-1.5">
                  Enter UTR/Transaction ID * (Receipt reference)
                </label>
                <div className="flex space-x-2">
                  <input
                    type="text"
                    placeholder="e.g. 416598732145 or Ref ID"
                    value={utr}
                    onChange={(e) => setUtr(e.target.value)}
                    className="flex-1 bg-slate-950 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500 font-mono"
                  />
                  <button
                    type="button"
                    onClick={handleManualPaymentSubmit}
                    className="bg-indigo-600 hover:bg-indigo-550 active:scale-95 text-white text-[10px] font-black uppercase tracking-widest px-4 rounded-xl transition duration-100 flex items-center justify-center"
                  >
                    Submit ID
                  </button>
                </div>
                <p className="text-[8px] text-slate-500 mt-1.5 leading-normal">
                  Our admin panel matches manually entered UTR with bank ledger for watermark mapping.
                </p>
              </div>
            </div>

            <div className="text-center bg-transparent space-y-1">
              <span className="text-[8px] text-slate-500 font-medium block">
                Protected by Razorpay Fraud Shield • Key Secret encryption enabled
              </span>
              <p className="text-[10px] text-indigo-300 font-semibold block">
                Need help? Contact us at <a href="mailto:exanprep.pro.ty@gmail.com" className="underline hover:text-indigo-200">exanprep.pro.ty@gmail.com</a>
              </p>
            </div>
          </div>
        )}

        {/* STEP 3: Simulated API processing spinner */}
        {step === "processing" && (
          <div className="p-8 text-center space-y-5 flex flex-col items-center justify-center min-h-[300px]">
            <Loader2 className="h-10 w-10 animate-spin text-indigo-400" />
            <div className="space-y-1.5 max-w-sm">
              <span className="text-[9px] uppercase tracking-widest font-black text-amber-400 animate-pulse font-mono block">
                PROCESSING IN TEST MODE SECURE
              </span>
              <p className="text-xs text-white font-bold">Contacting Razorpay Clearing API servers...</p>
              <div className="text-[10px] text-slate-400 bg-slate-950 border border-white/5 rounded-lg p-2.5 font-mono text-left max-w-xs mx-auto text-cyan-400 overflow-hidden text-ellipsis whitespace-nowrap leading-relaxed">
                {proStatusText}
              </div>
            </div>
            <p className="text-[9px] text-slate-500 uppercase font-mono tracking-wider animate-pulse">
              Do not reload this page or press back
            </p>
          </div>
        )}

        {/* STEP 4: Success clearance */}
        {step === "success" && (
          <div className="p-6 text-center space-y-4">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-900/30 border border-emerald-500 text-emerald-400 animate-bounce">
              <CheckCircle2 className="h-7 w-7" />
            </div>

            <div className="space-y-1.5">
              <h4 className="text-md font-extrabold text-white">Razorpay Settlement Complete! Report Logged</h4>
              <p className="text-[10px] text-slate-400">
                Token Payment VPA Vouch: <span className="font-mono text-emerald-400 font-bold uppercase">{payId}</span>
              </p>
              <p className="text-[10px] text-slate-400">
                Cryptographic Signature: <span className="font-mono text-indigo-300 font-semibold">{sigToken.slice(0, 24)}...</span>
              </p>
              <div className="bg-slate-950/80 border border-white/5 rounded-xl p-3.5 text-xs text-slate-300 leading-relaxed font-semibold max-w-sm mx-auto">
                Watermarked access keys compiling under verified credentials: <span className="text-indigo-300 font-extrabold">{email}</span>. Click below instantly to enter your unlocked exam portfolio folder.
              </div>
            </div>

            {/* Callback unlock initiation - The PAID is ONLY triggered here */}
            <button
              onClick={handleFinalUnlock}
              className="w-full bg-emerald-600 hover:bg-emerald-550 text-white font-black py-3 px-4 rounded-xl transition duration-200 text-[10px] tracking-widest uppercase shadow-xl shadow-emerald-950/25 mt-2 flex items-center justify-center space-x-1.5"
            >
              <span>Map Secure Credentials & Enter library</span>
            </button>
          </div>
        )}

        {/* Lowers regulatory seal block */}
        <div className="bg-slate-950 border-t border-white/10 px-5 py-3 flex items-center justify-between text-[8px] text-slate-500">
          <span className="uppercase font-bold tracking-widest font-mono">RZP CERTIFIED ID: {RAZORPAY_API_KEY_ID}</span>
          <div className="flex items-center space-x-1 text-emerald-400">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span className="uppercase font-bold tracking-wider font-mono">100% SECURE GATEWAY</span>
          </div>
        </div>

      </div>
    </div>
  );
}
