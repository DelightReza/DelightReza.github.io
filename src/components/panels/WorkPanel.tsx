import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import {
  nestedListVariants,
  nestedRowVariants,
  TACTILE_SPRING,
} from '../../constants/motion';
import { WORKS } from '../../data/portfolioData';
import { SlidePanelShell } from './SlidePanelShell';

interface WorkPanelProps {
  onClose: () => void;
}

export function WorkPanel({ onClose }: WorkPanelProps) {
  return (
    <SlidePanelShell
      title="Work"
      subtitle="Medicine, open-source Android builds, and community media initiatives."
      direction="right"
      onClose={onClose}
    >
      <motion.div
        variants={nestedListVariants}
        className="divide-y divide-white/10 border-t border-white/10"
      >
        {WORKS.map((item) => (
          <motion.article
            key={item.id}
            variants={nestedRowVariants}
            className="py-8 space-y-3.5"
          >
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-400 tabular-nums">
                <span className="text-[#FDA4AF]">{item.index}</span>
                <span aria-hidden="true">·</span>
                <span>{item.meta}</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                {item.title}
              </h2>
              <p className="text-sm font-medium text-slate-200">{item.subtitle}</p>
            </div>

            <p className="text-base leading-relaxed text-slate-300 max-w-2xl tracking-[0.01em]">
              {item.description}
            </p>

            {(item.href || item.secondaryHref) && (
              <div className="flex flex-wrap items-center gap-4 pt-2">
                {item.href && (
                  <motion.a
                    whileHover={{ y: -2, scale: 1.02 }}
                    whileTap={{ scale: 0.96 }}
                    transition={TACTILE_SPRING}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-[#080D18] transition-colors duration-150 hover:bg-[#F43F5E] hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F43F5E]"
                  >
                    <span>{item.ctaLabel}</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </motion.a>
                )}
                {item.secondaryHref && (
                  <motion.a
                    whileHover={{ y: -2, scale: 1.02 }}
                    whileTap={{ scale: 0.96 }}
                    transition={TACTILE_SPRING}
                    href={item.secondaryHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 rounded-full border border-white/25 bg-transparent px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:border-white hover:bg-white/10 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F43F5E]"
                  >
                    <span>{item.secondaryLabel}</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </motion.a>
                )}
              </div>
            )}
          </motion.article>
        ))}
      </motion.div>
    </SlidePanelShell>
  );
}
