import { useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, Globe2, GraduationCap, User } from 'lucide-react';
import { motion } from 'motion/react';
import { PERSONAL_INFO } from '../../data/resumeData';

interface CharacterProfileLevelProps {
  isCompleted: boolean;
  onCompleteLevel: () => void;
  onNextLevel: () => void;
}

type ProfileTab = 'objective' | 'snapshot' | 'languages';

export function CharacterProfileLevel({
  isCompleted,
  onCompleteLevel,
  onNextLevel,
}: CharacterProfileLevelProps) {
  const [activeTab, setActiveTab] = useState<ProfileTab>('objective');
  const [visitedTabs, setVisitedTabs] = useState<ProfileTab[]>(['objective']);

  const handleTabSelect = (tab: ProfileTab) => {
    setActiveTab(tab);
    if (!visitedTabs.includes(tab)) {
      const updated = [...visitedTabs, tab];
      setVisitedTabs(updated);
      if (updated.length === 3 && !isCompleted) {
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
      aria-labelledby="level-1-heading"
    >
      {/* Level Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-800/80 pb-5">
        <div>
          <p className="text-xs font-medium text-sky-300">
            Level 01 · Player Profile
          </p>
          <h1 id="level-1-heading" className="mt-1 font-display text-3xl font-bold text-slate-50 sm:text-4xl">
            Character Profile
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-400">
            Explore Punitha V’s introduction, career objective, and academic standing. Inspect all three tabs below or continue to claim your first badge.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {isCompleted ? (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-300">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              Level Explored (+100 XP)
            </span>
          ) : (
            <button
              type="button"
              onClick={onCompleteLevel}
              className="rounded-lg border border-sky-400/40 bg-sky-500/15 px-4 py-2 text-xs font-semibold text-sky-200 transition-colors hover:bg-sky-500/25 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              Mark Profile Explored (+100 XP)
            </button>
          )}
        </div>
      </div>

      {/* Main Split Card: Player Identity + Interactive Dossier Tabs */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
        {/* Left: Character Identity Card */}
        <div className="glass-panel flex flex-col justify-between rounded-2xl p-6 lg:col-span-5">
          <div>
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-sky-400/35 bg-gradient-to-br from-sky-500/20 to-violet-500/25 font-display text-2xl font-bold text-sky-200">
                PV
              </div>
              <div>
                <h2 className="font-display text-2xl font-bold text-slate-50">
                  {PERSONAL_INFO.name}
                </h2>
                <p className="mt-0.5 text-sm font-medium text-violet-300">
                  {PERSONAL_INFO.title}
                </p>
              </div>
            </div>

            <dl className="mt-6 space-y-4 border-t border-slate-800/80 pt-5 text-sm">
              <div className="flex items-start justify-between gap-4">
                <dt className="text-slate-400">Institution</dt>
                <dd className="text-right font-medium text-slate-100">
                  {PERSONAL_INFO.institution}
                </dd>
              </div>
              <div className="flex items-start justify-between gap-4">
                <dt className="text-slate-400">Academic Cohort</dt>
                <dd className="font-mono tabular-nums text-slate-100">
                  {PERSONAL_INFO.academicSpan}
                </dd>
              </div>
              <div className="flex items-start justify-between gap-4">
                <dt className="text-slate-400">Current CGPA</dt>
                <dd className="font-mono font-semibold tabular-nums text-sky-300">
                  {PERSONAL_INFO.cgpa}
                </dd>
              </div>
              <div className="flex items-start justify-between gap-4">
                <dt className="text-slate-400">Languages</dt>
                <dd className="text-slate-100">
                  {PERSONAL_INFO.languages.join(' · ')}
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-6 border-t border-slate-800/80 pt-4 text-xs text-slate-400">
            Status: Seeking entry-level software & web development opportunities
          </div>
        </div>

        {/* Right: Interactive Profile Inspector */}
        <div className="glass-panel flex flex-col justify-between rounded-2xl p-6 lg:col-span-7">
          <div>
            <div
              role="tablist"
              aria-label="Character profile sections"
              className="flex flex-wrap items-center gap-2 border-b border-slate-800/80 pb-4"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'objective'}
                onClick={() => handleTabSelect('objective')}
                className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                  activeTab === 'objective'
                    ? 'bg-sky-500/20 text-sky-200 border border-sky-400/40'
                    : 'text-slate-400 hover:bg-slate-800/70 hover:text-slate-100'
                }`}
              >
                <User className="h-3.5 w-3.5" aria-hidden="true" />
                Career Objective
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'snapshot'}
                onClick={() => handleTabSelect('snapshot')}
                className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                  activeTab === 'snapshot'
                    ? 'bg-sky-500/20 text-sky-200 border border-sky-400/40'
                    : 'text-slate-400 hover:bg-slate-800/70 hover:text-slate-100'
                }`}
              >
                <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                Technical Focus
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'languages'}
                onClick={() => handleTabSelect('languages')}
                className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                  activeTab === 'languages'
                    ? 'bg-sky-500/20 text-sky-200 border border-sky-400/40'
                    : 'text-slate-400 hover:bg-slate-800/70 hover:text-slate-100'
                }`}
              >
                <Globe2 className="h-3.5 w-3.5" aria-hidden="true" />
                Communication & Core
              </button>
            </div>

            <div className="mt-6 min-h-[180px]" role="tabpanel">
              {activeTab === 'objective' && (
                <div className="space-y-4">
                  <h3 className="font-display text-lg font-semibold text-slate-100">
                    Professional Summary & Career Objective
                  </h3>
                  <p className="text-base leading-relaxed text-slate-300">
                    {PERSONAL_INFO.careerObjective}
                  </p>
                </div>
              )}

              {activeTab === 'snapshot' && (
                <div className="space-y-4">
                  <h3 className="font-display text-lg font-semibold text-slate-100">
                    Primary Engineering Interests
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-300">
                    Focused on applying classroom foundations in software engineering to practical full-stack web builds and user-focused applications.
                  </p>
                  <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-3">
                    <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3.5">
                      <div className="text-xs text-slate-400">Programming</div>
                      <div className="mt-1 text-sm font-semibold text-slate-100">C · Python · Java</div>
                    </div>
                    <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3.5">
                      <div className="text-xs text-slate-400">Web & Frontend</div>
                      <div className="mt-1 text-sm font-semibold text-slate-100">HTML5 · CSS3 · JS · React</div>
                    </div>
                    <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3.5">
                      <div className="text-xs text-slate-400">Backend & Data</div>
                      <div className="mt-1 text-sm font-semibold text-slate-100">Node · Express · MongoDB · MySQL</div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'languages' && (
                <div className="space-y-4">
                  <h3 className="font-display text-lg font-semibold text-slate-100">
                    Languages & Core Disciplines
                  </h3>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
                      <div className="flex items-center gap-2 text-xs font-medium text-sky-300">
                        <Globe2 className="h-4 w-4" aria-hidden="true" />
                        Languages Spoken
                      </div>
                      <p className="mt-2 text-base font-semibold text-slate-100">
                        English · Tamil
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        Listed on resume for technical documentation and team collaboration.
                      </p>
                    </div>
                    <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
                      <div className="flex items-center gap-2 text-xs font-medium text-violet-300">
                        <BookOpen className="h-4 w-4" aria-hidden="true" />
                        Core Focus Areas
                      </div>
                      <p className="mt-2 text-base font-semibold text-slate-100">
                        Web Development · REST APIs · Application Development
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800/80 pt-4">
            <span className="font-mono text-xs tabular-nums text-slate-400">
              Dossier tabs viewed: {visitedTabs.length} / 3
            </span>
            <button
              type="button"
              onClick={() => {
                if (!isCompleted) onCompleteLevel();
                onNextLevel();
              }}
              className="neon-glow-btn inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-2.5 text-xs font-bold text-slate-950 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
            >
              Proceed to Level 2: Education Quest
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
