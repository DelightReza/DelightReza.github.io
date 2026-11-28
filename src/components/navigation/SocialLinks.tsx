import { Github, Instagram, Send, Twitter } from 'lucide-react';
import { motion } from 'motion/react';
import {
  socialIconVariants,
  socialRowVariants,
  TACTILE_SPRING,
} from '../../constants/motion';
import { SOCIAL_LINKS } from '../../data/portfolioData';
import type { SocialPlatformId } from '../../types/portfolio';

function SocialIcon({ id }: { id: SocialPlatformId }) {
  switch (id) {
    case 'instagram':
      return <Instagram className="h-5 w-5" aria-hidden="true" />;
    case 'twitter':
      return <Twitter className="h-5 w-5" aria-hidden="true" />;
    case 'github':
      return <Github className="h-5 w-5" aria-hidden="true" />;
    case 'telegram':
      return <Send className="h-5 w-5" aria-hidden="true" />;
  }
}

export function SocialLinks() {
  return (
    <motion.div
      variants={socialRowVariants}
      className="flex items-center justify-center gap-6 pt-5"
    >
      {SOCIAL_LINKS.map((social) => (
        <motion.a
          key={social.id}
          variants={socialIconVariants}
          whileHover={{ y: -3, scale: 1.12 }}
          whileTap={{ scale: 0.92 }}
          transition={TACTILE_SPRING}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${social.platform}: ${social.handle}`}
          title={`${social.platform}: ${social.handle}`}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full text-white/90 transition-colors duration-150 hover:text-[#F43F5E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F43F5E]"
        >
          <SocialIcon id={social.id} />
        </motion.a>
      ))}
    </motion.div>
  );
}
