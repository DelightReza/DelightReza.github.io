import { motion } from 'motion/react';
import {
  nestedListVariants,
  nestedRowVariants,
  panelItemVariants,
  TACTILE_SPRING,
} from '../../constants/motion';
import {
  ABOUT_PARAGRAPHS,
  PROFILE,
  PROFILE_FACTS,
  SKILL_HIGHLIGHTS,
} from '../../data/portfolioData';
import { SlidePanelShell } from './SlidePanelShell';

interface AboutPanelProps {
  onClose: () => void;
}

export function AboutPanel({ onClose }: AboutPanelProps) {
  return (
    <SlidePanelShell title="About" direction="left" onClose={onClose}>
      <motion.div variants={nestedListVariants} className="space-y-6">
        <div className="space-y-4 text-base sm:text-[17px] leading-relaxed text-slate-200 tracking-[0.01em]">
          {ABOUT_PARAGRAPHS.map((paragraph, index) => (
            <motion.p key={index} variants={nestedRowVariants}>
              {paragraph}
            </motion.p>
          ))}
        </div>

        <motion.dl
          variants={nestedListVariants}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 border-y border-white/10 py-6"
        >
          {PROFILE_FACTS.map((fact) => (
            <motion.div
              key={fact.label}
              variants={nestedRowVariants}
              className="space-y-1"
            >
              <dt className="font-mono text-xs text-slate-400">{fact.label}</dt>
              <dd className="text-sm font-medium text-white leading-snug">{fact.value}</dd>
            </motion.div>
          ))}
        </motion.dl>
      </motion.div>

      <motion.div variants={panelItemVariants} className="space-y-6">
        <div className="space-y-2">
          <div className="flex flex-wrap items-baseline gap-3">
            <h2 className="font-display text-xl sm:text-2xl font-semibold text-white">
              Skills
            </h2>
            <span className="font-mono text-sm text-[#FDA4AF]">{PROFILE.skillsMotto}</span>
          </div>
          <p className="text-sm sm:text-base leading-relaxed text-slate-300 max-w-2xl">
            {PROFILE.skillsIntro}
          </p>
        </div>

        <motion.div
          variants={nestedListVariants}
          className="divide-y divide-white/10 border-y border-white/10"
        >
          {SKILL_HIGHLIGHTS.map((item) => (
            <motion.div
              key={item.area}
              variants={nestedRowVariants}
              whileHover={{ x: 4 }}
              transition={TACTILE_SPRING}
              className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 py-4"
            >
              <span className="sm:col-span-5 font-display text-base font-semibold text-white">
                {item.area}
              </span>
              <span className="sm:col-span-7 text-sm leading-relaxed text-slate-300">
                {item.detail}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </SlidePanelShell>
  );
}
