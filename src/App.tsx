import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { StageBackdrop } from './components/background/StageBackdrop';
import { FooterSignature } from './components/home/FooterSignature';
import { HeroStage } from './components/home/HeroStage';
import { WelcomeWishModal } from './components/home/WelcomeWishModal';
import { EdgeTriggers } from './components/navigation/EdgeTriggers';
import { OverlayPanels } from './components/panels/OverlayPanels';
import { useEscapeKey } from './hooks/useEscapeKey';
import type { PanelId } from './types/portfolio';

export default function App() {
  const [activePanel, setActivePanel] = useState<PanelId>(null);
  const [wishOpen, setWishOpen] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setWishOpen(true);
    }, 650);

    return () => window.clearTimeout(timer);
  }, []);

  const closeActiveOverlay = useCallback(() => {
    if (wishOpen) {
      setWishOpen(false);
      return;
    }
    setActivePanel(null);
  }, [wishOpen]);

  const handleSelectPanel = useCallback((panel: Exclude<PanelId, null>) => {
    setWishOpen(false);
    setActivePanel(panel);
  }, []);

  useEscapeKey(closeActiveOverlay, wishOpen || activePanel !== null);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative h-dvh min-h-screen w-screen overflow-hidden bg-[#07080A] text-white">
        <StageBackdrop />
        <EdgeTriggers activePanel={activePanel} onSelectPanel={handleSelectPanel} />
        <HeroStage activePanel={activePanel} onSelectPanel={handleSelectPanel} />
        <FooterSignature />
        <OverlayPanels activePanel={activePanel} onClose={() => setActivePanel(null)} />
        <WelcomeWishModal
          isOpen={wishOpen}
          onClose={() => setWishOpen(false)}
          onReopen={() => setWishOpen(true)}
        />
      </div>
    </MotionConfig>
  );
}
