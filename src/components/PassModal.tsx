import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, ExternalLink, X } from 'lucide-react';
import {
  GYM_BRANCHES,
  type BranchId,
  type SavedPass,
  type ShiftOption,
} from '../data/gymData';
import { EASE_OUT_EXPO } from './ScrollPrimitives';

interface PassModalProps {
  open: boolean;
  defaultBranch: BranchId;
  savedPass: SavedPass | null;
  onClose: () => void;
  onSavePass: (pass: SavedPass) => void;
  onResetPass: () => void;
}

const SHIFTS: ShiftOption[] = [
  'Morning (05:00 – 11:30 AM)',
  'Afternoon (11:30 AM – 04:00 PM)',
  'Evening (04:00 – 11:00 PM)',
];

export function PassModal({
  open,
  defaultBranch,
  savedPass,
  onClose,
  onSavePass,
  onResetPass,
}: PassModalProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [branchId, setBranchId] = useState<BranchId>(defaultBranch);
  const [shift, setShift] = useState<ShiftOption>(SHIFTS[0]);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setBranchId(defaultBranch);
  }, [defaultBranch]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const digitsOnly = phone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (digitsOnly.length !== 10) {
      setError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }

    setError(null);
    const branch = GYM_BRANCHES[branchId];
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    onSavePass({
      code: `IH-${randomNum}`,
      fullName: trimmedName,
      phone: digitsOnly,
      branchId,
      branchName: branch.shortName,
      shift,
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    });
  };

  const handleCopy = async () => {
    if (!savedPass) return;
    try {
      await navigator.clipboard.writeText(savedPass.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Lock in ₹500/month walk-in pass"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#0A0A0B]/90 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl border border-white/15 bg-[#16161A] overflow-hidden shadow-2xl"
          >
            <div className="px-6 py-4 bg-[#0F0F12] border-b border-white/[0.09] flex items-center justify-between gap-4">
              <h3 className="font-display text-lg font-bold text-white">
                {savedPass ? 'Your Walk-In Pass' : 'Lock In ₹500/mo Pass'}
              </h3>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="w-9 h-9 rounded-full border border-white/15 bg-[#1D1D22] text-white hover:border-[#EA1C26] hover:text-[#EA1C26] flex items-center justify-center transition-colors duration-150 shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {savedPass ? (
              <div className="p-6 flex flex-col gap-5">
                <div className="rounded-xl bg-[#0A0A0B] border border-white/[0.09] p-5 flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-cond text-xs uppercase tracking-[0.18em] text-[#E9C46A]">
                      Rate Locked · ₹500/month
                    </span>
                    <span className="text-xs text-[#A2A2AD]">{savedPass.createdAt}</span>
                  </div>

                  <div className="flex items-center justify-between gap-3 py-3 border-y border-white/[0.08]">
                    <div>
                      <div className="text-xs text-[#A2A2AD]">Pass Code</div>
                      <div className="font-cond text-4xl font-bold text-[#EA1C26] tabular-nums tracking-wider">
                        {savedPass.code}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-white/15 bg-[#1D1D22] text-xs font-semibold text-white hover:border-[#EA1C26] transition-colors duration-150 cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#E9C46A]" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <dl className="flex flex-col gap-2 text-sm">
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#A2A2AD]">Name</dt>
                      <dd className="text-white font-medium text-right">{savedPass.fullName}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#A2A2AD]">Branch</dt>
                      <dd className="text-white font-medium text-right">
                        {GYM_BRANCHES[savedPass.branchId].shortName}, Nagpur
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#A2A2AD]">Shift</dt>
                      <dd className="text-white text-xs text-right tabular-nums">{savedPass.shift}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#A2A2AD]">Mobile</dt>
                      <dd className="text-white text-xs tabular-nums text-right">+91 {savedPass.phone}</dd>
                    </div>
                  </dl>
                </div>

                <p className="text-xs leading-relaxed text-[#A2A2AD]">
                  Show this code at the front desk to start your ₹500/month membership. Payment is collected at the gym.
                </p>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={GYM_BRANCHES[savedPass.branchId].mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#EA1C26] text-white text-sm font-semibold hover:bg-[#ff3b3b] transition-colors duration-150"
                  >
                    <span>Get Directions</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={onResetPass}
                    className="px-5 py-3 rounded-full border border-white/15 bg-[#1D1D22] text-sm font-semibold text-[#C7C7CF] hover:text-white hover:border-[#EA1C26] transition-colors duration-150 cursor-pointer"
                  >
                    Edit Details
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4" noValidate>
                <p className="text-sm text-[#C7C7CF]">
                  Lock in ₹500/month and get a walk-in pass code for Bajaj Nagar or Pratap Nagar.
                </p>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="pass-name" className="text-xs font-semibold text-white">
                    Full Name
                  </label>
                  <input
                    id="pass-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Rohan Kulkarni"
                    className="w-full rounded-lg border border-white/15 bg-[#0A0A0B] px-4 py-2.5 text-sm text-white placeholder:text-[#A2A2AD]/60 focus:border-[#EA1C26] focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="pass-phone" className="text-xs font-semibold text-white">
                    Mobile Number (10 digits)
                  </label>
                  <input
                    id="pass-phone"
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                    placeholder="9823012345"
                    className="w-full rounded-lg border border-white/15 bg-[#0A0A0B] px-4 py-2.5 text-sm text-white placeholder:text-[#A2A2AD]/60 focus:border-[#EA1C26] focus:outline-none tabular-nums"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold text-white">Preferred Branch</span>
                  <div className="grid grid-cols-2 gap-3">
                    {(['bajaj', 'pratap'] as BranchId[]).map((id) => {
                      const isActive = branchId === id;
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => setBranchId(id)}
                          className={`px-3 py-2.5 rounded-lg text-xs font-semibold transition-colors duration-150 cursor-pointer ${
                            isActive
                              ? 'bg-[#EA1C26] text-white border border-[#EA1C26]'
                              : 'bg-[#0A0A0B] text-[#C7C7CF] border border-white/15 hover:border-[#EA1C26]'
                          }`}
                        >
                          {GYM_BRANCHES[id].shortName}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="pass-shift" className="text-xs font-semibold text-white">
                    Preferred Shift
                  </label>
                  <select
                    id="pass-shift"
                    value={shift}
                    onChange={(e) => setShift(e.target.value as ShiftOption)}
                    className="w-full rounded-lg border border-white/15 bg-[#0A0A0B] px-4 py-2.5 text-sm text-white focus:border-[#EA1C26] focus:outline-none"
                  >
                    {SHIFTS.map((opt) => (
                      <option key={opt} value={opt} className="bg-[#0A0A0B] text-white">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                {error && (
                  <p role="alert" className="text-xs font-medium text-[#ff8b8b]">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="mt-1 w-full inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#EA1C26] text-white text-sm font-semibold hover:bg-[#ff3b3b] transition-colors duration-150 cursor-pointer"
                >
                  Generate Walk-In Pass
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
