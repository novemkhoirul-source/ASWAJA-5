import React, { useEffect, useState, useCallback, useRef } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Lightbulb,
  Sparkles,
  Clock,
  Flame,
} from 'lucide-react';
import { ChapterStage, Question, QuizSessionResult } from '../types/game';
import { sfx } from '../utils/sound';

interface QuizArenaProps {
  stage: ChapterStage;
  questions: Question[];
  timerEnabled: boolean;
  soundEnabled: boolean;
  onFinish: (result: QuizSessionResult) => void;
  onExit: () => void;
  prevBestAccuracy: number;
}

const QUESTION_SECONDS = 30;
const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export const QuizArena: React.FC<QuizArenaProps> = ({
  stage,
  questions,
  timerEnabled,
  soundEnabled,
  onFinish,
  onExit,
  prevBestAccuracy,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(QUESTION_SECONDS);

  const [scorePoints, setScorePoints] = useState(0);
  const [bonusPoints, setBonusPoints] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);

  // Power-ups per stage (2 uses each per stage so kids feel empowered!)
  const [fiftyUses, setFiftyUses] = useState(2);
  const [hintUses, setHintUses] = useState(2);
  const [extraTimeUses, setExtraTimeUses] = useState(2);
  const [eliminatedIndices, setEliminatedIndices] = useState<number[]>([]);
  const [hintVisible, setHintVisible] = useState(false);

  const [answersLog, setAnswersLog] = useState<QuizSessionResult['answersLog']>([]);

  const question = questions[currentIndex];
  const progressPercent = ((currentIndex + (isSubmitted ? 1 : 0)) / questions.length) * 100;

  // Store latest score values in refs so timer timeout finishes cleanly
  const scoreRef = useRef({ scorePoints, bonusPoints, correctCount, maxStreak, answersLog });
  scoreRef.current = { scorePoints, bonusPoints, correctCount, maxStreak, answersLog };

  const handleSelectOption = useCallback(
    (optIdx: number) => {
      if (isSubmitted || eliminatedIndices.includes(optIdx)) return;

      const isCorrect = optIdx === question.correctIndex;
      setSelectedIndex(optIdx);
      setIsSubmitted(true);

      let nextStreak = isCorrect ? streak + 1 : 0;
      let earned = 0;
      let streakBonus = 0;

      if (isCorrect) {
        earned = stage.pointsPerQuestion;
        streakBonus = nextStreak >= 2 ? Math.min((nextStreak - 1) * 5, 25) : 0;
        setScorePoints((prev) => prev + earned);
        setBonusPoints((prev) => prev + streakBonus);
        setCorrectCount((prev) => prev + 1);
        setStreak(nextStreak);
        setMaxStreak((prev) => Math.max(prev, nextStreak));
        sfx.correct(soundEnabled, nextStreak);
      } else {
        setStreak(0);
        sfx.wrong(soundEnabled);
      }

      setAnswersLog((prev) => [
        ...prev,
        { question, selectedIndex: optIdx, isCorrect },
      ]);
    },
    [eliminatedIndices, isSubmitted, question, soundEnabled, stage.pointsPerQuestion, streak]
  );

  // Timer countdown
  useEffect(() => {
    if (!timerEnabled || isSubmitted) return;
    if (timeLeft <= 0) {
      // Time ran out: mark unanswered as incorrect
      setIsSubmitted(true);
      setSelectedIndex(null);
      setStreak(0);
      sfx.wrong(soundEnabled);
      setAnswersLog((prev) => [
        ...prev,
        { question, selectedIndex: null, isCorrect: false },
      ]);
      return;
    }

    const timer = window.setTimeout(() => {
      setTimeLeft((t) => t - 1);
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [timerEnabled, isSubmitted, timeLeft, question, soundEnabled]);

  const handleNext = useCallback(() => {
    if (!isSubmitted) return;

    if (currentIndex + 1 < questions.length) {
      sfx.click(soundEnabled);
      setCurrentIndex((i) => i + 1);
      setSelectedIndex(null);
      setIsSubmitted(false);
      setTimeLeft(QUESTION_SECONDS);
      setEliminatedIndices([]);
      setHintVisible(false);
    } else {
      const latest = scoreRef.current;
      const accuracy = Math.round((latest.correctCount / questions.length) * 100);
      let starsEarned: 0 | 1 | 2 | 3 = 0;
      if (accuracy >= 90) starsEarned = 3;
      else if (accuracy >= 75) starsEarned = 2;
      else if (accuracy >= 50) starsEarned = 1;

      const stageClearBonus = starsEarned >= 1 ? starsEarned * 25 : 10;
      sfx.victory(soundEnabled);

      onFinish({
        stageId: stage.id,
        stageTitle: `${stage.shortLabel}: ${stage.title}`,
        totalQuestions: questions.length,
        correctCount: latest.correctCount,
        pointsEarned: latest.scorePoints,
        bonusPoints: latest.bonusPoints + stageClearBonus,
        maxStreak: latest.maxStreak,
        starsEarned,
        isNewBest: accuracy > prevBestAccuracy,
        answersLog: latest.answersLog,
      });
    }
  }, [
    currentIndex,
    isSubmitted,
    onFinish,
    prevBestAccuracy,
    questions.length,
    soundEnabled,
    stage.id,
    stage.shortLabel,
    stage.title,
  ]);

  // Keyboard shortcuts: 1-4 / A-D to answer, Enter for Next
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const key = e.key.toLowerCase();
      if (!isSubmitted) {
        if (key === '1' || key === 'a') handleSelectOption(0);
        else if (key === '2' || key === 'b') handleSelectOption(1);
        else if (key === '3' || key === 'c') handleSelectOption(2);
        else if (key === '4' || key === 'd') handleSelectOption(3);
      } else if (key === 'enter' || key === ' ') {
        e.preventDefault();
        handleNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNext, handleSelectOption, isSubmitted]);

  const handleUseFifty = () => {
    if (fiftyUses <= 0 || isSubmitted || eliminatedIndices.length > 0) return;
    const wrongIndices = [0, 1, 2, 3].filter((idx) => idx !== question.correctIndex);
    // Deterministically pick 2 wrong indices using question id hash so no impure flicker
    const first = wrongIndices[0];
    const second = wrongIndices[wrongIndices.length - 1];
    setEliminatedIndices([first, second]);
    setFiftyUses((u) => u - 1);
    sfx.powerup(soundEnabled);
  };

  const handleUseHint = () => {
    if (hintUses <= 0 || isSubmitted || hintVisible) return;
    setHintVisible(true);
    setHintUses((u) => u - 1);
    sfx.powerup(soundEnabled);
  };

  const handleUseExtraTime = () => {
    if (!timerEnabled || extraTimeUses <= 0 || isSubmitted) return;
    setTimeLeft((t) => t + 15);
    setExtraTimeUses((u) => u - 1);
    sfx.powerup(soundEnabled);
  };

  const isCorrectAnswer = selectedIndex === question.correctIndex;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      {/* Top Arena HUD */}
      <div className="bg-white rounded-2xl border border-emerald-950/10 p-4 sm:p-5 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onExit}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-emerald-900 cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Peta</span>
          </button>

          <div className="flex items-center gap-4 sm:gap-6 text-sm">
            <div className="flex items-center gap-1.5 text-amber-700 font-semibold">
              <Flame className="w-4 h-4 text-amber-600" />
              <span className="font-mono-num">Beruntun: {streak}x</span>
            </div>

            <div className="text-emerald-900 font-semibold">
              Poin: <span className="font-mono-num text-amber-700">+{scorePoints + bonusPoints}</span>
            </div>

            {timerEnabled && (
              <div
                className={`inline-flex items-center gap-1.5 font-mono-num font-bold ${
                  timeLeft <= 8 ? 'text-rose-600' : 'text-slate-700'
                }`}
              >
                <Clock className="w-4 h-4" />
                <span>{timeLeft}d</span>
              </div>
            )}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs text-slate-600">
            <span className="font-semibold text-emerald-900">
              {stage.shortLabel} · {stage.title}
            </span>
            <span className="font-mono-num font-semibold">
              Soal {currentIndex + 1} / {questions.length}
            </span>
          </div>
          <div className="h-2.5 w-full bg-emerald-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-600 transition-transform duration-300 origin-left"
              style={{ transform: `scaleX(${Math.max(progressPercent / 100, 0.04)})` }}
            />
          </div>
        </div>
      </div>

      {/* Question Card */}
      <div className="bg-white rounded-2xl border border-emerald-950/10 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="space-y-2">
          <div className="text-xs font-medium text-emerald-800">
            Materi: {question.subBab}
          </div>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
            {question.prompt}
          </h2>
        </div>

        {/* Power-ups Bar */}
        {!isSubmitted && (
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={handleUseFifty}
              disabled={fiftyUses <= 0 || eliminatedIndices.length > 0}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-slate-200 bg-slate-50 hover:bg-emerald-50 hover:border-emerald-200 text-slate-700 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>Hapus 2 Pilihan ({fiftyUses})</span>
            </button>

            <button
              type="button"
              onClick={handleUseHint}
              disabled={hintUses <= 0 || hintVisible}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-slate-200 bg-slate-50 hover:bg-emerald-50 hover:border-emerald-200 text-slate-700 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer transition-colors"
            >
              <Lightbulb className="w-3.5 h-3.5 text-amber-600" />
              <span>Petunjuk ({hintUses})</span>
            </button>

            {timerEnabled && (
              <button
                type="button"
                onClick={handleUseExtraTime}
                disabled={extraTimeUses <= 0}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-slate-200 bg-slate-50 hover:bg-emerald-50 hover:border-emerald-200 text-slate-700 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer transition-colors"
              >
                <Clock className="w-3.5 h-3.5 text-emerald-700" />
                <span>+15 Detik ({extraTimeUses})</span>
              </button>
            )}
          </div>
        )}

        {/* Hint Box */}
        {hintVisible && !isSubmitted && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-950 flex items-start gap-2.5">
            <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold">Petunjuk: </span>
              {question.hint}
            </div>
          </div>
        )}

        {/* Multiple Choice Options */}
        <div className="grid grid-cols-1 gap-3">
          {question.options.map((optText, idx) => {
            const isEliminated = eliminatedIndices.includes(idx);
            const isSelected = selectedIndex === idx;
            const isActualCorrect = idx === question.correctIndex;

            let cardStyle =
              'bg-white border-slate-200 hover:border-emerald-500 hover:bg-emerald-50/50 text-slate-800';
            let letterStyle = 'bg-slate-100 text-slate-700';

            if (isEliminated) {
              cardStyle = 'bg-slate-50 border-slate-100 text-slate-400 opacity-45 cursor-not-allowed';
              letterStyle = 'bg-slate-100 text-slate-400';
            } else if (isSubmitted) {
              if (isActualCorrect) {
                cardStyle = 'bg-emerald-50 border-emerald-600 text-emerald-950';
                letterStyle = 'bg-emerald-700 text-white';
              } else if (isSelected && !isActualCorrect) {
                cardStyle = 'bg-rose-50 border-rose-500 text-rose-950';
                letterStyle = 'bg-rose-600 text-white';
              } else {
                cardStyle = 'bg-white border-slate-200 text-slate-500 opacity-75';
              }
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={isSubmitted || isEliminated}
                onClick={() => handleSelectOption(idx)}
                className={`w-full min-h-[54px] text-left p-4 rounded-xl border-2 transition-all duration-150 flex items-center justify-between gap-4 cursor-pointer disabled:cursor-default focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 ${cardStyle}`}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span
                    className={`w-8 h-8 rounded-lg font-mono-num text-sm font-bold flex items-center justify-center shrink-0 ${letterStyle}`}
                  >
                    {OPTION_LETTERS[idx]}
                  </span>
                  <span className="text-base font-medium leading-snug">{optText}</span>
                </div>

                {isSubmitted && isActualCorrect && (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 shrink-0">
                    <CheckCircle2 className="w-5 h-5" />
                    <span className="hidden sm:inline">Benar</span>
                  </span>
                )}
                {isSubmitted && isSelected && !isActualCorrect && (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-rose-700 shrink-0">
                    <XCircle className="w-5 h-5" />
                    <span className="hidden sm:inline">Salah</span>
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Immediate Feedback & Explanation */}
        {isSubmitted && (
          <div
            className={`rounded-xl p-5 border space-y-3 ${
              isCorrectAnswer
                ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                : 'bg-rose-50 border-rose-200 text-rose-950'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-display font-bold text-base">
                {isCorrectAnswer ? (
                  <>
                    <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
                    <span>
                      Hebat, Jawaban Benar! +{stage.pointsPerQuestion} Poin
                      {streak >= 2 ? ` (+${Math.min((streak - 1) * 5, 25)} Bonus Beruntun)` : ''}
                    </span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                    <span>
                      {selectedIndex === null
                        ? 'Waktu Habis! Tetap Semangat!'
                        : 'Kurang Tepat — Yuk Pelajari Jawabannya'}
                    </span>
                  </>
                )}
              </div>
            </div>

            <p className="text-sm leading-relaxed opacity-90">{question.explanation}</p>

            <div className="pt-1 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>
                  {currentIndex + 1 < questions.length ? 'Soal Berikutnya' : 'Lihat Hasil Kuis'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
