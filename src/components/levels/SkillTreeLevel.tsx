import { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Cpu, Database, Globe, Layers, Wrench } from 'lucide-react';
import { motion } from 'motion/react';
import { SKILL_CATEGORIES, SkillCategory, SkillNode } from '../../data/resumeData';

interface SkillTreeLevelProps {
  isCompleted: boolean;
  onCompleteLevel: () => void;
  onPrevLevel: () => void;
  onNextLevel: () => void;
}

const CATEGORY_ICONS: Record<string, typeof Cpu> = {
  programming: Cpu,
  web: Globe,
  backend: Database,
  tools: Wrench,
  core: Layers,
};

export function SkillTreeLevel({
  isCompleted,
  onCompleteLevel,
  onPrevLevel,
  onNextLevel,
}: SkillTreeLevelProps) {
  const [activeCategoryId, setActiveCategoryId] = useState<string>(SKILL_CATEGORIES[0].id);
  const [selectedSkill, setSelectedSkill] = useState<SkillNode>(SKILL_CATEGORIES[0].skills[0]);
  const [exploredCategories, setExploredCategories] = useState<string[]>([SKILL_CATEGORIES[0].id]);

  const activeCategory: SkillCategory =
    SKILL_CATEGORIES.find((cat) => cat.id === activeCategoryId) ?? SKILL_CATEGORIES[0];

  const handleSelectCategory = (category: SkillCategory) => {
    setActiveCategoryId(category.id);
    setSelectedSkill(category.skills[0]);
    if (!exploredCategories.includes(category.id)) {
      const updated = [...exploredCategories, category.id];
      setExploredCategories(updated);
      if (updated.length === SKILL_CATEGORIES.length && !isCompleted) {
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
      aria-labelledby="level-3-heading"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-800/80 pb-5">
        <div>
          <p className="text-xs font-medium text-sky-300">
            Level 03 · Technical Capabilities
          </p>
          <h1 id="level-3-heading" className="mt-1 font-display text-3xl font-bold text-slate-50 sm:text-4xl">
            Interactive Skill Tree
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-400">
            Explore all five technical skill branches from Punitha’s resume. Click any branch and skill node to inspect where it is applied.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {isCompleted ? (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-300">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              Skill Tree Mapped (+120 XP)
            </span>
          ) : (
            <button
              type="button"
              onClick={onCompleteLevel}
              className="rounded-lg border border-sky-400/40 bg-sky-500/15 px-4 py-2 text-xs font-semibold text-sky-200 transition-colors hover:bg-sky-500/25 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              Mark Skill Tree Explored (+120 XP)
            </button>
          )}
        </div>
      </div>

      {/* Interactive Branch Architecture */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Branch Selector Tree */}
        <div className="glass-panel rounded-2xl p-6 lg:col-span-5">
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-3.5">
            <h2 className="font-display text-base font-semibold text-slate-100">
              Skill Branches
            </h2>
            <span className="font-mono text-xs tabular-nums text-violet-300">
              {exploredCategories.length} / {SKILL_CATEGORIES.length} branches
            </span>
          </div>

          <div className="mt-4 space-y-2.5">
            {SKILL_CATEGORIES.map((category) => {
              const Icon = CATEGORY_ICONS[category.id] ?? Cpu;
              const isSelected = category.id === activeCategoryId;
              const isExplored = exploredCategories.includes(category.id);

              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => handleSelectCategory(category)}
                  className={`flex w-full items-center justify-between rounded-xl border p-3.5 text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                    isSelected
                      ? 'border-sky-400/60 bg-sky-500/15 text-slate-50'
                      : 'border-slate-800 bg-slate-900/55 text-slate-300 hover:border-violet-400/40 hover:bg-slate-800/70'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
                        isSelected
                          ? 'border-sky-400/45 bg-sky-500/20 text-sky-300'
                          : 'border-slate-700 bg-slate-800 text-violet-300'
                      }`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold truncate">{category.name}</div>
                      <div className="text-xs text-slate-400">
                        {category.skills.map((s) => s.name).join(' · ')}
                      </div>
                    </div>
                  </div>
                  {isExplored && (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-sky-400 ml-2" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Connected Nodes Graph & Inspector */}
        <div className="glass-panel flex flex-col justify-between rounded-2xl p-6 lg:col-span-7">
          <div>
            <div className="border-b border-slate-800/80 pb-4">
              <p className="text-xs font-medium text-violet-300">Active Branch</p>
              <h2 className="mt-1 font-display text-2xl font-bold text-slate-50">
                {activeCategory.name}
              </h2>
              <p className="mt-1 text-sm text-slate-400">{activeCategory.summary}</p>
            </div>

            {/* Connected Skill Nodes */}
            <div className="mt-6">
              <div className="text-xs font-medium text-slate-400 mb-3">
                Select a skill node to view its resume context:
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {activeCategory.skills.map((skill, idx) => {
                  const isNodeActive = selectedSkill.name === skill.name;
                  return (
                    <button
                      key={skill.name}
                      type="button"
                      onClick={() => setSelectedSkill(skill)}
                      className={`group flex items-center justify-between rounded-xl border p-4 text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                        isNodeActive
                          ? 'border-sky-400/60 bg-gradient-to-br from-sky-500/18 to-violet-500/15 shadow-[0_0_20px_-8px_rgba(56,189,248,0.5)]'
                          : 'border-slate-800 bg-slate-900/60 hover:border-violet-400/45'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs tabular-nums text-violet-300">
                          0{idx + 1}
                        </span>
                        <span className="font-display text-base font-semibold text-slate-100">
                          {skill.name}
                        </span>
                      </div>
                      <span
                        className={`text-xs font-medium ${
                          isNodeActive ? 'text-sky-300' : 'text-slate-500 group-hover:text-slate-300'
                        }`}
                      >
                        {isNodeActive ? 'Selected' : 'Inspect'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Node Details Box */}
            <div className="mt-6 rounded-xl border border-violet-500/25 bg-slate-900/75 p-5">
              <div className="text-xs font-medium text-sky-300">
                Node Focus · {selectedSkill.name}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-200">
                {selectedSkill.appliedIn}
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800/80 pt-5">
            <button
              type="button"
              onClick={onPrevLevel}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 px-4 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:border-slate-500 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Previous: Education
            </button>

            <button
              type="button"
              onClick={() => {
                if (!isCompleted) onCompleteLevel();
                onNextLevel();
              }}
              className="neon-glow-btn inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-2.5 text-xs font-bold text-slate-950 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
            >
              Proceed to Level 4: Project Quests
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
