import { AnimatePresence } from 'motion/react';
import type { PanelId } from '../../types/portfolio';
import { AboutPanel } from './AboutPanel';
import { WorkPanel } from './WorkPanel';

interface OverlayPanelsProps {
  activePanel: PanelId;
  onClose: () => void;
}

export function OverlayPanels({ activePanel, onClose }: OverlayPanelsProps) {
  return (
    <AnimatePresence mode="wait">
      {activePanel === 'about' && <AboutPanel key="about-panel" onClose={onClose} />}
      {activePanel === 'work' && <WorkPanel key="work-panel" onClose={onClose} />}
    </AnimatePresence>
  );
}
