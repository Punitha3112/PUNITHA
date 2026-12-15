import { useEffect, useMemo, useState } from 'react';
import { Award } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BadgesDrawer } from './components/BadgesDrawer';
import { StarfieldCanvas } from './components/StarfieldCanvas';
import { TopHud } from './components/TopHud';
import { WelcomeScreen } from './components/WelcomeScreen';
import { AchievementsLevel } from './components/levels/AchievementsLevel';
import { CharacterProfileLevel } from './components/levels/CharacterProfileLevel';
import { CertificationsLevel } from './components/levels/CertificationsLevel';
import { ContactLevel } from './components/levels/ContactLevel';
import { EducationQuestLevel } from './components/levels/EducationQuestLevel';
import { ProjectQuestsLevel } from './components/levels/ProjectQuestsLevel';
import { SkillTreeLevel } from './components/levels/SkillTreeLevel';
import { LEVELS, LevelId } from './data/resumeData';
import { playUiTone } from './utils/sound';

const STORAGE_KEY = 'punitha_portfolio_quest_v1';

interface SavedQuestState {
  completedLevels: LevelId[];
  currentLevel: LevelId;
  hasStarted: boolean;
}

export default function App() {
  const [view, setView] = useState<'welcome' | 'journey'>('welcome');
  const [currentLevel, setCurrentLevel] = useState<LevelId>('profile');
  const [completedLevels, setCompletedLevels] = useState<LevelId[]>([]);
  const [hasStartedBefore, setHasStartedBefore] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [badgesOpen, setBadgesOpen] = useState(false);
  const [xpNotice, setXpNotice] = useState<{ title: string; xp: number } | null>(null);

  // Restore saved exploration state from localStorage
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<SavedQuestState>;
        if (Array.isArray(parsed.completedLevels)) {
          const validIds = parsed.completedLevels.filter((id): id is LevelId =>
            LEVELS.some((l) => l.id === id)
          );
          setCompletedLevels(validIds);
        }
        if (parsed.currentLevel && LEVELS.some((l) => l.id === parsed.currentLevel)) {
          setCurrentLevel(parsed.currentLevel);
        }
        if (parsed.hasStarted) {
          setHasStartedBefore(true);
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  // Persist exploration state
  useEffect(() => {
    try {
      const payload: SavedQuestState = {
        completedLevels,
        currentLevel,
        hasStarted: hasStartedBefore,
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage errors
    }
  }, [completedLevels, currentLevel, hasStartedBefore]);

  const maxXp = useMemo(
    () => LEVELS.reduce((sum, lvl) => sum + lvl.xpReward, 0),
    []
  );

  const xp = useMemo(
    () =>
      LEVELS.reduce(
        (sum, lvl) => (completedLevels.includes(lvl.id) ? sum + lvl.xpReward : sum),
        0
      ),
    [completedLevels]
  );

  const triggerXpToast = (badgeTitle: string, reward: number) => {
    setXpNotice({ title: badgeTitle, xp: reward });
    window.setTimeout(() => {
      setXpNotice((prev) => (prev?.title === badgeTitle ? null : prev));
    }, 2800);
  };

  const completeLevel = (levelId: LevelId) => {
    if (completedLevels.includes(levelId)) return;
    const updated = [...completedLevels, levelId];
    setCompletedLevels(updated);
    const meta = LEVELS.find((l) => l.id === levelId);
    if (meta) {
      triggerXpToast(meta.badgeTitle, meta.xpReward);
    }
    if (updated.length === LEVELS.length) {
      playUiTone('complete', soundEnabled);
    } else {
      playUiTone('unlock', soundEnabled);
    }
  };

  const completeAllLevels = () => {
    const allIds = LEVELS.map((l) => l.id);
    setCompletedLevels(allIds);
    playUiTone('complete', soundEnabled);
    triggerXpToast('Journey Complete', maxXp);
  };

  const handleSelectLevel = (id: LevelId) => {
    playUiTone('click', soundEnabled);
    setCurrentLevel(id);
    setView('journey');
    setHasStartedBefore(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartJourney = () => {
    playUiTone('click', soundEnabled);
    setView('journey');
    setHasStartedBefore(true);
    if (!completedLevels.length) {
      setCurrentLevel('profile');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetJourney = () => {
    setCompletedLevels([]);
    setCurrentLevel('profile');
    setHasStartedBefore(false);
    setBadgesOpen(false);
    setView('welcome');
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  // Automatically complete final contact level once all other 6 levels are done and visitor arrives there
  useEffect(() => {
    if (
      view === 'journey' &&
      currentLevel === 'contact' &&
      !completedLevels.includes('contact') &&
      completedLevels.length === LEVELS.length - 1
    ) {
      completeLevel('contact');
    }
  }, [view, currentLevel, completedLevels]);

  const currentIndex = LEVELS.findIndex((l) => l.id === currentLevel);
  const goPrev = () => {
    if (currentIndex > 0) {
      handleSelectLevel(LEVELS[currentIndex - 1].id);
    }
  };
  const goNext = () => {
    if (currentIndex < LEVELS.length - 1) {
      handleSelectLevel(LEVELS[currentIndex + 1].id);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#070B19] text-slate-100">
      <StarfieldCanvas intensity={view === 'welcome' ? 'welcome' : 'ambient'} />

      {view === 'welcome' ? (
        <WelcomeScreen
          hasStartedBefore={hasStartedBefore}
          completedCount={completedLevels.length}
          xp={xp}
          onStartJourney={handleStartJourney}
          onJumpToLevel={handleSelectLevel}
        />
      ) : (
        <div className="relative z-10 flex min-h-screen flex-col">
          <TopHud
            currentLevel={currentLevel}
            completedLevels={completedLevels}
            xp={xp}
            maxXp={maxXp}
            soundEnabled={soundEnabled}
            onSelectLevel={handleSelectLevel}
            onReturnWelcome={() => {
              playUiTone('click', soundEnabled);
              setView('welcome');
            }}
            onToggleSound={() => setSoundEnabled((prev) => !prev)}
            onOpenBadges={() => {
              playUiTone('click', soundEnabled);
              setBadgesOpen(true);
            }}
          />

          <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 lg:py-10">
            {currentLevel === 'profile' && (
              <CharacterProfileLevel
                isCompleted={completedLevels.includes('profile')}
                onCompleteLevel={() => completeLevel('profile')}
                onNextLevel={goNext}
              />
            )}

            {currentLevel === 'education' && (
              <EducationQuestLevel
                isCompleted={completedLevels.includes('education')}
                onCompleteLevel={() => completeLevel('education')}
                onPrevLevel={goPrev}
                onNextLevel={goNext}
              />
            )}

            {currentLevel === 'skills' && (
              <SkillTreeLevel
                isCompleted={completedLevels.includes('skills')}
                onCompleteLevel={() => completeLevel('skills')}
                onPrevLevel={goPrev}
                onNextLevel={goNext}
              />
            )}

            {currentLevel === 'projects' && (
              <ProjectQuestsLevel
                isCompleted={completedLevels.includes('projects')}
                onCompleteLevel={() => completeLevel('projects')}
                onPrevLevel={goPrev}
                onNextLevel={goNext}
                onInteractChime={() => playUiTone('click', soundEnabled)}
              />
            )}

            {currentLevel === 'certifications' && (
              <CertificationsLevel
                isCompleted={completedLevels.includes('certifications')}
                onCompleteLevel={() => completeLevel('certifications')}
                onPrevLevel={goPrev}
                onNextLevel={goNext}
                onUnlockChime={() => playUiTone('unlock', soundEnabled)}
              />
            )}

            {currentLevel === 'achievements' && (
              <AchievementsLevel
                isCompleted={completedLevels.includes('achievements')}
                onCompleteLevel={() => completeLevel('achievements')}
                onPrevLevel={goPrev}
                onNextLevel={goNext}
                onUnlockChime={() => playUiTone('unlock', soundEnabled)}
              />
            )}

            {currentLevel === 'contact' && (
              <ContactLevel
                completedLevels={completedLevels}
                xp={xp}
                maxXp={maxXp}
                onCompleteAll={completeAllLevels}
                onPrevLevel={goPrev}
                onJumpToLevel={handleSelectLevel}
                onResetJourney={handleResetJourney}
              />
            )}
          </main>

          <footer className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-slate-800/70 px-4 py-5 text-xs text-slate-400 sm:px-6">
            <span>Punitha V · B.E. Computer Science & Engineering</span>
            <span>Exploration XP tracks website progress only</span>
          </footer>
        </div>
      )}

      {/* Subtle XP / Badge Unlock Toast */}
      <AnimatePresence>
        {xpNotice && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.2 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-5 right-5 z-40 flex items-center gap-3 rounded-xl border border-sky-400/45 bg-[#0B122B]/95 px-4 py-3 shadow-lg backdrop-blur-md"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-500/20 text-sky-300">
              <Award className="h-4 w-4" aria-hidden="true" />
            </div>
            <div>
              <div className="text-xs font-semibold text-slate-100">
                Badge Unlocked: {xpNotice.title}
              </div>
              <div className="font-mono text-[11px] tabular-nums text-sky-300">
                +{xpNotice.xp} Exploration XP
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <BadgesDrawer
        open={badgesOpen}
        completedLevels={completedLevels}
        xp={xp}
        maxXp={maxXp}
        onClose={() => setBadgesOpen(false)}
        onJumpToLevel={handleSelectLevel}
        onResetJourney={handleResetJourney}
      />
    </div>
  );
}
