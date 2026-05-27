import React from "react";
import { X, HelpCircle, ShieldCheck, Mail, ShieldAlert, BadgeCheck } from "lucide-react";

interface SupportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SupportModal({ isOpen, onClose }: SupportModalProps) {
  if (!isOpen) return null;

  const faqs = [
    {
      q: "Can I download the PDF directly onto my computer/device?",
      a: "No. To completely prevent raw PDF piracy, distribution, and unauthorized printing, solutions are loaded inside our secure visual DRM viewer canvas. You can read, zoom, and navigate them endlessly during any browser session, but direct file extraction is locked.",
      icon: ShieldAlert,
      iconColor: "text-rose-400"
    },
    {
      q: "Why is text selection, highlighting, or right-clicking disabled?",
      a: "These restrict scraper bots and browser extension modules from copy-scraping scientific formulas and copyrighted latex expressions. The canvas includes real-time user-specific email watermarking logs for full study trace protections.",
      icon: ShieldCheck,
      iconColor: "text-indigo-400"
    },
    {
      q: "What happens if my payment is deducted but state stays Locked?",
      a: "Don't worry! Our checkout utilizes automatic dual-channel transaction tracking. If a session sync issue occurs, hit 'Contact Support' below or refresh the browser. Rest guaranteed, your transaction identifier is stored safely on secure banking servers.",
      icon: HelpCircle,
      iconColor: "text-amber-400"
    },
    {
      q: "Are these solutions and algebraic proofs 100% correct?",
      a: "Yes. All year-wise competitive shifts are triple-validated by senior educational faculty and IIT graduates. Every physics calculation, organic reaction mechanism, and mathematical limit proof is fully-detailed with core exam shortcuts.",
      icon: BadgeCheck,
      iconColor: "text-emerald-400"
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-md" onClick={onClose} />

      {/* Box */}
      <div className="relative bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl text-white">
        
        {/* Header */}
        <div className="bg-slate-950/60 backdrop-blur-md px-6 py-4 flex items-center justify-between border-b border-white/10">
          <div className="flex items-center space-x-2.5">
            <HelpCircle className="h-5 w-5 text-indigo-400" />
            <div>
              <h4 className="text-sm font-extrabold uppercase tracking-widest text-white">Security FAQ & Cust Support</h4>
              <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">Official customer handbook and anti-piracy queries</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition">
            <X className="h-4 w-4 text-slate-400 hover:text-white" />
          </button>
        </div>

        {/* Content list */}
        <div className="p-6 max-h-[60vh] overflow-y-auto space-y-6">
          <div className="grid gap-4">
            {faqs.map((faq, idx) => {
              const Icon = faq.icon;
              return (
                <div key={idx} className="bg-white/5 border border-white/10 p-4 rounded-2xl space-y-2 text-left">
                  <div className="flex items-center space-x-2.5">
                    <Icon className={`h-4.5 w-4.5 ${faq.iconColor} flex-shrink-0`} />
                    <h5 className="font-bold text-sm text-slate-100">{faq.q}</h5>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed pl-7">{faq.a}</p>
                </div>
              );
            })}
          </div>

          {/* Core Support Link Box */}
          <div className="bg-white/5 border border-white/10 p-4 rounded-xl text-center space-y-2.5 font-sans">
            <p className="text-xs font-bold text-indigo-300 uppercase tracking-widest">Still have questions or need help?</p>
            <p className="text-xs text-slate-450 max-w-md mx-auto leading-relaxed">
              Our engineering support team answers academic queries within 2 hours. Email our secure desk along with your transaction records.
            </p>
            <span className="inline-flex items-center space-x-2 bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 py-1.5 px-3.5 rounded-lg text-xs font-mono font-bold">
              <Mail className="h-3.5 w-3.5" />
              <span>exanprep.pro.ty@gmail.com</span>
            </span>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-slate-950/60 backdrop-blur-md px-6 py-4 flex items-center justify-between border-t border-white/10 text-xs text-slate-500">
          <span className="uppercase tracking-widest text-[9px] font-extrabold text-slate-500">Official Customer Guidebook</span>
          <span className="font-mono text-[9px] uppercase tracking-widest font-extrabold text-indigo-400">VERIFIED ENCRYPTION PORTAL</span>
        </div>

      </div>
    </div>
  );
}
