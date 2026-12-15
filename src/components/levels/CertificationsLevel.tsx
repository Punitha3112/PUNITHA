import { useState } from 'react';
import { ArrowLeft, ArrowRight, Award, CheckCircle2, LockOpen, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { CERTIFICATIONS } from '../../data/resumeData';

interface CertificationsLevelProps {
  isCompleted: boolean;
  onCompleteLevel: () => void;
  onPrevLevel: () => void;
  onNextLevel: () => void;
  onUnlockChime?: () => void;
}

export function CertificationsLevel({
  isCompleted,
  onCompleteLevel,
  onPrevLevel,
  onNextLevel,
  onUnlockChime,
}: CertificationsLevelProps) {
  const [unlockedIds, setUnlockedIds] = useState<string[]>([]);

  const handleUnlock = (id: string) => {
    if (!unlockedIds.includes(id)) {
      const updated = [...unlockedIds, id];
      setUnlockedIds(updated);
      onUnlockChime?.();
      if (updated.length === CERTIFICATIONS.length && !isCompleted) {
        onCompleteLevel();
      }
    }
  };

  const handleUnlockAll = () => {
    setUnlockedIds(CERTIFICATIONS.map((c) => c.id));
    onUnlockChime?.();
    if (!isCompleted) {
      onCompleteLevel();
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-8"
      aria-labelledby="level-5-heading"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-800/80 pb-5">
        <div>
          <p className="text-xs font-medium text-sky-300">
            Level 05 · Verified Credentials
          </p>
          <h1 id="level-5-heading" className="mt-1 font-display text-3xl font-bold text-slate-50 sm:text-4xl">
            Certification Badges
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-400">
            Click each certification seal to unlock and inspect Punitha’s documented credentials from NPTEL and MongoDB.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {unlockedIds.length < CERTIFICATIONS.length && (
            <button
              type="button"
              onClick={handleUnlockAll}
              className="rounded-lg border border-violet-400/45 bg-violet-500/15 px-4 py-2 text-xs font-semibold text-violet-200 transition-colors hover:bg-violet-500/25 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
            >
              Unlock All Badges
            </button>
          )}
          {isCompleted && (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-300">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              Credentials Unlocked (+100 XP)
            </span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {CERTIFICATIONS.map((cert, index) => {
          const isUnlocked = unlockedIds.includes(cert.id) || isCompleted;
          return (
            <motion.button
              key={cert.id}
              type="button"
              onClick={() => handleUnlock(cert.id)}
              whileTap={{ scale: 0.99 }}
              className={`group flex flex-col justify-between rounded-2xl border p-6 text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                isUnlocked
                  ? 'border-sky-400/45 bg-gradient-to-br from-sky-500/12 via-slate-900/75 to-violet-500/15 shadow-[0_0_28px_-12px_rgba(56,189,248,0.45)]'
                  : 'glass-panel-interactive'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs tabular-nums text-violet-300">
                    Badge 0{index + 1} · {cert.issuer}
                  </span>
                  {isUnlocked ? (
                    <CheckCircle2 className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  ) : (
                    <LockOpen className="h-4 w-4 text-slate-400 group-hover:text-sky-300" aria-hidden="true" />
                  )}
                </div>

                <div
                  className={`mt-5 flex h-14 w-14 items-center justify-center rounded-2xl border transition-all ${
                    isUnlocked
                      ? 'border-sky-400/50 bg-sky-500/20 text-sky-300 shadow-[0_0_20px_-4px_rgba(56,189,248,0.5)]'
                      : 'border-slate-700 bg-slate-800/70 text-slate-400 group-hover:border-violet-400/40 group-hover:text-violet-300'
                  }`}
                >
                  {isUnlocked ? (
                    <ShieldCheck className="h-7 w-7" aria-hidden="true" />
                  ) : (
                    <Award className="h-7 w-7" aria-hidden="true" />
                  )}
                </div>

                <h2 className="mt-5 font-display text-lg font-bold text-slate-50">
                  {cert.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {cert.focus}
                </p>
              </div>

              <div className="mt-6 border-t border-slate-800/80 pt-3.5 text-xs font-semibold">
                {isUnlocked ? (
                  <span className="text-sky-300">Unlocked · Verified on Resume</span>
                ) : (
                  <span className="text-violet-300 group-hover:text-sky-300">
                    Click to Unlock Badge
                  </span>
                )}
              </div>
            </motion.button>
          );
        })}
      </div>

      <div className="glass-panel flex flex-wrap items-center justify-between gap-4 rounded-2xl px-6 py-4">
        <button
          type="button"
          onClick={onPrevLevel}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-700 px-4 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:border-slate-500 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Previous: Projects
        </button>

        <button
          type="button"
          onClick={() => {
            if (!isCompleted) onCompleteLevel();
            onNextLevel();
          }}
          className="neon-glow-btn inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-2.5 text-xs font-bold text-slate-950 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
        >
          Proceed to Level 6: Milestones
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </motion.section>
  );
}
