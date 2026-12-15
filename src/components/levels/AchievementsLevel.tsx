import { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Trophy } from 'lucide-react';
import { motion } from 'motion/react';
import { ACHIEVEMENTS } from '../../data/resumeData';

interface AchievementsLevelProps {
  isCompleted: boolean;
  onCompleteLevel: () => void;
  onPrevLevel: () => void;
  onNextLevel: () => void;
  onUnlockChime?: () => void;
}

export function AchievementsLevel({
  isCompleted,
  onCompleteLevel,
  onPrevLevel,
  onNextLevel,
  onUnlockChime,
}: AchievementsLevelProps) {
  const [celebratedIds, setCelebratedIds] = useState<string[]>([]);

  const handleInspectTrophy = (id: string) => {
    if (!celebratedIds.includes(id)) {
      const updated = [...celebratedIds, id];
      setCelebratedIds(updated);
      onUnlockChime?.();
      if (updated.length === ACHIEVEMENTS.length && !isCompleted) {
        onCompleteLevel();
      }
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-8"
      aria-labelledby="level-6-heading"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-800/80 pb-5">
        <div>
          <p className="text-xs font-medium text-sky-300">
            Level 06 · Verified Accomplishments
          </p>
          <h1 id="level-6-heading" className="mt-1 font-display text-3xl font-bold text-slate-50 sm:text-4xl">
            Academic & Technical Milestones
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-400">
            Every trophy below reflects a verified academic or technical milestone directly documented in Punitha V’s resume.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {isCompleted ? (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-300">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              Milestones Reviewed (+100 XP)
            </span>
          ) : (
            <button
              type="button"
              onClick={onCompleteLevel}
              className="rounded-lg border border-sky-400/40 bg-sky-500/15 px-4 py-2 text-xs font-semibold text-sky-200 transition-colors hover:bg-sky-500/25 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              Mark Milestones Explored (+100 XP)
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {ACHIEVEMENTS.map((achievement) => {
          const isInspected = celebratedIds.includes(achievement.id) || isCompleted;
          return (
            <motion.button
              key={achievement.id}
              type="button"
              onClick={() => handleInspectTrophy(achievement.id)}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.99 }}
              className={`flex flex-col justify-between rounded-2xl border p-6 text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                isInspected
                  ? 'border-violet-400/50 bg-gradient-to-br from-violet-500/15 via-slate-900/80 to-sky-500/12 shadow-[0_0_26px_-10px_rgba(139,92,246,0.45)]'
                  : 'glass-panel-interactive'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-slate-400">
                    Resume · {achievement.sourceSection}
                  </span>
                  <div
                    className={`flex h-9 w-9 items-center justify-center rounded-xl border ${
                      isInspected
                        ? 'border-amber-400/40 bg-amber-400/15 text-amber-300'
                        : 'border-slate-700 bg-slate-800/80 text-violet-300'
                    }`}
                  >
                    <Trophy className="h-4 w-4" aria-hidden="true" />
                  </div>
                </div>

                <div className="mt-4 font-mono text-2xl font-bold tabular-nums text-sky-300">
                  {achievement.metric}
                </div>

                <h2 className="mt-2 font-display text-lg font-bold text-slate-50">
                  {achievement.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {achievement.context}
                </p>
              </div>

              <div className="mt-5 border-t border-slate-800/80 pt-3 text-xs font-medium">
                {isInspected ? (
                  <span className="inline-flex items-center gap-1.5 text-sky-300">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Milestone Highlighted
                  </span>
                ) : (
                  <span className="text-violet-300">Click to highlight milestone</span>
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
          Previous: Certifications
        </button>

        <button
          type="button"
          onClick={() => {
            if (!isCompleted) onCompleteLevel();
            onNextLevel();
          }}
          className="neon-glow-btn inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-400 to-violet-500 px-5 py-2.5 text-xs font-bold text-slate-950 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
        >
          Proceed to Final Level: Contact & Completion
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </motion.section>
  );
}
