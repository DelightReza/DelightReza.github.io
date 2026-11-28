import { motion } from 'motion/react';
import { EASE_OUT_EXPO } from '../../constants/motion';
import { PROFILE } from '../../data/portfolioData';

export function FooterSignature() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.45, duration: 0.4, ease: EASE_OUT_EXPO }}
      className="fixed bottom-4 right-5 z-20 hidden sm:block text-right text-xs text-white/55"
    >
      <a
        href={PROFILE.githubPagesUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="transition-colors hover:text-[#F43F5E]"
      >
        {PROFILE.brand} · DelightReza.github.io
      </a>
    </motion.footer>
  );
}
