import React, { useState } from 'react';
import {
  BookOpen,
  Gift,
  Play,
  Star,
  Volume2,
  VolumeX,
  Clock,
  Pencil,
  Check,
  Award,
} from 'lucide-react';
import { ChapterStage, StudentProgress } from '../types/game';
import { getQuestionsForStage } from '../data/aswajaCurriculum';
import { MosqueDomeMark } from './SvgIllustrations';

interface ChapterMapProps {
  stages: ChapterStage[];
  progress: StudentProgress;
  onStartStage: (stageId: string) => void;
  onOpenStudy: (stageId: string) => void;
  onOpenRewards: () => void;
  onUpdateName: (name: string) => void;
  onToggleSound: () => void;
  onToggleTimer: () => void;
}

export const ChapterMap: React.FC<ChapterMapProps> = ({
  stages,
  progress,
  onStartStage,
  onOpenStudy,
  onOpenRewards,
  onUpdateName,
  onToggleSound,
  onToggleTimer,
}) => {
  const [editingName, setEditingName] = useState(false);
  const [draftName, setDraftName] = useState(progress.studentName);

  const totalStarsEarned = stages.reduce(
    (sum, st) => sum + (progress.stageRecords[st.id]?.stars ?? 0),
    0
  );
  const maxStars = stages.length * 3;
  const completedStages = stages.filter((st) => (progress.stageRecords[st.id]?.stars ?? 0) > 0).length;

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draftName.trim();
    if (trimmed) {
      onUpdateName(trimmed);
    } else {
      setDraftName(progress.studentName);
    }
    setEditingName(false);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-10">
      {/* Hero Banner & Student Progress Strip */}
      <section className="bg-white rounded-2xl border border-emerald-950/10 p-6 sm:p-8 shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-3 text-xs font-medium text-emerald-800">
              <span>Mata Pelajaran Aswaja</span>
              <span aria-hidden="true">·</span>
              <span>Kelas 5 SD / MI</span>
              <span aria-hidden="true">·</span>
              <span>Persiapan Ujian Semester</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-emerald-950 [text-wrap:balance] leading-tight">
              Petualangan Kuis Aswaja dari Bab 1 hingga Ujian Akhir
            </h1>

            <p className="text-slate-600 text-base leading-relaxed max-w-2xl">
              Jawab soal pilihan ganda untuk setiap bab sesuai daftar isi modulmu. Kumpulkan poin bintang sebanyak-banyaknya dan tukarkan dengan lencana, gelar juara, serta piagam penghargaan!
            </p>

            {/* Game Controls & Preferences Toolbar */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onOpenRewards}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
              >
                <Gift className="w-4 h-4" />
                <span>Buka Toko Hadiah</span>
              </button>

              <button
                type="button"
                onClick={onToggleTimer}
                className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-xl border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  progress.timerEnabled
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Clock className="w-4 h-4" />
                <span>{progress.timerEnabled ? 'Mode Waktu: 30 Detik' : 'Mode Santai: Tanpa Timer'}</span>
              </button>

              <button
                type="button"
                onClick={onToggleSound}
                aria-label={progress.soundEnabled ? 'Matikan suara' : 'Nyalakan suara'}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {progress.soundEnabled ? (
                  <Volume2 className="w-4 h-4 text-emerald-700" />
                ) : (
                  <VolumeX className="w-4 h-4 text-slate-400" />
                )}
                <span>{progress.soundEnabled ? 'Suara Aktif' : 'Suara Mati'}</span>
              </button>
            </div>
          </div>

          {/* Student Profile Card */}
          <div className="lg:col-span-5 bg-[#ECF5F0] rounded-xl p-6 border border-emerald-900/10 space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3.5 min-w-0">
                <MosqueDomeMark className="w-12 h-12 shrink-0" />
                <div className="min-w-0">
                  {editingName ? (
                    <form onSubmit={handleSaveName} className="flex items-center gap-1.5">
                      <input
                        type="text"
                        value={draftName}
                        onChange={(e) => setDraftName(e.target.value)}
                        maxLength={28}
                        autoFocus
                        aria-label="Nama siswa"
                        className="w-40 px-2.5 py-1 text-sm font-semibold bg-white border border-emerald-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
                      />
                      <button
                        type="submit"
                        aria-label="Simpan nama"
                        className="p-1.5 bg-emerald-700 text-white rounded-lg hover:bg-emerald-800 cursor-pointer"
                      >
                        <Check className="w-4 h-4" />
                      </button>
                    </form>
                  ) : (
                    <div className="flex items-center gap-2">
                      <h2 className="font-display text-lg font-bold text-emerald-950 truncate">
                        {progress.studentName}
                      </h2>
                      <button
                        type="button"
                        onClick={() => {
                          setDraftName(progress.studentName);
                          setEditingName(true);
                        }}
                        aria-label="Ubah nama siswa"
                        className="p-1 text-emerald-800/70 hover:text-emerald-900 rounded cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                  <p className="text-sm font-medium text-emerald-800 flex items-center gap-1.5 mt-0.5">
                    <Award className="w-4 h-4 text-amber-600 shrink-0" />
                    <span className="truncate">{progress.equippedTitle}</span>
                  </p>
                </div>
              </div>
            </div>

            {/* 3 Tabular KPI Metrics */}
            <div className="grid grid-cols-3 gap-3 pt-2 border-t border-emerald-900/10">
              <div>
                <div className="text-xs text-slate-600">Poin Bintang</div>
                <div className="font-mono-num text-2xl font-bold text-amber-700 mt-0.5">
                  {progress.points}
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-600">Bintang Bab</div>
                <div className="font-mono-num text-2xl font-bold text-emerald-900 mt-0.5">
                  {totalStarsEarned}/{maxStars}
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-600">Tahap Selesai</div>
                <div className="font-mono-num text-2xl font-bold text-emerald-900 mt-0.5">
                  {completedStages}/{stages.length}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full Curriculum Stage Grid */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-2xl font-bold text-emerald-950">
              Peta Materi dan Evaluasi Semester
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Mencakup 100% materi mulai dari Bab 1 sampai Ulangan Akhir Semester. Klik &ldquo;Baca Materi&rdquo; sebelum kuis jika ingin mengulang catatan!
            </p>
          </div>
          <div className="text-xs font-medium text-slate-500 whitespace-nowrap">
            Total Bank Soal: <span className="font-mono-num font-bold text-emerald-800">77 Soal</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {stages.map((stage) => {
            const record = progress.stageRecords[stage.id];
            const questionCount = getQuestionsForStage(stage.id).length;
            const stars = record?.stars ?? 0;
            const isExam = stage.kind === 'UTS' || stage.kind === 'UAS';

            return (
              <article
                key={stage.id}
                className={`flex flex-col justify-between rounded-2xl p-6 border transition-transform duration-150 hover:-translate-y-0.5 ${
                  isExam
                    ? 'bg-[#FFFDF7] border-amber-300 shadow-sm'
                    : 'bg-white border-emerald-950/10 shadow-sm'
                }`}
              >
                <div className="space-y-3">
                  {/* Unboxed typographic metadata line */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="text-xs font-semibold text-emerald-800 flex items-center gap-1.5">
                      <span>{stage.shortLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>Hal. {stage.pageStart}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-num">{questionCount} Soal</span>
                    </div>

                    {/* Star display */}
                    <div className="flex items-center gap-0.5" aria-label={`Bintang diperoleh: ${stars} dari 3`}>
                      {[1, 2, 3].map((idx) => (
                        <Star
                          key={idx}
                          className={`w-4 h-4 ${
                            idx <= stars
                              ? 'fill-amber-400 text-amber-500'
                              : 'fill-slate-100 text-slate-300'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-display text-lg font-bold text-emerald-950 leading-snug">
                      {stage.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                      {stage.subtitle}
                    </p>
                  </div>

                  {/* Sub-topics inline list */}
                  <ul className="space-y-1 pt-1 text-xs text-slate-600">
                    {stage.subTopics.map((sub) => (
                      <li key={sub.code} className="truncate">
                        <span className="font-semibold text-emerald-800">{sub.code}.</span> {sub.title}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-5 mt-5 border-t border-slate-100 space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>
                      Hadiah: <strong className="font-mono-num text-amber-700">+{stage.pointsPerQuestion} poin/soal</strong>
                    </span>
                    {record ? (
                      <span className="font-mono-num font-semibold text-emerald-800">
                        Nilai Terbaik: {record.bestAccuracy}%
                      </span>
                    ) : (
                      <span>Belum dikerjakan</span>
                    )}
                  </div>

                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => onStartStage(stage.id)}
                      className={`flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-xl transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
                        isExam
                          ? 'bg-amber-600 hover:bg-amber-700 text-white focus-visible:ring-amber-600'
                          : 'bg-emerald-700 hover:bg-emerald-800 text-white focus-visible:ring-emerald-700'
                      }`}
                    >
                      <Play className="w-4 h-4 fill-current" />
                      <span>{record ? 'Main Lagi' : 'Mulai Kuis'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onOpenStudy(stage.id)}
                      className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-sm font-medium text-emerald-900 bg-emerald-50 hover:bg-emerald-100 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <BookOpen className="w-4 h-4" />
                      <span>Materi</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};
