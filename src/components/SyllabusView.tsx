import React from 'react';
import { ArrowLeft, CheckCircle2, Play } from 'lucide-react';
import { ChapterStage, StudentProgress } from '../types/game';
import { getQuestionsForStage } from '../data/aswajaCurriculum';

interface SyllabusViewProps {
  stages: ChapterStage[];
  progress: StudentProgress;
  onStartStage: (stageId: string) => void;
  onBack: () => void;
}

export const SyllabusView: React.FC<SyllabusViewProps> = ({
  stages,
  progress,
  onStartStage,
  onBack,
}) => {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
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
          Daftar Isi Modul Aswaja Kelas 5 SD
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Semua pertanyaan di dalam game ini disusun lengkap mengikuti urutan bab dan sub-bab pada Daftar Isi berikut.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Structured Syllabus Coverage Table */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-emerald-950/10 p-6 shadow-sm space-y-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="font-display text-lg font-bold text-emerald-950">
              Cakupan Materi & Jumlah Soal
            </h2>
            <span className="text-xs font-mono-num font-semibold text-emerald-800">
              77 Soal Pilihan Ganda
            </span>
          </div>

          <div className="divide-y divide-slate-100">
            {stages.map((stage) => {
              const qCount = getQuestionsForStage(stage.id).length;
              const record = progress.stageRecords[stage.id];
              const isDone = (record?.stars ?? 0) > 0;

              return (
                <div key={stage.id} className="py-4 first:pt-0 last:pb-0 space-y-2">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <span className="font-semibold text-emerald-800">{stage.shortLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono-num">Hal. {stage.pageStart}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono-num">{qCount} Soal</span>
                        {isDone && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              Selesai ({record.bestAccuracy}%)
                            </span>
                          </>
                        )}
                      </div>
                      <h3 className="font-display text-base font-bold text-slate-900 mt-0.5">
                        {stage.title}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => onStartStage(stage.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Kuis</span>
                    </button>
                  </div>

                  <ul className="pl-4 space-y-1 text-xs text-slate-600">
                    {stage.subTopics.map((sub) => (
                      <li key={sub.code} className="flex items-center justify-between gap-2">
                        <span>
                          {sub.code}. {sub.title}
                        </span>
                        <span className="font-mono-num text-slate-400">hal. {sub.page}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>

        {/* Original Daftar Isi Photo Reference */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-emerald-950/10 p-6 shadow-sm space-y-4">
          <div>
            <h2 className="font-display text-base font-bold text-emerald-950">
              Lampiran Gambar Daftar Isi
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Sumber acuan penyusunan soal dari modul pembelajaran Aswaja.
            </p>
          </div>

          <div className="bg-slate-100 rounded-xl overflow-hidden border border-slate-200 flex items-center justify-center p-4 min-h-[280px]">
            <img
              src="/assets/aistudio/image_fc715f57.png"
              alt="Foto Daftar Isi Modul Aswaja Kelas 5 SD Bab 1 sampai Ulangan Akhir Semester"
              referrerPolicy="no-referrer"
              className="max-h-72 w-auto object-contain rounded -rotate-90"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
