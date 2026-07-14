import { motion } from 'motion/react';
import { Instagram } from 'lucide-react';
import { SOCIAL_LINKS } from '../config/socials';

export function FloatingInstagram() {
  return (
    <motion.a
      href={SOCIAL_LINKS.INSTAGRAM}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 1 }}
      className="fixed z-50 bottom-6 left-6 md:top-1/2 md:-translate-y-1/2 md:bottom-auto w-12 h-12 md:w-14 md:h-14 rounded-full glass-panel flex items-center justify-center group border border-[var(--color-brand-purple)]/30 hover:border-[var(--color-brand-purple-light)]/80 shadow-[0_0_15px_rgba(124,58,237,0.2)] hover:shadow-[0_0_25px_rgba(155,93,229,0.5)] transition-all duration-300 hover:scale-110"
      aria-label="Instagram"
    >
      <div className="absolute inset-0 rounded-full bg-[var(--color-brand-purple)]/10 group-hover:bg-[var(--color-brand-purple)]/20 transition-colors" />
      <Instagram className="w-5 h-5 md:w-6 md:h-6 text-white relative z-10" strokeWidth={1.5} />
    </motion.a>
  );
}
