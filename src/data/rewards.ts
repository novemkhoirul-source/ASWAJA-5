import { RewardItem } from '../types/game';

export const REWARD_ITEMS: RewardItem[] = [
  {
    id: 'badge_bintang_santri',
    name: 'Lencana Bintang Santri',
    category: 'BADGE',
    cost: 120,
    description: 'Penghargaan awal bagi siswa kelas 5 yang rajin mempelajari paham Aswaja.',
    iconKey: 'star_crest',
  },
  {
    id: 'title_sahabat_ulama',
    name: 'Gelar: Sahabat Ulama',
    category: 'TITLE',
    cost: 180,
    description: 'Pasang gelar kehormatan ini di kartu profil belajarmu.',
    titleGrant: 'Sahabat Ulama',
    iconKey: 'scroll_title',
  },
  {
    id: 'badge_rebana_dibaan',
    name: 'Stiker Rebana Dibaan',
    category: 'BADGE',
    cost: 220,
    description: 'Koleksi stiker alat musik rebana yang mengiringi lantunan Maulid Ad-Diba’i.',
    iconKey: 'rebana',
  },
  {
    id: 'badge_peci_nusantara',
    name: 'Lencana Peci Kebangsaan',
    category: 'BADGE',
    cost: 280,
    description: 'Simbol semangat cinta tanah air seperti perjuangan K.H. Abdul Wahab Hasbullah.',
    iconKey: 'peci',
  },
  {
    id: 'title_penjaga_tradisi',
    name: 'Gelar: Penjaga Tradisi Baik',
    category: 'TITLE',
    cost: 320,
    description: 'Tunjukkan bahwa kamu bangga melestarikan dibaan, manaqib, pujian, dan wiridan.',
    titleGrant: 'Penjaga Tradisi Baik',
    iconKey: 'lantern',
  },
  {
    id: 'badge_tasbih_emerald',
    name: 'Stiker Tasbih 33 Mutiara',
    category: 'BADGE',
    cost: 360,
    description: 'Pengingat amalan dzikir Tasbih, Tahmid, dan Takbir setelah shalat fardhu.',
    iconKey: 'tasbih',
  },
  {
    id: 'badge_kitab_manaqib',
    name: 'Lencana Kitab Manaqib Emas',
    category: 'BADGE',
    cost: 450,
    description: 'Penghargaan untuk siswa yang meneladani kejujuran Syekh Abdul Qadir Al-Jailani.',
    iconKey: 'kitab',
  },
  {
    id: 'title_juara_aswaja',
    name: 'Gelar: Juara Aswaja Kelas 5',
    category: 'TITLE',
    cost: 600,
    description: 'Gelar tertinggi bagi siswa yang siap menghadapi Ulangan Akhir Semester.',
    titleGrant: 'Juara Aswaja Kelas 5',
    iconKey: 'crown_medal',
  },
  {
    id: 'badge_piala_madrasah',
    name: 'Piala Utama Bintang Sembilan',
    category: 'BADGE',
    cost: 800,
    description: 'Trofi bergengsi bukti penguasaan seluruh materi Bab 1 hingga Bab 5.',
    iconKey: 'trophy',
  },
];

export const MYSTERY_BOX_COST = 150;

export const MYSTERY_REWARDS = [
  {
    id: 'mystery_bonus_220',
    label: 'Kantong Poin Berkah (+220 Poin)',
    bonusPoints: 220,
    message: 'Selamat! Kamu mendapat tambahan +220 Poin Bintang!',
  },
  {
    id: 'mystery_bonus_300',
    label: 'Harta Karun Ilmu (+300 Poin)',
    bonusPoints: 300,
    message: 'Luar biasa! Kamu menemukan Harta Karun Ilmu senilai +300 Poin!',
  },
  {
    id: 'mystery_bonus_180',
    label: 'Hadiah Semangat Belajar (+180 Poin)',
    bonusPoints: 180,
    message: 'Hebat! Kamu mendapat bonus +180 Poin untuk ditukar hadiah lainnya!',
  },
];
