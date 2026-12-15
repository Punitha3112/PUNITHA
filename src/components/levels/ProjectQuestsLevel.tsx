import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  FolderGit2,
  Heart,
  Play,
  Square,
  Stethoscope,
  X,
} from 'lucide-react';
import { motion } from 'motion/react';
import { PROJECT_QUESTS, ProjectQuest } from '../../data/resumeData';

interface ProjectQuestsLevelProps {
  isCompleted: boolean;
  onCompleteLevel: () => void;
  onPrevLevel: () => void;
  onNextLevel: () => void;
  onInteractChime?: () => void;
}

const SYMPTOM_MATCH_OPTIONS = [
  {
    symptom: 'Fever or General Fatigue',
    department: 'General Medicine',
    doctorLabel: 'General Physician Slot',
  },
  {
    symptom: 'Chest Discomfort or Palpitations',
    department: 'Cardiology',
    doctorLabel: 'Cardiology Specialist Slot',
  },
  {
    symptom: 'Skin Rash or Allergy',
    department: 'Dermatology',
    doctorLabel: 'Dermatology Specialist Slot',
  },
];

function MediBookPreview() {
  const [selectedSymptomIdx, setSelectedSymptomIdx] = useState(0);
  const [isFavourite, setIsFavourite] = useState(false);
  const [bookedDepartment, setBookedDepartment] = useState<string | null>(null);

  const currentMatch = SYMPTOM_MATCH_OPTIONS[selectedSymptomIdx];

  return (
    <div className="space-y-4 rounded-xl border border-sky-400/25 bg-slate-950/70 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-sky-300">
          <Stethoscope className="h-4 w-4" aria-hidden="true" />
          Interactive UI Preview: Smart Match & Booking Flow
        </div>
        <span className="text-[11px] text-slate-400">Illustrates documented resume features</span>
      </div>

      <div>
        <div className="text-xs text-slate-400 mb-2">1. Select symptom for Smart Match:</div>
        <div className="flex flex-wrap gap-2">
          {SYMPTOM_MATCH_OPTIONS.map((item, idx) => (
            <button
              key={item.department}
              type="button"
              onClick={() => {
                setSelectedSymptomIdx(idx);
                setBookedDepartment(null);
              }}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                selectedSymptomIdx === idx
                  ? 'bg-sky-500/25 text-sky-200 border border-sky-400/50'
                  : 'border border-slate-800 bg-slate-900 text-slate-300 hover:border-violet-400/40'
              }`}
            >
              {item.symptom}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-slate-800 bg-slate-900/80 p-3.5">
        <div>
          <div className="text-xs text-violet-300">Matched Department</div>
          <div className="font-display text-base font-semibold text-slate-100">
            {currentMatch.department}
          </div>
          <div className="text-xs text-slate-400">{currentMatch.doctorLabel}</div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsFavourite((prev) => !prev)}
            aria-label="Toggle favourite"
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
              isFavourite
                ? 'border-rose-400/50 bg-rose-500/15 text-rose-200'
                : 'border-slate-700 bg-slate-800/70 text-slate-300 hover:border-slate-500'
            }`}
          >
            <Heart className={`h-3.5 w-3.5 ${isFavourite ? 'fill-rose-400 text-rose-400' : ''}`} aria-hidden="true" />
            {isFavourite ? 'Saved' : 'Favourite'}
          </button>

          <button
            type="button"
            onClick={() => setBookedDepartment(currentMatch.department)}
            className="rounded-lg bg-sky-500 px-3.5 py-1.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-sky-400 cursor-pointer"
          >
            Confirm Slot
          </button>
        </div>
      </div>

      {bookedDepartment && (
        <div className="rounded-lg border border-sky-400/35 bg-sky-500/10 px-3.5 py-2 text-xs text-sky-200">
          Appointment confirmation preview generated for <span className="font-semibold">{bookedDepartment}</span>.
        </div>
      )}
    </div>
  );
}

function StudyAnalyzerPreview() {
  const [running, setRunning] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [sessions, setSessions] = useState<Array<{ subject: string; durationSec: number }>>([
    { subject: 'React & Web UI', durationSec: 1500 },
    { subject: 'Java & Data Structures', durationSec: 1800 },
  ]);
  const [subjectInput, setSubjectInput] = useState('REST APIs Practice');

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [running]);

  const totalSeconds = sessions.reduce((acc, s) => acc + s.durationSec, 0) + seconds;
  const totalMinutes = Math.floor(totalSeconds / 60);

  const handleSaveSession = () => {
    const durationToAdd = seconds > 0 ? seconds : 900;
    const label = subjectInput.trim() || 'Study Session';
    setSessions((prev) => [{ subject: label, durationSec: durationToAdd }, ...prev.slice(0, 3)]);
    setRunning(false);
    setSeconds(0);
  };

  return (
    <div className="space-y-4 rounded-xl border border-violet-400/25 bg-slate-950/70 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-violet-300">
          <Clock className="h-4 w-4" aria-hidden="true" />
          Interactive UI Preview: Study Session Recorder
        </div>
        <span className="font-mono text-xs tabular-nums text-sky-300">
          Total Tracked: {totalMinutes} min
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <input
          type="text"
          value={subjectInput}
          onChange={(e) => setSubjectInput(e.target.value)}
          aria-label="Study session topic"
          placeholder="Topic name"
          className="min-w-0 flex-1 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-slate-100 focus:border-sky-400 focus:outline-none"
        />
        <span className="font-mono text-sm font-semibold tabular-nums text-slate-100">
          {String(Math.floor(seconds / 60)).padStart(2, '0')}:
          {String(seconds % 60).padStart(2, '0')}
        </span>
        <button
          type="button"
          onClick={() => setRunning((prev) => !prev)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-sky-400/40 bg-sky-500/15 px-3 py-1.5 text-xs font-semibold text-sky-200 hover:bg-sky-500/25 cursor-pointer"
        >
          {running ? <Square className="h-3 w-3" aria-hidden="true" /> : <Play className="h-3 w-3" aria-hidden="true" />}
          {running ? 'Pause' : 'Start Timer'}
        </button>
        <button
          type="button"
          onClick={handleSaveSession}
          className="rounded-lg bg-violet-500 px-3 py-1.5 text-xs font-semibold text-slate-950 hover:bg-violet-400 cursor-pointer"
        >
          Record Session
        </button>
      </div>

      <ul className="space-y-1.5">
        {sessions.map((session, index) => (
          <li
            key={`${session.subject}-${index}`}
            className="flex items-center justify-between rounded-lg border border-slate-800/80 bg-slate-900/60 px-3 py-2 text-xs"
          >
            <span className="text-slate-200">{session.subject}</span>
            <span className="font-mono tabular-nums text-slate-400">
              {Math.max(1, Math.round(session.durationSec / 60))} min
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function DigitalClockPreview() {
  const [now, setNow] = useState(() => new Date());
  const [use24Hour, setUse24Hour] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const rawHours = now.getHours();
  const displayHours = use24Hour ? rawHours : rawHours % 12 || 12;
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');
  const period = rawHours >= 12 ? 'PM' : 'AM';

  return (
    <div className="space-y-4 rounded-xl border border-sky-400/25 bg-slate-950/75 p-5">
      <div className="flex items-center justify-between gap-3 border-b border-slate-800 pb-3">
        <span className="text-xs font-semibold text-sky-300">
          Live Interactive Preview: Real-Time Digital Clock
        </span>
        <button
          type="button"
          onClick={() => setUse24Hour((prev) => !prev)}
          className="rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1 text-xs font-medium text-slate-200 hover:border-sky-400/50 cursor-pointer"
        >
          {use24Hour ? 'Switch to 12-Hour' : 'Switch to 24-Hour'}
        </button>
      </div>

      <div className="flex flex-col items-center justify-center py-4">
        <div className="flex items-baseline gap-2 font-mono text-4xl font-bold tabular-nums tracking-tight text-sky-300 sm:text-5xl">
          <span>{String(displayHours).padStart(2, '0')}</span>
          <span className="text-violet-400">:</span>
          <span>{minutes}</span>
          <span className="text-violet-400">:</span>
          <span>{seconds}</span>
          {!use24Hour && (
            <span className="ml-2 text-lg font-semibold text-slate-300">{period}</span>
          )}
        </div>
        <p className="mt-2 text-xs text-slate-400">
          {now.toLocaleDateString(undefined, {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </p>
      </div>
    </div>
  );
}

export function ProjectQuestsLevel({
  isCompleted,
  onCompleteLevel,
  onPrevLevel,
  onNextLevel,
  onInteractChime,
}: ProjectQuestsLevelProps) {
  const [exploredProjects, setExploredProjects] = useState<string[]>([]);
  const [activeProject, setActiveProject] = useState<ProjectQuest | null>(null);

  const handleOpenProject = (project: ProjectQuest) => {
    setActiveProject(project);
    onInteractChime?.();
    if (!exploredProjects.includes(project.id)) {
      const updated = [...exploredProjects, project.id];
      setExploredProjects(updated);
      if (updated.length === PROJECT_QUESTS.length && !isCompleted) {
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
      aria-labelledby="level-4-heading"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-800/80 pb-5">
        <div>
          <p className="text-xs font-medium text-sky-300">
            Level 04 · Software Missions
          </p>
          <h1 id="level-4-heading" className="mt-1 font-display text-3xl font-bold text-slate-50 sm:text-4xl">
            Project Quests
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-400">
            Select <span className="text-slate-200 font-medium">Explore Project</span> on each mission to inspect Punitha’s contributions and try an interactive preview.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {isCompleted ? (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-300">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              All Quests Explored (+150 XP)
            </span>
          ) : (
            <button
              type="button"
              onClick={onCompleteLevel}
              className="rounded-lg border border-sky-400/40 bg-sky-500/15 px-4 py-2 text-xs font-semibold text-sky-200 transition-colors hover:bg-sky-500/25 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              Mark Projects Explored (+150 XP)
            </button>
          )}
        </div>
      </div>

      {/* Mission Cards Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {PROJECT_QUESTS.map((project, index) => {
          const isInspected = exploredProjects.includes(project.id);
          return (
            <article
              key={project.id}
              className="glass-panel-interactive flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-mono font-semibold tabular-nums text-violet-300">
                    Mission 0{index + 1}
                  </span>
                  {isInspected && (
                    <span className="inline-flex items-center gap-1 font-medium text-sky-300">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Explored
                    </span>
                  )}
                </div>

                <h2 className="mt-3 font-display text-xl font-bold text-slate-50">
                  {project.title}
                </h2>
                <p className="mt-1 text-xs font-medium text-sky-300">
                  {project.technologies.join(' · ')}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  {project.summary}
                </p>

                <div className="mt-5 border-t border-slate-800/80 pt-4">
                  <h3 className="text-xs font-semibold text-slate-400">Key Contributions</h3>
                  <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-slate-300">
                    {project.contributions.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" aria-hidden="true" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 border-t border-slate-800/80 pt-4">
                <button
                  type="button"
                  onClick={() => handleOpenProject(project)}
                  className="neon-glow-btn flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-400 to-violet-500 px-4 py-2.5 text-xs font-bold text-slate-950 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
                >
                  <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                  Explore Project
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Footer Nav */}
      <div className="glass-panel flex flex-wrap items-center justify-between gap-4 rounded-2xl px-6 py-4">
        <button
          type="button"
          onClick={onPrevLevel}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-700 px-4 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:border-slate-500 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Previous: Skill Tree
        </button>

        <span className="font-mono text-xs tabular-nums text-slate-400">
          Projects inspected: {exploredProjects.length} / {PROJECT_QUESTS.length}
        </span>

        <button
          type="button"
          onClick={() => {
            if (!isCompleted) onCompleteLevel();
            onNextLevel();
          }}
          className="neon-glow-btn inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-2.5 text-xs font-bold text-slate-950 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
        >
          Proceed to Level 5: Certifications
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Interactive Explore Project Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div className="glass-panel relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <p className="text-xs font-medium text-sky-300">
                  {activeProject.technologies.join(' · ')}
                </p>
                <h2 id="project-modal-title" className="mt-1 font-display text-2xl font-bold text-slate-50">
                  {activeProject.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="rounded-lg border border-slate-700 p-2 text-slate-400 transition-colors hover:border-sky-400/50 hover:text-slate-100 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 space-y-5">
              <div>
                <h3 className="text-xs font-semibold text-slate-400">My Contribution</h3>
                <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-slate-200">
                  {activeProject.contributions.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {activeProject.interactiveType === 'medibook' && <MediBookPreview />}
              {activeProject.interactiveType === 'study-analyzer' && <StudyAnalyzerPreview />}
              {activeProject.interactiveType === 'digital-clock' && <DigitalClockPreview />}
            </div>

            <div className="mt-6 flex justify-end border-t border-slate-800 pt-4">
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                className="rounded-lg bg-sky-500 px-5 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-400 cursor-pointer"
              >
                Done Exploring
              </button>
            </div>
          </div>
        </div>
      )}
    </motion.section>
  );
}
