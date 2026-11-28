import { motion } from 'motion/react';
import { EASE_OUT_EXPO, TACTILE_SPRING } from '../../constants/motion';
import type { PanelId } from '../../types/portfolio';

interface EdgeTriggersProps {
  activePanel: PanelId;
  onSelectPanel: (panel: Exclude<PanelId, null>) => void;
}

const triggerButtonClass =
  'flex h-20 w-32 flex-col items-center justify-center rounded-b-full bg-transparent text-lg font-medium tracking-wide text-white/90 backdrop-blur-xs transition-colors duration-200 hover:bg-[#0B1221]/90 hover:text-[#F43F5E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F43F5E]';

export function EdgeTriggers({ activePanel, onSelectPanel }: EdgeTriggersProps) {
  return (
    <>
      <div className="hidden md:block fixed left-0 top-1/2 -translate-y-1/2 -translate-x-6 -rotate-90 z-30">
        <motion.button
          type="button"
          aria-expanded={activePanel === 'about'}
          aria-haspopup="dialog"
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ y: 4 }}
          whileTap={{ scale: 0.96 }}
          transition={{
            opacity: { delay: 0.35, duration: 0.4, ease: EASE_OUT_EXPO },
            y: TACTILE_SPRING,
            scale: TACTILE_SPRING,
          }}
          onClick={() => onSelectPanel('about')}
          className={triggerButtonClass}
        >
          about
        </motion.button>
      </div>

      <div className="hidden md:block fixed right-0 top-1/2 -translate-y-1/2 translate-x-6 rotate-90 z-30">
        <motion.button
          type="button"
          aria-expanded={activePanel === 'work'}
          aria-haspopup="dialog"
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ y: 4 }}
          whileTap={{ scale: 0.96 }}
          transition={{
            opacity: { delay: 0.35, duration: 0.4, ease: EASE_OUT_EXPO },
            y: TACTILE_SPRING,
            scale: TACTILE_SPRING,
          }}
          onClick={() => onSelectPanel('work')}
          className={triggerButtonClass}
        >
          work
        </motion.button>
      </div>
    </>
  );
}
