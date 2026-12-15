import { Award, CheckCircle2, Lock, RotateCcw, X } from 'lucide-react';
import { LEVELS, LevelId } from '../data/resumeData';

interface BadgesDrawerProps {
  open: boolean;
  completedLevels: LevelId[];
  xp: number;
  maxXp: number;
  onClose: () => void;
  onJumpToLevel: (id: LevelId) => void;
  onResetJourney: () => void;
}

export function BadgesDrawer({
  open,
  completedLevels,
  xp,
  maxXp,
  onClose,
  onJumpToLevel,
  onResetJourney,
}: BadgesDrawerProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="badges-modal-title"
    >
      <div className="glass-panel relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <h2 id="badges-modal-title" className="font-display text-xl font-bold text-slate-50">
              Exploration Badges
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Unlocked by exploring sections of Punitha V’s portfolio resume. Total XP:{' '}
              <span className="font-mono tabular-nums text-sky-300">
                {xp} / {maxXp}
              </span>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close badges dialog"
            className="rounded-lg border border-slate-700/80 p-2 text-slate-400 transition-colors hover:border-sky-400/50 hover:text-slate-100 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {LEVELS.map((level) => {
            const unlocked = completedLevels.includes(level.id);
            return (
              <button
                key={level.id}
                type="button"
                onClick={() => {
                  onJumpToLevel(level.id);
                  onClose();
                }}
                className={`flex items-start gap-3.5 rounded-xl border p-4 text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                  unlocked
                    ? 'border-sky-400/35 bg-sky-500/10 hover:border-sky-400/60'
                    : 'border-slate-800 bg-slate-900/50 opacity-75 hover:opacity-100 hover:border-violet-500/35'
                }`}
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border ${
                    unlocked
                      ? 'border-sky-400/40 bg-sky-500/15 text-sky-300'
                      : 'border-slate-700 bg-slate-800/80 text-slate-500'
                  }`}
                >
                  {unlocked ? (
                    <Award className="h-5 w-5" aria-hidden="true" />
                  ) : (
                    <Lock className="h-4 w-4" aria-hidden="true" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-slate-100 truncate">
                      {level.badgeTitle}
                    </span>
                    {unlocked && (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
                    )}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">
                    {level.badgeDescription}
                  </p>
                  <p className="mt-2 font-mono text-[11px] tabular-nums text-violet-300">
                    Level {level.number} · +{level.xpReward} XP
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-4">
          <button
            type="button"
            onClick={onResetJourney}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-rose-400/50 hover:text-rose-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset Exploration Progress
          </button>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-sky-400 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
          >
            Continue Exploring
          </button>
        </div>
      </div>
    </div>
  );
}
