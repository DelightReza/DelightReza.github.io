import { useEffect, useRef, useState } from 'react';
import { RefreshCw, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { EASE_OUT_EXPO, TACTILE_SPRING } from '../../constants/motion';
import {
  getTimeOfDayGreeting,
  pickFreshWishIndex,
  recordSeenWish,
  WISH_MESSAGES,
} from '../../data/wishesData';

interface WelcomeWishModalProps {
  isOpen: boolean;
  onClose: () => void;
  onReopen: () => void;
}

export function WelcomeWishModal({
  isOpen,
  onClose,
  onReopen,
}: WelcomeWishModalProps) {
  const [wishIndex, setWishIndex] = useState(() => pickFreshWishIndex());
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const greeting = getTimeOfDayGreeting();
  const currentWish = WISH_MESSAGES[wishIndex];

  useEffect(() => {
    if (isOpen) {
      closeButtonRef.current?.focus({ preventScroll: true });
    }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      recordSeenWish(currentWish.id);
    }
  }, [isOpen, currentWish.id]);

  const handleNextWish = () => {
    setWishIndex((prev) => pickFreshWishIndex(WISH_MESSAGES[prev]?.id));
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="wish-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
            onClick={onClose}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 px-5 backdrop-blur-xs"
          >
            <motion.div
              key="wish-card"
              role="dialog"
              aria-modal="true"
              aria-labelledby="welcome-wish-heading"
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.34, ease: EASE_OUT_EXPO }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-md overflow-hidden rounded-2xl border border-white/12 bg-gradient-to-br from-[#0B1221]/95 via-[#09101D]/95 to-[#0E182D]/95 p-7 sm:p-8 text-white shadow-2xl backdrop-blur-xl"
            >
              {/* Top Row: Time-of-day greeting & Close icon */}
              <div className="flex items-center justify-between gap-4">
                <p
                  id="welcome-wish-heading"
                  className="font-mono text-xs text-[#FDA4AF] tracking-wide"
                >
                  {greeting}
                </p>

                <motion.button
                  ref={closeButtonRef}
                  type="button"
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.92 }}
                  transition={TACTILE_SPRING}
                  onClick={onClose}
                  aria-label="Close welcome message"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F43F5E]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </motion.button>
              </div>

              {/* Rotating Message & Attribution */}
              <div className="mt-5 min-h-[7rem] flex flex-col justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentWish.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                    className="space-y-4"
                  >
                    <p className="font-display text-xl sm:text-[22px] font-semibold leading-snug tracking-tight text-white text-balance">
                      &ldquo;{currentWish.text}&rdquo;
                    </p>
                    <p className="font-mono text-xs leading-relaxed text-slate-400">
                      — {currentWish.source}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Footer Actions */}
              <div className="mt-7 flex items-center justify-between gap-4 border-t border-white/10 pt-5">
                <motion.button
                  type="button"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.96 }}
                  transition={TACTILE_SPRING}
                  onClick={handleNextWish}
                  className="inline-flex min-h-10 items-center gap-2 text-xs font-medium text-slate-300 transition-colors hover:text-white whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F43F5E]"
                >
                  <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Another message</span>
                </motion.button>

                <motion.button
                  type="button"
                  whileHover={{ y: -1, scale: 1.02 }}
                  whileTap={{ scale: 0.96 }}
                  transition={TACTILE_SPRING}
                  onClick={onClose}
                  className="inline-flex min-h-10 items-center justify-center rounded-full bg-white px-5 py-2 text-xs font-semibold text-[#080D18] transition-colors duration-150 hover:bg-[#F43F5E] hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F43F5E]"
                >
                  Close
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Subtle corner trigger to reopen messages anytime */}
      {!isOpen && (
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
          onClick={onReopen}
          className="fixed bottom-4 left-5 z-20 text-xs text-white/55 transition-colors hover:text-[#F43F5E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F43F5E]"
        >
          Wishes
        </motion.button>
      )}
    </>
  );
}
