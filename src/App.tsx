import { useCallback, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { StageBackdrop } from './components/background/StageBackdrop';
import { FooterSignature } from './components/home/FooterSignature';
import { HeroStage } from './components/home/HeroStage';
import { EdgeTriggers } from './components/navigation/EdgeTriggers';
import { OverlayPanels } from './components/panels/OverlayPanels';
import { useEscapeKey } from './hooks/useEscapeKey';
import type { PanelId } from './types/portfolio';

export default function App() {
  const [activePanel, setActivePanel] = useState<PanelId>(null);
  const closePanel = useCallback(() => setActivePanel(null), []);

  useEscapeKey(closePanel, activePanel !== null);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative h-dvh min-h-screen w-screen overflow-hidden bg-[#07080A] text-white">
        <StageBackdrop />
        <EdgeTriggers activePanel={activePanel} onSelectPanel={setActivePanel} />
        <HeroStage activePanel={activePanel} onSelectPanel={setActivePanel} />
        <FooterSignature />
        <OverlayPanels activePanel={activePanel} onClose={closePanel} />
      </div>
    </MotionConfig>
  );
}
