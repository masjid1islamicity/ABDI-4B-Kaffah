import React from 'react';
import { PillarType } from '../types';
import { BookOpen, ShieldCheck, Users, ShoppingBag, HeartHandshake, MapPin, Sparkles, Bell } from 'lucide-react';

interface HeaderProps {
  activePillar: PillarType;
  setActivePillar: (pillar: PillarType) => void;
  selectedCity: string;
  setSelectedCity: (city: string) => void;
  onOpenInfaqModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activePillar,
  setActivePillar,
  selectedCity,
  setSelectedCity,
  onOpenInfaqModal
}) => {
  const cities = ["Jakarta Pusat", "Jakarta Selatan", "Bandung", "Surabaya", "Yogyakarta", "Medan", "Makassar"];

  return (
    <header className="sticky top-0 z-40 bg-emerald-950/95 backdrop-blur-md text-emerald-50 border-b border-emerald-800/60 shadow-xl">
      {/* Top Utility Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between text-xs border-b border-emerald-800/40 gap-2">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 font-medium">
            <Sparkles className="w-3 h-3 text-amber-400" /> ABDICity 4B Kaffah
          </span>
          <span className="hidden sm:inline text-emerald-300/80">
            Aplikasi Berjamaah Dakwah Islamicity • Berdakwah, Bersyariah, Berjamaah, Bermuamalah
          </span>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 text-emerald-200 bg-emerald-900/60 px-2.5 py-1 rounded-md border border-emerald-800">
            <MapPin className="w-3.5 h-3.5 text-emerald-400" />
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="bg-transparent text-emerald-100 font-medium cursor-pointer focus:outline-none"
            >
              {cities.map((city) => (
                <option key={city} value={city} className="bg-emerald-900 text-emerald-100">
                  {city}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={onOpenInfaqModal}
            className="flex items-center gap-1.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-emerald-950 font-bold px-3 py-1 rounded-md shadow-md transition-all transform active:scale-95"
          >
            <HeartHandshake className="w-3.5 h-3.5" />
            <span>Infaq & Sedekah</span>
          </button>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Logo Branding */}
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-emerald-400 via-teal-500 to-emerald-700 flex items-center justify-center shadow-lg shadow-emerald-900/50 border border-emerald-300/30">
            <span className="font-serif font-black text-2xl text-emerald-950 tracking-tighter">4B</span>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h1 className="text-xl font-bold tracking-tight text-white font-serif">
                ABDICity<span className="text-amber-400 font-sans text-sm font-semibold ml-1">.cloud</span>
              </h1>
            </div>
            <p className="text-xs text-emerald-300/90 font-medium">
              Platform Dakwah & Ekosistem Syariah Kaffah
            </p>
          </div>
        </div>

        {/* 4B Pillar Tabs */}
        <nav className="flex items-center gap-1.5 bg-emerald-900/80 p-1.5 rounded-xl border border-emerald-800 shadow-inner w-full md:w-auto overflow-x-auto scrollbar-none">
          <button
            onClick={() => setActivePillar('berdakwah')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
              activePillar === 'berdakwah'
                ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg shadow-emerald-950/60'
                : 'text-emerald-200 hover:text-white hover:bg-emerald-800/60'
            }`}
          >
            <BookOpen className="w-4 h-4 text-emerald-300" />
            <span>1. Berdakwah</span>
          </button>

          <button
            onClick={() => setActivePillar('bersyariah')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
              activePillar === 'bersyariah'
                ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg shadow-emerald-950/60'
                : 'text-emerald-200 hover:text-white hover:bg-emerald-800/60'
            }`}
          >
            <ShieldCheck className="w-4 h-4 text-emerald-300" />
            <span>2. Bersyariah</span>
          </button>

          <button
            onClick={() => setActivePillar('berjamaah')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
              activePillar === 'berjamaah'
                ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg shadow-emerald-950/60'
                : 'text-emerald-200 hover:text-white hover:bg-emerald-800/60'
            }`}
          >
            <Users className="w-4 h-4 text-emerald-300" />
            <span>3. Berjamaah</span>
          </button>

          <button
            onClick={() => setActivePillar('bermuamalah')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
              activePillar === 'bermuamalah'
                ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg shadow-emerald-950/60'
                : 'text-emerald-200 hover:text-white hover:bg-emerald-800/60'
            }`}
          >
            <ShoppingBag className="w-4 h-4 text-emerald-300" />
            <span>4. Bermuamalah</span>
          </button>
        </nav>
      </div>
    </header>
  );
};
