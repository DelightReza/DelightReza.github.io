import { motion } from 'motion/react';
import {
  heroContainerVariants,
  heroItemVariants,
  TACTILE_SPRING,
  underlineRevealVariants,
} from '../../constants/motion';
import { PROFILE } from '../../data/portfolioData';
import type { PanelId } from '../../types/portfolio';
import { SocialLinks } from '../navigation/SocialLinks';

interface HeroStageProps {
  activePanel: PanelId;
  onSelectPanel: (panel: Exclude<PanelId, null>) => void;
}

export function HeroStage({ activePanel, onSelectPanel }: HeroStageProps) {
  return (
    <main className="relative z-20 flex h-full w-full flex-col items-center justify-center px-6 text-center">
      <motion.div
        variants={heroContainerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-2xl space-y-5"
      >
        <div className="inline-flex flex-col items-center">
          <motion.h1
            variants={heroItemVariants}
            className="font-display text-[clamp(2.75rem,7vw,4.75rem)] font-bold leading-none tracking-tight text-[#F43F5E] text-balance"
          >
            {PROFILE.fullName}
          </motion.h1>
          <motion.span
            aria-hidden="true"
            variants={underlineRevealVariants}
            className="mt-3 h-[3px] w-full origin-center rounded-full bg-[#F43F5E]/50"
          />
        </div>

        <motion.h2
          variants={heroItemVariants}
          className="font-display text-xl sm:text-2xl font-medium tracking-tight text-white/90 pt-1"
        >
          {PROFILE.heroSubtitle}
        </motion.h2>

        <motion.nav
          variants={heroItemVariants}
          aria-label="Mobile sections"
          className="flex md:hidden flex-wrap items-center justify-center gap-6 pt-3 text-base font-medium text-white"
        >
          <motion.button
            type="button"
            aria-expanded={activePanel === 'about'}
            aria-haspopup="dialog"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.94 }}
            transition={TACTILE_SPRING}
            onClick={() => onSelectPanel('about')}
            className="inline-flex min-h-11 items-center px-3 underline underline-offset-4 decoration-white/50 hover:text-[#F43F5E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F43F5E]"
          >
            about
          </motion.button>
          <motion.button
            type="button"
            aria-expanded={activePanel === 'work'}
            aria-haspopup="dialog"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.94 }}
            transition={TACTILE_SPRING}
            onClick={() => onSelectPanel('work')}
            className="inline-flex min-h-11 items-center px-3 underline underline-offset-4 decoration-white/50 hover:text-[#F43F5E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F43F5E]"
          >
            work
          </motion.button>
        </motion.nav>

        <SocialLinks />
      </motion.div>
    </main>
  );
}
