import { useEffect, useState, useCallback } from 'react';
import { CHAPTER_STAGES, getQuestionsForStage } from './data/aswajaCurriculum';
import { MYSTERY_BOX_COST, MYSTERY_REWARDS, REWARD_ITEMS } from './data/rewards';
import { GameView, QuizSessionResult, StudentProgress } from './types/game';
import { sfx } from './utils/sound';
import { Header } from './components/Header';
import { ChapterMap } from './components/ChapterMap';
import { QuizArena } from './components/QuizArena';
import { RoundSummary } from './components/RoundSummary';
import { StudyView } from './components/StudyView';
import { SyllabusView } from './components/SyllabusView';
import { RewardShop } from './components/RewardShop';

const STORAGE_KEY = 'aswaja_kelas4_progress_v1';

const DEFAULT_PROGRESS: StudentProgress = {
  studentName: 'Siswa Hebat',
  points: 60, // Bonus awal agar siswa langsung semangat mencoba Toko Hadiah nanti
  totalPointsEarned: 60,
  totalQuestionsAnswered: 0,
  totalCorrect: 0,
  bestStreak: 0,
  unlockedRewardIds: [],
  equippedTitle: 'Pelajar Aswaja Kelas 5',
  stageRecords: {},
  soundEnabled: true,
  timerEnabled: false,
};

