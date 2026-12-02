import React from 'react';
import { ArrowLeft, Play, BookOpen } from 'lucide-react';
import { ChapterStage } from '../types/game';

interface StudyViewProps {
  stages: ChapterStage[];
  selectedStageId: string;
  onSelectStage: (stageId: string) => void;
  onStartQuiz: (stageId: string) => void;
  onBack: () => void;
}

export const StudyView: React.FC<StudyViewProps> = ({
  stages,
  selectedStageId,
  onSelectStage,
  onStartQuiz,
  onBack,
}) => {
  const activeStage = stages.find((s) => s.id === selectedStageId) ?? stages[0];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-emerald-900 cursor-pointer mb-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Peta Belajar</span>
          </button>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-emerald-950">
            Buku Saku Materi Aswaja Kelas 5
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Pelajari rangkuman penting setiap bab sebelum mengerjakan kuis agar mendapatkan 3 bintang!
          </p>
        </div>

        <button
          type="button"
          onClick={() => onStartQuiz(activeStage.id)}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer whitespace-nowrap"
        >
          <Play className="w-4 h-4 fill-current" />
          <span>Mulai Kuis {activeStage.shortLabel}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Chapter Selector */}
        <aside className="lg:col-span-4 bg-white rounded-2xl border border-emerald-950/10 p-3 shadow-sm space-y-1">
          {stages.map((st) => {
            const isActive = st.id === activeStage.id;
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => onSelectStage(st.id)}
                className={`w-full text-left px-4 py-3 rounded-xl transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                  isActive
                    ? 'bg-emerald-700 text-white'
                    : 'hover:bg-emerald-50 text-slate-700'
                }`}
              >
                <div className="min-w-0">
                  <div className={`text-xs font-semibold ${isActive ? 'text-emerald-100' : 'text-emerald-800'}`}>
                    {st.shortLabel} · Hal. {st.pageStart}
                  </div>
                  <div className="font-display text-sm font-bold truncate mt-0.5">
                    {st.title}
                  </div>
                </div>
                <BookOpen className={`w-4 h-4 shrink-0 ${isActive ? 'text-emerald-100' : 'text-slate-400'}`} />
              </button>
            );
          })}
        </aside>

        {/* Right Summary Content */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-emerald-950/10 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <div className="text-xs font-semibold text-emerald-800">
              {activeStage.shortLabel} · Halaman {activeStage.pageStart}
            </div>
            <h2 className="font-display text-2xl font-bold text-emerald-950 mt-1">
              {activeStage.title}
            </h2>
            <p className="text-sm text-slate-600 mt-1">{activeStage.subtitle}</p>
          </div>

          <div className="space-y-6">
            {activeStage.subTopics.map((sub) => (
              <section key={sub.code} className="space-y-3">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-lg font-bold text-emerald-900">
                    {sub.code}. {sub.title}
                  </h3>
                  <span className="text-xs text-slate-500 font-mono-num shrink-0">
                    Hal. {sub.page}
                  </span>
                </div>

                <ul className="space-y-2.5 bg-[#F6F9F7] rounded-xl p-4 sm:p-5 border border-emerald-950/5">
                  {sub.summaryPoints.map((pt, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed">
                      <span className="font-mono-num text-xs font-bold text-emerald-800 mt-0.5 shrink-0">
                        0{i + 1}.
                      </span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-100 flex justify-end">
            <button
              type="button"
              onClick={() => onStartQuiz(activeStage.id)}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Siap! Mulai Kuis {activeStage.shortLabel}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
