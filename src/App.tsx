import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { AboutSplit } from './components/AboutSplit';
import { EquipmentSection } from './components/EquipmentSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { LocationsSection } from './components/LocationsSection';
import { MarqueeStrip } from './components/MarqueeStrip';
import { MembershipReveal } from './components/MembershipReveal';
import { PassModal } from './components/PassModal';
import { PhotoGallery } from './components/PhotoGallery';
import { ScrollProgressBar } from './components/ScrollPrimitives';
import { StatsBand } from './components/StatsBand';
import type { BranchId, SavedPass } from './data/gymData';

const PASS_STORAGE_KEY = 'ironhouse_nagpur_pass_v1';

function loadSavedPass(): SavedPass | null {
  try {
    const raw = window.localStorage.getItem(PASS_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SavedPass;
    if (parsed && typeof parsed.code === 'string' && typeof parsed.branchId === 'string') {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export default function App() {
  const [selectedBranch, setSelectedBranch] = useState<BranchId>('bajaj');
  const [savedPass, setSavedPass] = useState<SavedPass | null>(null);
  const [passModalOpen, setPassModalOpen] = useState(false);

  useEffect(() => {
    setSavedPass(loadSavedPass());
  }, []);

  const handleSavePass = (pass: SavedPass) => {
    setSavedPass(pass);
    setSelectedBranch(pass.branchId);
    try {
      window.localStorage.setItem(PASS_STORAGE_KEY, JSON.stringify(pass));
    } catch {
      // ignore storage quota errors
    }
  };

  const handleResetPass = () => {
    setSavedPass(null);
    try {
      window.localStorage.removeItem(PASS_STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#0A0A0B] text-[#C7C7CF]">
        <ScrollProgressBar />
        <Header onOpenPassModal={() => setPassModalOpen(true)} />
        <main className="flex-1">
          <Hero onOpenPassModal={() => setPassModalOpen(true)} />
          <MarqueeStrip />
          <AboutSplit />
          <StatsBand />
          <EquipmentSection />
          <LocationsSection
            selectedBranch={selectedBranch}
            onSelectBranch={setSelectedBranch}
          />
          <PhotoGallery />
          <FaqSection />
          <MembershipReveal
            savedPass={savedPass}
            onOpenPassModal={() => setPassModalOpen(true)}
          />
        </main>
        <Footer />

        <PassModal
          open={passModalOpen}
          defaultBranch={selectedBranch}
          savedPass={savedPass}
          onClose={() => setPassModalOpen(false)}
          onSavePass={handleSavePass}
          onResetPass={handleResetPass}
        />
      </div>
    </MotionConfig>
  );
}
