import { ArrowRight, Compass, Download, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { LEVELS, LevelId, PERSONAL_INFO, RESUME_PDF_URL } from '../data/resumeData';

interface WelcomeScreenProps {
  hasStartedBefore: boolean;
  completedCount: number;
  xp: number;
  onStartJourney: () => void;
  onJumpToLevel: (level: LevelId) => void;
}

export function WelcomeScreen({
  hasStartedBefore,
  completedCount,
  xp,
  onStartJourney,
  onJumpToLevel,
}: WelcomeScreenProps) {
  return (
    <div className="relative z-10 flex min-h-screen flex-col justify-between px-4 py-8 sm:px-8 lg:px-12">
      {/* Subtle minimalist top bar on Welcome */}
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-8">
        <span className="font-display text-lg font-bold tracking-tight text-slate-50 whitespace-nowrap shrink-0">
          {PERSONAL_INFO.name}
        </span>
        <div className="flex items-center gap-4">
          <a
            href={RESUME_PDF_URL}
            download="PUNITHA_V_Resume.pdf"
            className="inline-flex items-center gap-2 rounded-lg border border-violet-400/35 bg-violet-500/10 px-4 py-2 text-xs font-semibold text-slate-100 transition-colors hover:border-sky-400/50 hover:bg-sky-500/15 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            <Download className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
            Download Resume
          </a>
        </div>
      </header>

      {/* Main Welcome Hero */}
      <main className="mx-auto my-auto flex w-full max-w-6xl flex-col items-center py-12 lg:grid lg:grid-cols-12 lg:items-center lg:gap-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7"
        >
          <p className="text-sm font-medium text-sky-300">
            Interactive Portfolio Quest · {PERSONAL_INFO.institution}
          </p>

          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-slate-50 sm:text-5xl lg:text-6xl [text-wrap:balance]">
            {PERSONAL_INFO.name}
          </h1>

          <p className="mt-3 font-display text-xl font-semibold text-violet-300 sm:text-2xl">
            {PERSONAL_INFO.title}
          </p>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300">
            {PERSONAL_INFO.shortIntro}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-slate-400">
            <span className="font-mono tabular-nums text-slate-200">CGPA: 9.4/10</span>
            <span aria-hidden="true">·</span>
            <span>{PERSONAL_INFO.academicSpan}</span>
            <span aria-hidden="true">·</span>
            <span>7 Interactive Levels</span>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onStartJourney}
              className="neon-glow-btn inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-sky-400 to-violet-500 px-6 py-3.5 text-sm font-bold text-slate-950 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
            >
              <Compass className="h-4 w-4" aria-hidden="true" />
              {hasStartedBefore && completedCount > 0 ? 'Continue My Journey' : 'Start My Journey'}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <a
              href={RESUME_PDF_URL}
              download="PUNITHA_V_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700/90 bg-slate-900/70 px-5 py-3.5 text-sm font-semibold text-slate-100 transition-colors hover:border-sky-400/50 hover:text-sky-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <Download className="h-4 w-4 text-sky-400" aria-hidden="true" />
              Download PDF Resume
            </a>
          </div>

          {hasStartedBefore && completedCount > 0 && (
            <p className="mt-4 text-xs text-slate-400">
              Saved progress: <span className="font-mono tabular-nums text-sky-300">{completedCount}/{LEVELS.length}</span> levels explored ·{' '}
              <span className="font-mono tabular-nums text-violet-300">{xp} Exploration XP</span>
            </p>
          )}
        </motion.div>

        {/* Right Column: Interactive Level Preview Map */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 w-full lg:col-span-5 lg:mt-0"
        >
          <div className="glass-panel rounded-2xl p-6">
            <div className="flex items-center justify-between border-b border-slate-800/90 pb-3.5">
              <div>
                <h2 className="font-display text-base font-semibold text-slate-100">
                  Quest Map Overview
                </h2>
                <p className="text-xs text-slate-400">
                  Select any level to jump straight in, or start from Level 1
                </p>
              </div>
              <Sparkles className="h-4 w-4 text-violet-300 shrink-0" aria-hidden="true" />
            </div>

            <ol className="mt-4 space-y-2">
              {LEVELS.map((level) => (
                <li key={level.id}>
                  <button
                    type="button"
                    onClick={() => onJumpToLevel(level.id)}
                    className="group flex w-full items-center justify-between rounded-xl border border-transparent bg-slate-900/55 px-3.5 py-2.5 text-left transition-all hover:border-sky-400/35 hover:bg-slate-800/75 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-violet-400/30 bg-violet-500/15 font-mono text-xs font-semibold tabular-nums text-violet-200 group-hover:border-sky-400/50 group-hover:text-sky-200">
                        {level.number}
                      </span>
                      <div className="min-w-0">
                        <div className="text-sm font-medium text-slate-100 truncate group-hover:text-sky-200">
                          {level.title.replace(/^Level \d+:\s*|^Final Level:\s*/, '')}
                        </div>
                      </div>
                    </div>
                    <span className="font-mono text-xs tabular-nums text-slate-400 group-hover:text-sky-300 shrink-0 ml-2">
                      +{level.xpReward} XP
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </motion.div>
      </main>

      <footer className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-slate-800/60 pt-4 text-xs text-slate-400">
        <span>{PERSONAL_INFO.email} · {PERSONAL_INFO.phone}</span>
        <span>XP measures portfolio website exploration only</span>
      </footer>
    </div>
  );
}
