export type PillarType = 'berdakwah' | 'bersyariah' | 'berjamaah' | 'bermuamalah';

export interface PrayerTime {
  name: string;
  time: string;
  isNext?: boolean;
  passed?: boolean;
}

export interface QuranSurah {
  number: number;
  name: string;
  latinName: string;
  translatedName: string;
  numberOfAyahs: number;
  revelationType: 'Meccan' | 'Medinan';
  sampleAyahArabic: string;
  sampleAyahLatin: string;
  sampleAyahTranslation: string;
}

export interface Mosque {
  id: string;
  name: string;
  address: string;
  city: string;
  lat: number;
  lng: number;
  distanceKm: number;
  image: string;
  capacity: number;
  facilities: string[];
  hasAmbulance: boolean;
  hasFreeJumatMeal: boolean;
  hasAirConditioning: boolean;
  qhatibJumatThisWeek: string;
  imajJumatThisWeek: string;
  cashBalance: number;
  activeCampaigns: number;
  contactPhone: string;
}

export interface UmkmBusiness {
  id: string;
  name: string;
  category: 'Kuliner Halal' | 'Fashion Muslim' | 'Jasa Syariah' | 'Produk Herbal' | 'Edukasi & Kitab' | 'Jasa Keuangan Syariah';
  ownerName: string;
  address: string;
  rating: number;
  reviewsCount: number;
  halalCertNumber?: string;
  isVerifiedSyariah: boolean;
  description: string;
  featuredProducts: {
    name: string;
    price: number;
    image: string;
  }[];
  contactWhatsapp: string;
  lookingForSyirkah: boolean;
  syirkahDetail?: string;
}

export interface CampaignWaqf {
  id: string;
  title: string;
  mosqueName: string;
  category: 'Renovasi Masjid' | 'Ambulans Gratis' | 'Beasiswa Santri' | 'Pengadaan Al-Qur\'an' | 'Makan Siang Berkah Jum\'at';
  targetAmount: number;
  collectedAmount: number;
  donorsCount: number;
  deadlineDays: number;
  imageUrl: string;
  description: string;
}

export interface KajianEvent {
  id: string;
  title: string;
  speaker: string;
  theme: string;
  mosqueName: string;
  date: string;
  time: string;
  isLiveStream: boolean;
  streamUrl?: string;
  attendeesCount: number;
}

export interface SyariahQuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface AIConsultMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
}

export interface DailyHadith {
  id: string;
  narrator: string;
  book: string;
  arabic: string;
  translation: string;
  explanation: string;
  category: string;
  grade?: string;
}