function loadProgress(): StudentProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<StudentProgress>;
    let equippedTitle = parsed.equippedTitle ?? DEFAULT_PROGRESS.equippedTitle;
    if (equippedTitle === 'Pelajar Aswaja Kelas 4') equippedTitle = 'Pelajar Aswaja Kelas 5';
    if (equippedTitle === 'Juara Aswaja Kelas 4') equippedTitle = 'Juara Aswaja Kelas 5';
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      equippedTitle,
      stageRecords: parsed.stageRecords ?? {},
      unlockedRewardIds: parsed.unlockedRewardIds ?? [],
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export default function App() {
  const [progress, setProgress] = useState<StudentProgress>(() => loadProgress());
  const [view, setView] = useState<GameView>('MAP');
  const [activeStageId, setActiveStageId] = useState<string>('bab1');
  const [studyStageId, setStudyStageId] = useState<string>('bab1');
  const [quizSessionKey, setQuizSessionKey] = useState<number>(1);
  const [lastResult, setLastResult] = useState<QuizSessionResult | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [progress]);

  const handleNavigate = useCallback(
    (nextView: GameView) => {
      sfx.click(progress.soundEnabled);
      setView(nextView);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [progress.soundEnabled]
  );

  const handleStartStage = useCallback(
    (stageId: string) => {
      sfx.click(progress.soundEnabled);
      setActiveStageId(stageId);
      setQuizSessionKey((k) => k + 1);
      setView('PLAYING');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [progress.soundEnabled]
  );

  const handleOpenStudy = useCallback(
    (stageId: string) => {
      sfx.click(progress.soundEnabled);
      setStudyStageId(stageId);
      setView('STUDY');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [progress.soundEnabled]
  );

  const handleQuizFinish = useCallback((result: QuizSessionResult) => {
    const accuracy = Math.round((result.correctCount / result.totalQuestions) * 100);
    const totalWon = result.pointsEarned + result.bonusPoints;

    setProgress((prev) => {
      const prevRec = prev.stageRecords[result.stageId];
      const bestScore = Math.max(prevRec?.bestScore ?? 0, totalWon);
      const bestAccuracy = Math.max(prevRec?.bestAccuracy ?? 0, accuracy);
      const stars = Math.max(prevRec?.stars ?? 0, result.starsEarned) as 0 | 1 | 2 | 3;

      return {
        ...prev,
        points: prev.points + totalWon,
        totalPointsEarned: prev.totalPointsEarned + totalWon,
        totalQuestionsAnswered: prev.totalQuestionsAnswered + result.totalQuestions,
        totalCorrect: prev.totalCorrect + result.correctCount,
        bestStreak: Math.max(prev.bestStreak, result.maxStreak),
        stageRecords: {
          ...prev.stageRecords,
          [result.stageId]: {
            bestScore,
            bestAccuracy,
            stars,
            attempts: (prevRec?.attempts ?? 0) + 1,
          },
        },
      };
    });

    setLastResult(result);
    setView('SUMMARY');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleBuyReward = useCallback(
    (rewardId: string) => {
      const item = REWARD_ITEMS.find((r) => r.id === rewardId);
      if (!item) return;

      setProgress((prev) => {
        if (prev.unlockedRewardIds.includes(rewardId) || prev.points < item.cost) {
          return prev;
        }
        sfx.reward(prev.soundEnabled);
        return {
          ...prev,
          points: prev.points - item.cost,
          unlockedRewardIds: [...prev.unlockedRewardIds, rewardId],
          equippedTitle: item.titleGrant ? item.titleGrant : prev.equippedTitle,
        };
      });
    },
    []
  );

  const handleEquipTitle = useCallback((title: string) => {
    setProgress((prev) => {
      sfx.click(prev.soundEnabled);
      return { ...prev, equippedTitle: title };
    });
  }, []);

  const handleOpenMysteryBox = useCallback(() => {
    if (progress.points < MYSTERY_BOX_COST) return null;
    const picked =
      MYSTERY_REWARDS[Math.floor(Math.random() * MYSTERY_REWARDS.length)];

    sfx.reward(progress.soundEnabled);
    setProgress((prev) => {
      if (prev.points < MYSTERY_BOX_COST) return prev;
      return {
        ...prev,
        points: prev.points - MYSTERY_BOX_COST + picked.bonusPoints,
        totalPointsEarned: prev.totalPointsEarned + picked.bonusPoints,
      };
    });
    return picked;
  }, [progress.points, progress.soundEnabled]);

  const handleResetProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  const activeStage =
    CHAPTER_STAGES.find((s) => s.id === activeStageId) ?? CHAPTER_STAGES[0];
  const activeQuestions = getQuestionsForStage(activeStage.id);
  const currentStageIndex = CHAPTER_STAGES.findIndex((s) => s.id === activeStage.id);
  const nextStage =
    currentStageIndex >= 0 && currentStageIndex + 1 < CHAPTER_STAGES.length
      ? CHAPTER_STAGES[currentStageIndex + 1]
      : null;

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F9F7] bg-lattice text-[#111C17]">
      <Header
        currentView={view}
        onNavigate={handleNavigate}
        onStartUas={() => handleStartStage('uas')}
      />

      <main className="flex-1">
        {view === 'MAP' && (
          <ChapterMap
            stages={CHAPTER_STAGES}
            progress={progress}
            onStartStage={handleStartStage}
            onOpenStudy={handleOpenStudy}
            onOpenRewards={() => handleNavigate('REWARDS')}
            onUpdateName={(name) => setProgress((p) => ({ ...p, studentName: name }))}
            onToggleSound={() =>
              setProgress((p) => ({ ...p, soundEnabled: !p.soundEnabled }))
            }
            onToggleTimer={() =>
              setProgress((p) => ({ ...p, timerEnabled: !p.timerEnabled }))
            }
          />
        )}

        {view === 'PLAYING' && (
          <QuizArena
            key={`${activeStage.id}-${quizSessionKey}`}
            stage={activeStage}
            questions={activeQuestions}
            timerEnabled={progress.timerEnabled}
            soundEnabled={progress.soundEnabled}
            prevBestAccuracy={progress.stageRecords[activeStage.id]?.bestAccuracy ?? 0}
            onFinish={handleQuizFinish}
            onExit={() => handleNavigate('MAP')}
          />
        )}

        {view === 'SUMMARY' && lastResult && (
          <RoundSummary
            result={lastResult}
            hasNextStage={Boolean(nextStage)}
            onNextStage={() => {
              if (nextStage) handleStartStage(nextStage.id);
            }}
            onRetry={() => handleStartStage(activeStage.id)}
            onOpenRewards={() => handleNavigate('REWARDS')}
            onBackToMap={() => handleNavigate('MAP')}
          />
        )}

        {view === 'STUDY' && (
          <StudyView
            stages={CHAPTER_STAGES}
            selectedStageId={studyStageId}
            onSelectStage={(id) => {
              sfx.click(progress.soundEnabled);
              setStudyStageId(id);
            }}
            onStartQuiz={handleStartStage}
            onBack={() => handleNavigate('MAP')}
          />
        )}

        {view === 'SYLLABUS' && (
          <SyllabusView
            stages={CHAPTER_STAGES}
            progress={progress}
            onStartStage={handleStartStage}
            onBack={() => handleNavigate('MAP')}
          />
        )}

        {view === 'REWARDS' && (
          <RewardShop
            progress={progress}
            stages={CHAPTER_STAGES}
            onBuyReward={handleBuyReward}
            onEquipTitle={handleEquipTitle}
            onOpenMysteryBox={handleOpenMysteryBox}
            onResetProgress={handleResetProgress}
            onBack={() => handleNavigate('MAP')}
          />
        )}
      </main>

      <footer className="border-t border-emerald-950/10 bg-white/70 py-5 px-4 sm:px-6 text-center text-xs text-slate-500 print:hidden">
        Kuis Belajar Interaktif Aswaja Kelas 5 SD · Bab 1 sampai Ulangan Akhir Semester
      </footer>
    </div>
  );
}
