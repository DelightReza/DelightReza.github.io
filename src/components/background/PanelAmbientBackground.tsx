import { motion } from 'motion/react';
import { PROFILE } from '../../data/portfolioData';
import { ParticleCanvas } from './ParticleCanvas';

export function PanelAmbientBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
        style={{ backgroundImage: `url(${PROFILE.backdropImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-[#070C17]/92 via-[#09101E]/92 to-[#0D172B]/90 backdrop-blur-md" />

      <motion.div
        animate={{
          x: [0, 48, -24, 0],
          y: [0, -32, 24, 0],
          scale: [1, 1.08, 0.96, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -top-32 -left-24 h-96 w-96 rounded-full bg-[#1D4ED8]/15 blur-3xl"
      />
      <motion.div
        animate={{
          x: [0, -40, 30, 0],
          y: [0, 36, -24, 0],
          scale: [1, 0.94, 1.06, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -bottom-36 -right-24 h-[28rem] w-[28rem] rounded-full bg-[#F43F5E]/12 blur-3xl"
      />

      <ParticleCanvas className="pointer-events-none absolute inset-0 h-full w-full opacity-80" />
    </div>
  );
}
