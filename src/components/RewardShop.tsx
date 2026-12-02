import React, { useState } from 'react';
import {
  ArrowLeft,
  Award,
  Check,
  Gift,
  Printer,
  Sparkles,
  RotateCcw,
} from 'lucide-react';
import { MYSTERY_BOX_COST, MYSTERY_REWARDS, REWARD_ITEMS } from '../data/rewards';
import { ChapterStage, StudentProgress } from '../types/game';
import { RewardSvgIcon, MosqueDomeMark } from './SvgIllustrations';

interface RewardShopProps {
  progress: StudentProgress;
  stages: ChapterStage[];
  onBuyReward: (rewardId: string) => void;
  onEquipTitle: (title: string) => void;
  onOpenMysteryBox: () => { label: string; bonusPoints: number; message: string } | null;
  onResetProgress: () => void;
  onBack: () => void;
}

export const RewardShop: React.FC<RewardShopProps> = ({
  progress,
  stages,
  onBuyReward,
  onEquipTitle,
  onOpenMysteryBox,
  onResetProgress,
  onBack,
}) => {
  const [mysteryMessage, setMysteryMessage] = useState<string | null>(null);
  const [showCertificate, setShowCertificate] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const totalStars = stages.reduce(
    (sum, st) => sum + (progress.stageRecords[st.id]?.stars ?? 0),
    0
  );
  const uasRecord = progress.stageRecords['uas'];
  const certificateUnlocked = (uasRecord?.stars ?? 0) >= 1 || totalStars >= 9;

  const handleMysteryClick = () => {
    const res = onOpenMysteryBox();
    if (res) {
      setMysteryMessage(res.message);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Header Strip */}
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
            Toko Hadiah & Koleksi Lencana
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Tukarkan Poin Bintang hasil belajarmu dengan lencana keren, stiker tradisi Aswaja, gelar juara, atau Peti Kejutan!
          </p>
        </div>

        <div className="bg-white border border-emerald-950/10 rounded-2xl px-5 py-3 shadow-sm">
          <div className="text-xs text-slate-600">Saldo Poin Bintangmu</div>
          <div className="font-mono-num text-2xl font-extrabold text-amber-700">
            {progress.points} Poin
          </div>
        </div>
      </div>

      {/* Mystery Box & Digital Certificate Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Peti Kejutan Ilmu */}
        <section className="bg-[#FFFDF7] rounded-2xl border border-amber-300 p-6 shadow-sm flex flex-col justify-between space-y-4">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-xl bg-amber-100 flex items-center justify-center shrink-0">
              <Gift className="w-8 h-8 text-amber-700" />
            </div>
            <div className="space-y-1">
              <div className="text-xs font-semibold text-amber-800">
                Hadiah Kejutan · {MYSTERY_BOX_COST} Poin
              </div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                Peti Kejutan Ilmu Nusantara
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Buka peti kejutan berhadiah bonus poin antara +{Math.min(...MYSTERY_REWARDS.map((m) => m.bonusPoints))} hingga +{Math.max(...MYSTERY_REWARDS.map((m) => m.bonusPoints))} Poin Bintang!
              </p>
            </div>
          </div>

          {mysteryMessage && (
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3 text-sm font-medium text-emerald-950 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
              <span>{mysteryMessage}</span>
            </div>
          )}

          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleMysteryClick}
              disabled={progress.points < MYSTERY_BOX_COST}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-amber-600 hover:bg-amber-700 disabled:bg-slate-200 disabled:text-slate-500 text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              <Gift className="w-4 h-4" />
              <span>
                {progress.points >= MYSTERY_BOX_COST
                  ? `Buka Peti (${MYSTERY_BOX_COST} Poin)`
                  : `Butuh ${MYSTERY_BOX_COST - progress.points} Poin Lagi`}
              </span>
            </button>
          </div>
        </section>

        {/* Piagam Juara Semester */}
        <section className="bg-white rounded-2xl border border-emerald-950/10 p-6 shadow-sm flex flex-col justify-between space-y-4">
          <div className="flex items-start gap-4">
            <MosqueDomeMark className="w-14 h-14 shrink-0" />
            <div className="space-y-1">
              <div className="text-xs font-semibold text-emerald-800">
                Piagam Penghargaan Siswa
              </div>
              <h2 className="font-display text-lg font-bold text-emerald-950">
                Sertifikat Siap Ujian Semester Aswaja
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                {certificateUnlocked
                  ? 'Selamat! Piagam penghargaan bertuliskan namamu sudah terbuka dan bisa dilihat atau dicetak.'
                  : `Selesaikan Simulasi UAS atau kumpulkan minimal 9 Bintang Bab (saat ini ${totalStars}/9) untuk membuka piagam.`}
              </p>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setShowCertificate((v) => !v)}
              disabled={!certificateUnlocked}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 disabled:bg-slate-200 disabled:text-slate-500 text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              <Award className="w-4 h-4" />
              <span>{showCertificate ? 'Tutup Piagam' : 'Lihat Piagam Juara'}</span>
            </button>
          </div>
        </section>
      </div>

      {/* Expandable Printable Certificate */}
      {showCertificate && certificateUnlocked && (
        <section className="bg-[#FFFDF7] border-4 border-double border-emerald-800 rounded-2xl p-8 sm:p-10 text-center space-y-5 shadow-sm print:shadow-none">
          <div className="flex justify-center">
            <MosqueDomeMark className="w-16 h-16" />
          </div>
          <div className="space-y-1">
            <div className="text-xs font-semibold text-amber-800 tracking-wide">
              PIAGAM PENGHARGAAN BELAJAR
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-emerald-950">
              Sahabat Juara Aswaja Kelas 5 SD
            </h2>
          </div>

          <p className="text-sm text-slate-600">Diberikan dengan bangga kepada:</p>

          <div className="font-display text-2xl sm:text-3xl font-bold text-emerald-900 border-b-2 border-amber-400 inline-block px-8 pb-1">
            {progress.studentName}
          </div>

          <p className="text-sm text-slate-700 max-w-xl mx-auto leading-relaxed">
            Telah menyelesaikan latihan soal interaktif Mata Pelajaran Aswaja Kelas 5 SD secara menyeluruh dari Bab 1 hingga Bab 5 dengan perolehan{' '}
            <strong className="font-mono-num">{totalStars} Bintang</strong> dan total{' '}
            <strong className="font-mono-num">{progress.totalPointsEarned} Poin</strong>.
          </p>

          <div className="pt-2 flex justify-center print:hidden">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Cetak Piagam</span>
            </button>
          </div>
        </section>
      )}

      {/* Collectible Badges & Titles Grid */}
      <section className="space-y-4">
        <h2 className="font-display text-xl font-bold text-emerald-950">
          Katalog Lencana & Gelar Prestasi
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {REWARD_ITEMS.map((item) => {
            const isUnlocked = progress.unlockedRewardIds.includes(item.id);
            const isEquipped = item.titleGrant && progress.equippedTitle === item.titleGrant;
            const canAfford = progress.points >= item.cost;

            return (
              <article
                key={item.id}
                className={`bg-white rounded-2xl border p-6 shadow-sm flex flex-col justify-between space-y-5 ${
                  isUnlocked ? 'border-emerald-300 bg-emerald-50/20' : 'border-emerald-950/10'
                }`}
              >
                <div className="flex items-start gap-4">
                  <RewardSvgIcon iconKey={item.iconKey} className="w-14 h-14 shrink-0" />
                  <div className="space-y-1 min-w-0">
                    <div className="text-xs font-medium text-emerald-800">
                      {item.category === 'TITLE' ? 'Gelar Profil' : 'Lencana Koleksi'}
                      <span aria-hidden="true"> · </span>
                      <span className="font-mono-num font-bold text-amber-700">
                        {item.cost} Poin
                      </span>
                    </div>
                    <h3 className="font-display text-base font-bold text-slate-900 leading-snug">
                      {item.name}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                  {isUnlocked ? (
                    item.titleGrant ? (
                      <button
                        type="button"
                        onClick={() => onEquipTitle(item.titleGrant!)}
                        disabled={Boolean(isEquipped)}
                        className={`w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-xl transition-colors cursor-pointer ${
                          isEquipped
                            ? 'bg-emerald-100 text-emerald-900 cursor-default'
                            : 'bg-emerald-700 hover:bg-emerald-800 text-white'
                        }`}
                      >
                        <Check className="w-4 h-4" />
                        <span>{isEquipped ? 'Gelar Sedang Dipakai' : 'Pasang Gelar Ini'}</span>
                      </button>
                    ) : (
                      <div className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-xl bg-emerald-100 text-emerald-900">
                        <Check className="w-4 h-4" />
                        <span>Sudah Dikoleksi</span>
                      </div>
                    )
                  ) : (
                    <button
                      type="button"
                      onClick={() => onBuyReward(item.id)}
                      disabled={!canAfford}
                      className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-xl bg-emerald-700 hover:bg-emerald-800 disabled:bg-slate-200 disabled:text-slate-500 text-white transition-colors cursor-pointer disabled:cursor-not-allowed"
                    >
                      <span>
                        {canAfford
                          ? `Tukar ${item.cost} Poin`
                          : `Kurang ${item.cost - progress.points} Poin`}
                      </span>
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Safe In-App Reset Progress */}
      <section className="pt-4 border-t border-emerald-950/10 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
        <span>Data poin dan hadiah tersimpan otomatis di peramban ini.</span>
        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-1.5 text-slate-600 hover:text-rose-700 font-medium cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Mulai Ulang Progres Siswa</span>
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <span className="text-rose-700 font-semibold">Yakin hapus poin & hadiah?</span>
            <button
              type="button"
              onClick={() => {
                onResetProgress();
                setConfirmReset(false);
                setMysteryMessage(null);
                setShowCertificate(false);
              }}
              className="px-3 py-1 bg-rose-600 text-white font-semibold rounded-lg hover:bg-rose-700 cursor-pointer"
            >
              Ya, Reset
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="px-3 py-1 bg-slate-200 text-slate-700 font-semibold rounded-lg hover:bg-slate-300 cursor-pointer"
            >
              Batal
            </button>
          </div>
        )}
      </section>
    </div>
  );
};
