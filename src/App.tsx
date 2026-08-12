import React, { useState } from 'react';
import { PillarType } from './types';
import { Header } from './components/Header';
import { PrayerTimeBanner } from './components/PrayerTimeBanner';
import { PillarBerdakwah } from './components/PillarBerdakwah';
import { PillarBersyariah } from './components/PillarBersyariah';
import { PillarBerjamaah } from './components/PillarBerjamaah';
import { PillarBermuamalah } from './components/PillarBermuamalah';
import { InfaqModal } from './components/InfaqModal';
import { Footer } from './components/Footer';

export default function App() {
  const [activePillar, setActivePillar] = useState<PillarType>('berdakwah');
  const [selectedCity, setSelectedCity] = useState<string>('Jakarta Pusat');

  // Infaq Modal State
  const [isInfaqModalOpen, setIsInfaqModalOpen] = useState(false);
  const [infaqTitle, setInfaqTitle] = useState('Infaq & Sedekah Umum ABDICity');
  const [infaqAmount, setInfaqAmount] = useState(50000);

  const handleOpenInfaqModal = (title?: string, amount?: number) => {
    if (title) setInfaqTitle(title);
    if (amount) setInfaqAmount(amount);
    setIsInfaqModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col selection:bg-amber-400 selection:text-emerald-950">
      {/* Header Navbar */}
      <Header
        activePillar={activePillar}
        setActivePillar={setActivePillar}
        selectedCity={selectedCity}
        setSelectedCity={setSelectedCity}
        onOpenInfaqModal={() => handleOpenInfaqModal()}
      />

      {/* Real-time Prayer Times & Ayah Ticker Banner */}
      <PrayerTimeBanner selectedCity={selectedCity} />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 space-y-8">
        
        {/* Active 4B Pillar Content Component */}
        {activePillar === 'berdakwah' && <PillarBerdakwah />}
        
        {activePillar === 'bersyariah' && (
          <PillarBersyariah onOpenInfaqModal={handleOpenInfaqModal} />
        )}
        
        {activePillar === 'berjamaah' && (
          <PillarBerjamaah onOpenInfaqModal={handleOpenInfaqModal} />
        )}
        
        {activePillar === 'bermuamalah' && <PillarBermuamalah />}

      </main>

      {/* Footer */}
      <Footer />

      {/* Infaq & Zakat Transaction Modal */}
      <InfaqModal
        isOpen={isInfaqModalOpen}
        onClose={() => setIsInfaqModalOpen(false)}
        defaultTitle={infaqTitle}
        defaultAmount={infaqAmount}
      />
    </div>
  );
}
