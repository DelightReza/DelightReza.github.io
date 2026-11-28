import { motion } from 'motion/react';
import { EASE_OUT_EXPO } from '../../constants/motion';
import { PROFILE } from '../../data/portfolioData';
import { ParticleCanvas } from './ParticleCanvas';

export function StageBackdrop() {
  return (
    <>
      <motion.div
        aria-hidden="true"
        initial={{ scale: 1.06, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.9, ease: EASE_OUT_EXPO }}
        className="pointer-events-none fixed inset-0 z-0 bg-cover bg-center bg-no-repeat will-change-transform"
        style={{ backgroundImage: `url(${PROFILE.backdropImage})` }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-black/50"
      />
      <ParticleCanvas />
    </>
  );
}
