import { useState } from 'react';
import {
  ArrowLeft,
  Award,
  Check,
  Copy,
  Download,
  ExternalLink,
  Mail,
  Phone,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { motion } from 'motion/react';
import { LEVELS, LevelId, PERSONAL_INFO, RESUME_PDF_URL } from '../../data/resumeData';

interface ContactLevelProps {
  completedLevels: LevelId[];
  xp: number;
  maxXp: number;
  onCompleteAll: () => void;
  onPrevLevel: () => void;
  onJumpToLevel: (id: LevelId) => void;
  onResetJourney: () => void;
}

export function ContactLevel({
  completedLevels,
  xp,
  maxXp,
  onCompleteAll,
  onPrevLevel,
  onJumpToLevel,
  onResetJourney,
}: ContactLevelProps) {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const allLevelsExplored = completedLevels.length === LEVELS.length;

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Fallback ignored if clipboard permissions restricted
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-8"
      aria-labelledby="final-level-heading"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-800/80 pb-5">
        <div>
          <p className="text-xs font-medium text-sky-300">
            Final Level · Connect & Download
          </p>
          <h1 id="final-level-heading" className="mt-1 font-display text-3xl font-bold text-slate-50 sm:text-4xl">
            Contact & Quest Completion
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-400">
            Reach out directly to Punitha V or download the original PDF resume.
          </p>
        </div>

        {!allLevelsExplored && (
          <button
            type="button"
            onClick={onCompleteAll}
            className="neon-glow-btn inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-400 to-violet-500 px-4 py-2.5 text-xs font-bold text-slate-950 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            Complete Exploration Journey
          </button>
        )}
      </div>

      {/* Completion Celebration Banner */}
      {allLevelsExplored && (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35 }}
          className="rounded-2xl border border-sky-400/45 bg-gradient-to-br from-sky-500/15 via-slate-900/80 to-violet-500/20 p-6 sm:p-8 shadow-[0_0_40px_-14px_rgba(56,189,248,0.45)]"
        >
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-sky-300">
                <Award className="h-4 w-4" aria-hidden="true" />
                Journey Complete · All 7 Levels Explored
              </div>
              <h2 className="font-display text-2xl font-bold text-slate-50 sm:text-3xl">
                Thank you for exploring {PERSONAL_INFO.name}’s portfolio!
              </h2>
              <p className="text-sm leading-relaxed text-slate-300">
                You have unlocked all {LEVELS.length} explorer badges and earned{' '}
                <span className="font-mono font-semibold tabular-nums text-sky-300">
                  {xp} / {maxXp} Exploration XP
                </span>{' '}
                across every section of the resume.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={RESUME_PDF_URL}
                download="PUNITHA_V_Resume.pdf"
                className="neon-glow-btn inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-3 text-xs font-bold text-slate-950 cursor-pointer"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Resume PDF
              </a>
              <button
                type="button"
                onClick={onResetJourney}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/70 px-4 py-3 text-xs font-semibold text-slate-200 hover:border-violet-400/50 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Replay Journey
              </button>
            </div>
          </div>

          {/* Unlocked Badges Row */}
          <div className="mt-6 grid grid-cols-2 gap-2.5 border-t border-slate-800/80 pt-5 sm:grid-cols-4 lg:grid-cols-7">
            {LEVELS.map((lvl) => (
              <button
                key={lvl.id}
                type="button"
                onClick={() => onJumpToLevel(lvl.id)}
                className="rounded-xl border border-sky-400/30 bg-slate-900/70 p-2.5 text-left transition-colors hover:border-sky-400/60 cursor-pointer"
              >
                <div className="font-mono text-[11px] text-sky-300">Lvl {lvl.number}</div>
                <div className="mt-0.5 text-xs font-semibold text-slate-100 truncate">
                  {lvl.badgeTitle}
                </div>
              </button>
            ))}
          </div>
        </motion.div>
      )}

      {/* Contact Channels */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {/* Email */}
        <div className="glass-panel flex flex-col justify-between rounded-2xl p-6">
          <div>
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-sky-400/35 bg-sky-500/15 text-sky-300">
              <Mail className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="mt-4 font-display text-lg font-bold text-slate-50">Email</h2>
            <p className="mt-1 break-all font-mono text-sm text-slate-200">
              {PERSONAL_INFO.email}
            </p>
          </div>
          <div className="mt-6 flex items-center gap-2.5">
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-sky-500 px-3 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-sky-400"
            >
              Send Email
            </a>
            <button
              type="button"
              onClick={() => handleCopy(PERSONAL_INFO.email, 'email')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-2 text-xs font-medium text-slate-200 hover:border-sky-400/50 cursor-pointer"
            >
              {copiedField === 'email' ? (
                <>
                  <Check className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  Copy
                </>
              )}
            </button>
          </div>
        </div>

        {/* Phone */}
        <div className="glass-panel flex flex-col justify-between rounded-2xl p-6">
          <div>
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-violet-400/35 bg-violet-500/15 text-violet-300">
              <Phone className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="mt-4 font-display text-lg font-bold text-slate-50">Phone</h2>
            <p className="mt-1 font-mono text-sm tabular-nums text-slate-200">
              {PERSONAL_INFO.phone}
            </p>
          </div>
          <div className="mt-6 flex items-center gap-2.5">
            <a
              href={`tel:${PERSONAL_INFO.phone}`}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-violet-500 px-3 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-violet-400"
            >
              Call Number
            </a>
            <button
              type="button"
              onClick={() => handleCopy(PERSONAL_INFO.phone, 'phone')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-2 text-xs font-medium text-slate-200 hover:border-violet-400/50 cursor-pointer"
            >
              {copiedField === 'phone' ? (
                <>
                  <Check className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  Copy
                </>
              )}
            </button>
          </div>
        </div>

        {/* LinkedIn */}
        <div className="glass-panel flex flex-col justify-between rounded-2xl p-6">
          <div>
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-sky-400/35 bg-sky-500/15 text-sky-300">
              <ExternalLink className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="mt-4 font-display text-lg font-bold text-slate-50">LinkedIn</h2>
            <p className="mt-1 break-all font-mono text-xs text-slate-300">
              {PERSONAL_INFO.linkedinDisplay}
            </p>
          </div>
          <div className="mt-6">
            <a
              href={PERSONAL_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-sky-400/40 bg-sky-500/15 px-3 py-2 text-xs font-semibold text-sky-200 transition-colors hover:bg-sky-500/25"
            >
              Open LinkedIn Profile
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Navigation & Resume Download */}
      <div className="glass-panel flex flex-wrap items-center justify-between gap-4 rounded-2xl px-6 py-4">
        <button
          type="button"
          onClick={onPrevLevel}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-700 px-4 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:border-slate-500 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Previous: Milestones
        </button>

        <a
          href={RESUME_PDF_URL}
          download="PUNITHA_V_Resume.pdf"
          className="inline-flex items-center gap-2 rounded-xl border border-sky-400/45 bg-sky-500/15 px-5 py-2.5 text-xs font-semibold text-sky-200 transition-colors hover:bg-sky-500/25"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          Download Original PDF Resume
        </a>
      </div>
    </motion.section>
  );
}
