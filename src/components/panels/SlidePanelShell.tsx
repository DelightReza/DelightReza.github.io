import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import {
  EASE_OUT_EXPO,
  panelContentVariants,
  panelItemVariants,
  TACTILE_SPRING,
  underlineRevealVariants,
} from '../../constants/motion';
import type { SlideDirection } from '../../types/portfolio';
import { PanelAmbientBackground } from '../background/PanelAmbientBackground';

interface SlidePanelShellProps {
  title: string;
  subtitle?: string;
  direction: SlideDirection;
  onClose: () => void;
  children: ReactNode;
}

export function SlidePanelShell({
  title,
  subtitle,
  direction,
  onClose,
  children,
}: SlidePanelShellProps) {
  const backButtonRef = useRef<HTMLButtonElement | null>(null);
  const offsetX = direction === 'left' ? '-100%' : '100%';
  const headingId = `${title.toLowerCase()}-panel-heading`;

  useEffect(() => {
    backButtonRef.current?.focus({ preventScroll: true });
  }, []);

  return (
    <motion.section
      role="dialog"
      aria-modal="true"
      aria-labelledby={headingId}
      initial={{ x: offsetX, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: offsetX, opacity: 0 }}
      transition={{ duration: 0.38, ease: EASE_OUT_EXPO }}
      className="panel-scroll fixed inset-0 z-40 overflow-y-auto overscroll-contain text-white"
    >
      <PanelAmbientBackground />

      <motion.div
        variants={panelContentVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto max-w-3xl px-6 sm:px-10 py-10 sm:py-14 space-y-12"
      >
        <motion.div
          variants={panelItemVariants}
          className="flex items-center justify-between border-b border-white/10 pb-5"
        >
          <motion.button
            ref={backButtonRef}
            type="button"
            whileHover={{ x: direction === 'left' ? -4 : 4 }}
            whileTap={{ scale: 0.95 }}
            transition={TACTILE_SPRING}
            onClick={onClose}
            aria-label={`Close ${title.toLowerCase()} panel`}
            className="inline-flex min-h-11 items-center gap-2 py-2 text-sm font-medium text-slate-300 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F43F5E]"
          >
            {direction === 'left' ? (
              <>
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>back</span>
              </>
            ) : (
              <>
                <span>back</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </motion.button>
        </motion.div>

        <motion.header variants={panelItemVariants} className="space-y-3">
          <div className="inline-flex flex-col">
            <h1
              id={headingId}
              className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white"
            >
              {title}
            </h1>
            <motion.span
              aria-hidden="true"
              variants={underlineRevealVariants}
              className="mt-2 h-[3px] w-full origin-left rounded-full bg-[#F43F5E]"
            />
          </div>
          {subtitle && (
            <p className="text-sm sm:text-base text-slate-300 pt-1">{subtitle}</p>
          )}
        </motion.header>

        {children}
      </motion.div>
    </motion.section>
  );
}
