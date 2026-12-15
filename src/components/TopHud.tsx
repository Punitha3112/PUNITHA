import { Award, Check, Download, Volume2, VolumeX } from 'lucide-react';
import { LEVELS, LevelId, PERSONAL_INFO, RESUME_PDF_URL } from '../data/resumeData';

interface TopHudProps {
  currentLevel: LevelId;
  completedLevels: LevelId[];
  xp: number;
  maxXp: number;
  soundEnabled: boolean;
  onSelectLevel: (id: LevelId) => void;
  onReturnWelcome: () => void;
  onToggleSound: () => void;
  onOpenBadges: () => void;
}

export function TopHud({
  currentLevel,
  completedLevels,
  xp,
  maxXp,
  soundEnabled,
  onSelectLevel,
  onReturnWelcome,
  onToggleSound,
  onOpenBadges,
}: TopHudProps) {
  const progressPercent = Math.round((completedLevels.length / LEVELS.length) * 100);
  const currentMeta = LEVELS.find((lvl) => lvl.id === currentLevel) ?? LEVELS[0];

  return (
    <div className="sticky top-0 z-30 border-b border-violet-500/20 bg-[#070B19]/90 backdrop-blur-md">
      {/* Three-Zone Top Bar Contract */}
      <header className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3 sm:px-6">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={onReturnWelcome}
          className="font-display text-lg font-bold tracking-tight text-slate-50 transition-colors hover:text-sky-400 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-md px-1"
        >
          {PERSONAL_INFO.name}
        </button>

        {/* Zone 2: Concise single-line level navigation */}
        <nav
          aria-label="Portfolio levels"
          className="hidden lg:flex items-center gap-6 text-sm font-medium"
        >
          {LEVELS.map((level) => {
            const isActive = level.id === currentLevel;
            const isCompleted = completedLevels.includes(level.id);
            return (
              <button
                key={level.id}
                type="button"
                onClick={() => onSelectLevel(level.id)}
                className={`relative py-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-sm ${
                  isActive
                    ? 'text-sky-300 font-semibold'
                    : isCompleted
                      ? 'text-slate-200 hover:text-sky-300'
                      : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                <span className="inline-flex items-center gap-1.5">
                  {level.navLabel}
                  {isCompleted && !isActive && (
                    <Check className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                  )}
                </span>
                {isActive && (
                  <span className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-gradient-to-r from-sky-400 to-violet-400 rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="shrink-0">
          <a
            href={RESUME_PDF_URL}
            download="PUNITHA_V_Resume.pdf"
            className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-sky-400 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Download Resume
          </a>
        </div>
      </header>

      {/* Exploration Journey Progress & Mobile Level Strip */}
      <div className="border-t border-slate-800/80 bg-[#0A0F24]/85">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-2 sm:px-6">
          <div className="flex items-center gap-4 min-w-0">
            <span className="text-xs font-medium text-slate-300 whitespace-nowrap">
              Level <span className="font-mono tabular-nums text-sky-300">{currentMeta.number}</span> / {LEVELS.length}
            </span>
            <div className="hidden sm:flex items-center gap-2.5">
              <div
                role="progressbar"
                aria-label="Portfolio exploration progress"
                aria-valuenow={progressPercent}
                aria-valuemin={0}
                aria-valuemax={100}
                className="h-2 w-36 overflow-hidden rounded-full bg-slate-800"
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-sky-400 to-violet-500 transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <span className="font-mono text-xs tabular-nums text-slate-400 whitespace-nowrap">
                {completedLevels.length}/{LEVELS.length} Explored
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div
              className="text-xs text-slate-300 whitespace-nowrap"
              title="XP tracks how much of this portfolio website you have explored"
            >
              Exploration XP:{' '}
              <span className="font-mono font-semibold tabular-nums text-violet-300">
                {xp}
              </span>
              <span className="font-mono tabular-nums text-slate-500"> / {maxXp}</span>
            </div>

            <button
              type="button"
              onClick={onOpenBadges}
              className="inline-flex items-center gap-1.5 rounded-md border border-violet-500/30 bg-violet-500/10 px-2.5 py-1 text-xs font-medium text-violet-200 transition-colors hover:bg-violet-500/20 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
            >
              <Award className="h-3.5 w-3.5 text-violet-300" aria-hidden="true" />
              Badges ({completedLevels.length}/{LEVELS.length})
            </button>

            <button
              type="button"
              onClick={onToggleSound}
              aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
              title={soundEnabled ? 'Sound effects on' : 'Sound effects off'}
              className="inline-flex items-center justify-center rounded-md border border-slate-700/80 bg-slate-800/60 p-1.5 text-slate-300 transition-colors hover:border-sky-500/40 hover:text-sky-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              {soundEnabled ? (
                <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <VolumeX className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Compact horizontal scroll nav for mobile/tablet */}
        <div className="flex lg:hidden items-center gap-2 overflow-x-auto border-t border-slate-800/60 px-4 py-1.5">
          {LEVELS.map((level) => {
            const isActive = level.id === currentLevel;
            const isCompleted = completedLevels.includes(level.id);
            return (
              <button
                key={level.id}
                type="button"
                onClick={() => onSelectLevel(level.id)}
                className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-sky-500/20 text-sky-300 border border-sky-400/40'
                    : isCompleted
                      ? 'text-slate-200 hover:bg-slate-800/70'
                      : 'text-slate-400 hover:bg-slate-800/50'
                }`}
              >
                <span className="font-mono text-[11px]">{level.number}.</span>
                <span>{level.navLabel}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
