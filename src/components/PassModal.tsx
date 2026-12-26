import { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, X } from 'lucide-react';
import {
  GYM_BRANCHES,
  type BranchId,
  type SavedPass,
  type ShiftOption,
} from '../data/gymData';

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

  if (!open) return null;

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
    const newPass: SavedPass = {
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
    };
    onSavePass(newPass);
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
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Lock in ₹500/month walk-in pass"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#0D0E12]/90 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-xl border border-[#343439] bg-[#1A1B20] overflow-hidden"
      >
        <div className="px-6 py-4 bg-[#0D0E12] border-b border-[#343439] flex items-center justify-between gap-4">
          <h3 className="font-display text-lg font-bold text-[#E3E2E7]">
            {savedPass ? 'Your Walk-In Pass' : 'Lock In ₹500/mo Pass'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-full border border-[#343439] bg-[#1F1F24] text-[#E3E2E7] hover:border-[#FF5A1F] hover:text-[#FF5A1F] flex items-center justify-center transition-colors duration-150 shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {savedPass ? (
          <div className="p-6 flex flex-col gap-5">
            <div className="rounded-xl bg-[#0D0E12] border border-[#343439] p-5 flex flex-col gap-4">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-xs text-[#FEB700]">
                  RATE LOCKED · ₹500/MONTH
                </span>
                <span className="font-mono text-xs text-[#919095]">
                  {savedPass.createdAt}
                </span>
              </div>

              <div className="flex items-center justify-between gap-3 py-3 border-y border-[#292A2E]">
                <div>
                  <div className="text-xs text-[#919095]">Pass Code</div>
                  <div className="font-mono text-3xl font-bold text-[#FF5A1F] tabular-nums tracking-wide">
                    {savedPass.code}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#343439] bg-[#1F1F24] text-xs font-semibold text-[#E3E2E7] hover:border-[#FF5A1F] transition-colors duration-150 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#FEB700]" aria-hidden="true" />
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
                  <dt className="text-[#919095]">Name</dt>
                  <dd className="text-[#E3E2E7] font-medium text-right">{savedPass.fullName}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#919095]">Branch</dt>
                  <dd className="text-[#E3E2E7] font-medium text-right">
                    {GYM_BRANCHES[savedPass.branchId].shortName}, Nagpur
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#919095]">Preferred Shift</dt>
                  <dd className="text-[#E3E2E7] font-mono text-xs text-right">
                    {savedPass.shift}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#919095]">Mobile</dt>
                  <dd className="text-[#E3E2E7] font-mono text-xs tabular-nums text-right">
                    +91 {savedPass.phone}
                  </dd>
                </div>
              </dl>
            </div>

            <p className="text-xs leading-relaxed text-[#C7C6CB]">
              Show this code at the front desk to activate your ₹500/month membership. Payment is collected at the gym on your first visit.
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={GYM_BRANCHES[savedPass.branchId].mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#FF5A1F] text-[#121317] text-sm font-semibold hover:bg-[#ff6e3a] transition-colors duration-150"
              >
                <span>Get Directions</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={onResetPass}
                className="px-5 py-3 rounded-full border border-[#343439] bg-[#1F1F24] text-sm font-semibold text-[#C7C6CB] hover:text-[#E3E2E7] hover:border-[#FF5A1F] transition-colors duration-150 cursor-pointer"
              >
                Edit Details
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4" noValidate>
            <p className="text-sm text-[#C7C6CB]">
              Save your ₹500/month rate and generate a walk-in pass code for either Nagpur branch.
            </p>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="pass-name" className="text-xs font-semibold text-[#E3E2E7]">
                Full Name
              </label>
              <input
                id="pass-name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Rohan Kulkarni"
                className="w-full rounded-lg border border-[#343439] bg-[#0D0E12] px-4 py-2.5 text-sm text-[#E3E2E7] placeholder:text-[#919095] focus:border-[#FF5A1F] focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="pass-phone" className="text-xs font-semibold text-[#E3E2E7]">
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
                className="w-full rounded-lg border border-[#343439] bg-[#0D0E12] px-4 py-2.5 font-mono text-sm text-[#E3E2E7] placeholder:text-[#919095] focus:border-[#FF5A1F] focus:outline-none tabular-nums"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-[#E3E2E7]">
                Preferred Branch
              </span>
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
                          ? 'bg-[#FF5A1F] text-[#121317] border border-[#FF5A1F]'
                          : 'bg-[#0D0E12] text-[#C7C6CB] border border-[#343439] hover:border-[#FF5A1F]'
                      }`}
                    >
                      {GYM_BRANCHES[id].shortName}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="pass-shift" className="text-xs font-semibold text-[#E3E2E7]">
                Preferred Shift
              </label>
              <select
                id="pass-shift"
                value={shift}
                onChange={(e) => setShift(e.target.value as ShiftOption)}
                className="w-full rounded-lg border border-[#343439] bg-[#0D0E12] px-4 py-2.5 text-sm text-[#E3E2E7] focus:border-[#FF5A1F] focus:outline-none"
              >
                {SHIFTS.map((opt) => (
                  <option key={opt} value={opt} className="bg-[#0D0E12] text-[#E3E2E7]">
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            {error && (
              <p role="alert" className="text-xs font-medium text-[#FFB4AB]">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="mt-1 w-full inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#FF5A1F] text-[#121317] text-sm font-semibold hover:bg-[#ff6e3a] transition-colors duration-150 cursor-pointer"
            >
              Generate Walk-In Pass
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
