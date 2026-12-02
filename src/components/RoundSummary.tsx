import React, { useState } from 'react';
import {
  Star,
  RotateCcw,
  ArrowRight,
  Gift,
  CheckCircle2,
  XCircle,
  ChevronDown,
  ChevronUp,
  Map,
} from 'lucide-react';
import { QuizSessionResult } from '../types/game';

interface RoundSummaryProps {
  result: QuizSessionResult;
  hasNextStage: boolean;
  onNextStage: () => void;
  onRetry: () => void;
  onOpenRewards: () => void;
  onBackToMap: () => void;
}

export const RoundSummary: React.FC<RoundSummaryProps> = ({
  result,
  hasNextStage,
  onNextStage,
  onRetry,
  onOpenRewards,
  onBackToMap,
}) => {
  const [showReview, setShowReview] = useState(false);

  const accuracy = Math.round((result.correctCount / result.totalQuestions) * 100);
  const totalWon = result.pointsEarned + result.bonusPoints;

  let praiseHeading = 'Terus Semangat Belajar!';
  let praiseSub = 'Kamu sudah mencoba dengan baik. Yuk baca ringkasan materi lalu ulangi kuisnya!';
  if (result.starsEarned === 3) {
    praiseHeading = 'Luar Biasa! Nilai Sempurna!';
    praiseSub = 'Kamu menguasai materi ini dengan sangat mantap dan siap menghadapi ujian semester.';
  } else if (result.starsEarned === 2) {
    praiseHeading = 'Hebat! Hasil Sangat Bagus!';
    praiseSub = 'Sedikit lagi menuju nilai sempurna. Pertahankan semangat belajarmu!';
  } else if (result.starsEarned === 1) {
    praiseHeading = 'Bagus! Kamu Sudah Lulus Tahap Ini!';
    praiseSub = 'Coba ulangi kuis atau pelajari pembahasan di bawah agar bintangmu penuh 3!';
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
      <div className="bg-white rounded-2xl border border-emerald-950/10 p-6 sm:p-8 shadow-sm text-center space-y-6">
        {/* Stars Row */}
        <div className="flex items-center justify-center gap-3">
          {[1, 2, 3].map((idx) => (
            <Star
              key={idx}
              className={`w-11 h-11 transition-transform ${
                idx <= result.starsEarned
                  ? 'fill-amber-400 text-amber-500 scale-105'
                  : 'fill-slate-100 text-slate-300'
              }`}
            />
          ))}
        </div>

        <div className="space-y-2">
          <div className="text-xs font-semibold text-emerald-800">
            {result.stageTitle}
            {result.isNewBest ? ' · Rekor Baru!' : ''}
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-emerald-950 [text-wrap:balance]">
            {praiseHeading}
          </h1>
          <p className="text-sm text-slate-600 max-w-lg mx-auto leading-relaxed">
            {praiseSub}
          </p>
        </div>

        {/* 4 Tabular Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-[#ECF5F0] rounded-xl p-4 sm:p-5 border border-emerald-900/10 text-left">
          <div>
            <div className="text-xs text-slate-600">Jawaban Benar</div>
            <div className="font-mono-num text-xl font-bold text-emerald-950 mt-0.5">
              {result.correctCount}/{result.totalQuestions}
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-600">Ketepatan</div>
            <div className="font-mono-num text-xl font-bold text-emerald-950 mt-0.5">
              {accuracy}%
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-600">Beruntun Terbaik</div>
            <div className="font-mono-num text-xl font-bold text-emerald-950 mt-0.5">
              {result.maxStreak}x
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-600">Total Poin Didapat</div>
            <div className="font-mono-num text-xl font-bold text-amber-700 mt-0.5">
              +{totalWon}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          {hasNextStage && (
            <button
              type="button"
              onClick={onNextStage}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Lanjut Bab Berikutnya</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}

          <button
            type="button"
            onClick={onOpenRewards}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer whitespace-nowrap"
          >
            <Gift className="w-4 h-4" />
            <span>Tukar Hadiah</span>
          </button>

          <button
            type="button"
            onClick={onRetry}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 text-sm font-semibold rounded-xl transition-colors cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Ulangi Kuis</span>
          </button>

          <button
            type="button"
            onClick={onBackToMap}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-medium rounded-xl transition-colors cursor-pointer whitespace-nowrap"
          >
            <Map className="w-4 h-4" />
            <span>Peta Belajar</span>
          </button>
        </div>
      </div>

      {/* Expandable Pembahasan Soal */}
      <div className="bg-white rounded-2xl border border-emerald-950/10 shadow-sm overflow-hidden">
        <button
          type="button"
          onClick={() => setShowReview((prev) => !prev)}
          className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-slate-50 transition-colors cursor-pointer"
        >
          <div>
            <h2 className="font-display text-base font-bold text-emerald-950">
              Pembahasan Lengkap ({result.answersLog.length} Soal)
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Klik untuk melihat kunci jawaban dan penjelasan setiap soal.
            </p>
          </div>
          {showReview ? (
            <ChevronUp className="w-5 h-5 text-slate-500 shrink-0" />
          ) : (
            <ChevronDown className="w-5 h-5 text-slate-500 shrink-0" />
          )}
        </button>

        {showReview && (
          <div className="divide-y divide-slate-100 border-t border-slate-100">
            {result.answersLog.map((entry, idx) => (
              <div key={entry.question.id} className="p-5 sm:p-6 space-y-2">
                <div className="flex items-start justify-between gap-3">
                  <div className="text-sm font-semibold text-slate-900">
                    <span className="font-mono-num text-emerald-800 mr-1.5">{idx + 1}.</span>
                    {entry.question.prompt}
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-bold shrink-0 ${
                      entry.isCorrect ? 'text-emerald-700' : 'text-rose-700'
                    }`}
                  >
                    {entry.isCorrect ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Benar</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4" />
                        <span>Salah</span>
                      </>
                    )}
                  </span>
                </div>

                <div className="text-xs text-slate-600 space-y-1">
                  <div>
                    Jawabanmu:{' '}
                    <span className="font-semibold text-slate-800">
                      {entry.selectedIndex !== null
                        ? entry.question.options[entry.selectedIndex]
                        : 'Tidak terjawab (waktu habis)'}
                    </span>
                  </div>
                  {!entry.isCorrect && (
                    <div>
                      Kunci Jawaban:{' '}
                      <span className="font-semibold text-emerald-800">
                        {entry.question.options[entry.question.correctIndex]}
                      </span>
                    </div>
                  )}
                </div>

                <p className="text-xs text-slate-600 bg-slate-50 rounded-lg p-3 leading-relaxed">
                  {entry.question.explanation}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
