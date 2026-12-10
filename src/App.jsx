import React, { useState } from 'react';
import AmbientBackground from './components/AmbientBackground';
import WelcomeScreen from './components/WelcomeScreen';
import MemorySection from './components/MemorySection';
import SpecialSection from './components/SpecialSection';
import TimelineSection from './components/TimelineSection';
import LetterSection from './components/LetterSection';
import SleepCorner from './components/SleepCorner';
import PhoneCorner from './components/PhoneCorner';
import SeriesWorld from './components/SeriesWorld';
import PromisesSection from './components/PromisesSection';
import FinalSurprise from './components/FinalSurprise';

export default function App() {
  const [entered, setEntered] = useState(false);

  const handleOpenSurprise = () => {
    setEntered(true);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleRestart = () => {
    setEntered(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app-root">
      <AmbientBackground isRevealed={entered} />

      {!entered ? (
        <WelcomeScreen onOpen={handleOpenSurprise} />
      ) : (
        <main className="main-experience">
          <MemorySection />
          <SpecialSection />
          <TimelineSection />
          <LetterSection />
          <SleepCorner />
          <PhoneCorner />
          <SeriesWorld />
          <PromisesSection />
          <FinalSurprise onRestart={handleRestart} />
        </main>
      )}
    </div>
  );
}
