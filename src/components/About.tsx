import { motion } from 'motion/react';
import { Section } from './Section';
import aboutBg from '../assets/images/about_bg_1783111555613.jpg';

const keywords = [
  'Minimal', 'Modern', 'Creative', 'Clean', 'Professional', 'Brand-Focused'
];

export function About() {
  return (
    <Section id="about">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div className="lg:col-span-7">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-xs md:text-sm font-medium tracking-[0.2em] text-[var(--color-brand-purple-light)] uppercase mb-4"
          >
            About Me
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ease: [0.22, 1, 0.36, 1], duration: 0.8 }}
            className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-white mb-8 leading-[1.2] tracking-tight"
          >
            Crafting visual identities that leave a mark.
          </motion.h3>
          
          <div className="glass-panel p-8 md:p-10 rounded-[32px] relative overflow-hidden group border-t-white/10 border-l-white/10 border-b-black/50 border-r-black/50">
            <div className="absolute inset-0 opacity-10 bg-cover bg-center mix-blend-overlay pointer-events-none transition-transform duration-1000 group-hover:scale-105" style={{ backgroundImage: `url(${aboutBg})` }} />
            <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--color-brand-purple)] opacity-10 rounded-full blur-[60px] group-hover:opacity-20 transition-opacity duration-700" />
            <p className="text-gray-300 leading-relaxed text-lg relative z-10 font-light">
              Hi, I'm <strong className="text-white font-medium">Nilima Aktar Mukta</strong>, a passionate Graphic Designer specializing in Illustration, Logo Design, and Vector Icons. I create clean, modern, and meaningful visual designs that help ideas and brands stand out.
            </p>
            <p className="text-gray-300 leading-relaxed text-lg mt-6 relative z-10 font-light">
              I believe great design combines creativity, simplicity, and purpose. Every project I work on is crafted with attention to detail, originality, and a strong visual identity.
            </p>
          </div>
        </div>
        
        <div className="lg:col-span-5 flex flex-col gap-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-panel p-8 rounded-[32px] border-t-white/10 border-l-white/10 border-b-black/50 border-r-black/50"
          >
            <h4 className="text-xl font-display font-semibold text-white mb-6">Design Style</h4>
            <div className="flex flex-wrap gap-3">
              {keywords.map((keyword, index) => (
                <motion.span
                  key={keyword}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-gray-300 hover:text-white hover:border-[var(--color-brand-purple-light)] hover:bg-[var(--color-brand-purple)]/10 transition-all cursor-default"
                >
                  {keyword}
                </motion.span>
              ))}
            </div>
          </motion.div>
          
          <div className="grid grid-cols-2 gap-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="glass-panel p-8 rounded-[32px] flex flex-col items-center justify-center text-center border-t-white/10 border-l-white/10 border-b-black/50 border-r-black/50"
            >
              <span className="block text-4xl md:text-5xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-br from-white to-[var(--color-brand-purple-light)] mb-2">5+</span>
              <span className="text-xs md:text-sm text-gray-400 font-medium uppercase tracking-wider">Years Exp</span>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="glass-panel p-8 rounded-[32px] flex flex-col items-center justify-center text-center border-t-white/10 border-l-white/10 border-b-black/50 border-r-black/50"
            >
              <span className="block text-4xl md:text-5xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-br from-white to-[var(--color-brand-purple-light)] mb-2">100+</span>
              <span className="text-xs md:text-sm text-gray-400 font-medium uppercase tracking-wider">Projects</span>
            </motion.div>
          </div>
        </div>
      </div>
    </Section>
  );
}
