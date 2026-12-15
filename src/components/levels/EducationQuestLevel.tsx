import { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, GraduationCap } from 'lucide-react';
import { motion } from 'motion/react';
import { EDUCATION_MILESTONES } from '../../data/resumeData';

interface EducationQuestLevelProps {
  isCompleted: boolean;
  onCompleteLevel: () => void;
  onPrevLevel: () => void;
  onNextLevel: () => void;
}

export function EducationQuestLevel({
  isCompleted,
  onCompleteLevel,
  onPrevLevel,
  onNextLevel,
}: EducationQuestLevelProps) {
  const [selectedId, setSelectedId] = useState<string>(EDUCATION_MILESTONES[2].id);
  const [inspectedIds, setInspectedIds] = useState<string[]>([EDUCATION_MILESTONES[2].id]);

  const activeMilestone =
    EDUCATION_MILESTONES.find((item) => item.id === selectedId) ?? EDUCATION_MILESTONES[0];

  const handleSelectMilestone = (id: string) => {
    setSelectedId(id);
    if (!inspectedIds.includes(id)) {
      const updated = [...inspectedIds, id];
      setInspectedIds(updated);
      if (updated.length === EDUCATION_MILESTONES.length && !isCompleted) {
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
      aria-labelledby="level-2-heading"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-800/80 pb-5">
        <div>
          <p className="text-xs font-medium text-sky-300">
            Level 02 · Academic Timeline
          </p>
          <h1 id="level-2-heading" className="mt-1 font-display text-3xl font-bold text-slate-50 sm:text-4xl">
            Education Quest
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-400">
            Select each milestone along Punitha’s academic timeline to view verified grades and coursework details.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {isCompleted ? (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-300">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              Quest Explored (+100 XP)
            </span>
          ) : (
            <button
              type="button"
              onClick={onCompleteLevel}
              className="rounded-lg border border-sky-400/40 bg-sky-500/15 px-4 py-2 text-xs font-semibold text-sky-200 transition-colors hover:bg-sky-500/25 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              Mark Timeline Explored (+100 XP)
            </button>
          )}
        </div>
      </div>

      {/* Horizontal Milestone Quest Stepper */}
      <div className="glass-panel rounded-2xl p-6">
        <div className="flex items-center justify-between gap-4 mb-5">
          <h2 className="font-display text-base font-semibold text-slate-100">
            Quest Path Progress
          </h2>
          <span className="font-mono text-xs tabular-nums text-violet-300">
            Milestones inspected: {inspectedIds.length} / {EDUCATION_MILESTONES.length}
          </span>
        </div>

        {/* Visual Progress Rail */}
        <div className="relative mb-6">
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800/90">
            <div
              className="h-full rounded-full bg-gradient-to-r from-sky-400 to-violet-500 transition-all duration-300"
              style={{ width: `${activeMilestone.progressPercent}%` }}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {EDUCATION_MILESTONES.map((milestone, index) => {
            const isSelected = milestone.id === selectedId;
            const isInspected = inspectedIds.includes(milestone.id);
            return (
              <button
                key={milestone.id}
                type="button"
                onClick={() => handleSelectMilestone(milestone.id)}
                className={`flex flex-col justify-between rounded-xl border p-5 text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                  isSelected
                    ? 'border-sky-400/60 bg-sky-500/12 shadow-[0_0_24px_-10px_rgba(56,189,248,0.45)]'
                    : 'border-slate-800 bg-slate-900/55 hover:border-violet-400/40 hover:bg-slate-800/65'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold tabular-nums text-violet-300">
                      0{index + 1} · {milestone.timeframe}
                    </span>
                    {isInspected && (
                      <CheckCircle2 className="h-4 w-4 text-sky-400 shrink-0" aria-hidden="true" />
                    )}
                  </div>
                  <h3 className="mt-2 font-display text-base font-semibold text-slate-50">
                    {milestone.institution}
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">{milestone.program}</p>
                </div>

                <div className="mt-4 border-t border-slate-800/80 pt-3 font-mono text-sm font-semibold tabular-nums text-sky-300">
                  {milestone.scoreLabel}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Milestone Detail Panel */}
      <div className="glass-panel rounded-2xl p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-violet-400/35 bg-violet-500/15 text-violet-200">
              <GraduationCap className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-medium text-violet-300">{activeMilestone.stage}</p>
              <h2 className="mt-1 font-display text-2xl font-bold text-slate-50">
                {activeMilestone.institution}
              </h2>
              <p className="mt-1 text-sm text-slate-300">
                {activeMilestone.program} · <span className="font-mono">{activeMilestone.timeframe}</span>
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-sky-400/30 bg-sky-500/10 px-4 py-2.5 text-right">
            <div className="text-xs text-slate-400">Academic Standing</div>
            <div className="font-mono text-base font-bold tabular-nums text-sky-300">
              {activeMilestone.scoreLabel}
            </div>
          </div>
        </div>

        <ul className="mt-6 space-y-2.5 border-t border-slate-800/80 pt-5 text-sm text-slate-300">
          {activeMilestone.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800/80 pt-5">
          <button
            type="button"
            onClick={onPrevLevel}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-700 px-4 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:border-slate-500 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Previous: Profile
          </button>

          <button
            type="button"
            onClick={() => {
              if (!isCompleted) onCompleteLevel();
              onNextLevel();
            }}
            className="neon-glow-btn inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-2.5 text-xs font-bold text-slate-950 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
          >
            Proceed to Level 3: Skill Tree
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </motion.section>
  );
}
