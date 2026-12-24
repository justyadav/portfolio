import { useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { type NavItem } from './config/portfolio';
import { usePortfolioTracking, useReducedMotion } from './hooks/usePortfolioState';
import { endAudio } from './utils/sound';
import { FloatingNavbar } from './components/layout/FloatingNavbar';
import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { FreeResourcesSection } from './components/sections/FreeResourcesSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { WorkMarqueeSection } from './components/sections/WorkMarqueeSection';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { PhilosophySection } from './components/sections/PhilosophySection';
import { ContactSection } from './components/sections/ContactSection';

export default function App() {
  const reducedMotion = useReducedMotion();
  const { activeSection } = usePortfolioTracking();

  const [soundEnabled, setSoundEnabled] = useState(false);

  const handleToggleSound = useCallback(() => {
    const next = endAudio.toggle();
    setSoundEnabled(next);
  }, []);

  const handleSlotSound = useCallback(() => {
    endAudio.playSlotClick();
  }, []);

  const handleNavigate = useCallback(
    (id: NavItem['id']) => {
      const target = document.getElementById(id);
      if (!target) return;

      endAudio.playTeleportChime();
      target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    },
    [reducedMotion],
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#f7f4ef] text-[#141320] relative overflow-x-clip">
        <FloatingNavbar
          activeSection={activeSection}
          onNavigate={handleNavigate}
          soundEnabled={soundEnabled}
          onToggleSound={handleToggleSound}
        />

        <main>
          <HeroSection reducedMotion={reducedMotion} onNavigate={handleNavigate} />
          <AboutSection onSlotSelect={handleSlotSound} />
          <FreeResourcesSection />
          <SkillsSection onSlotSelect={handleSlotSound} />
          <WorkMarqueeSection />
          <ExperienceSection onSelect={handleSlotSound} />
          <PhilosophySection />
        </main>

        <ContactSection onPortalInteract={handleSlotSound} />
      </div>
    </MotionConfig>
  );
}
