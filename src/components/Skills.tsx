import { motion } from 'motion/react';
import { Section } from './Section';

const skills = [
  { name: 'Vector Illustration', level: 95 },
  { name: 'Logo Design', level: 90 },
  { name: 'Icon Design', level: 92 },
  { name: 'Branding', level: 85 },
  { name: 'Adobe Illustrator', level: 98 },
];

export function Skills() {
  return (
    <Section id="skills">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <div className="order-2 lg:order-1">
          <div className="flex flex-col gap-5">
            {skills.map((skill, index) => (
              <motion.div 
                key={skill.name}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-panel p-6 rounded-[24px] border-t-white/10 border-l-white/10 border-b-black/50 border-r-black/50 group"
              >
                <div className="flex justify-between items-center mb-4">
                  <h4 className="text-base font-medium text-white tracking-wide">{skill.name}</h4>
                  <span className="text-sm text-[var(--color-brand-purple-light)] font-mono font-medium opacity-80 group-hover:opacity-100 transition-opacity">
                    {skill.level}%
                  </span>
                </div>
                <div className="h-2 w-full bg-black/50 rounded-full overflow-hidden border border-white/5 shadow-inner">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: 0.2 + index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full bg-gradient-to-r from-[var(--color-brand-purple)] to-[var(--color-brand-purple-light)] rounded-full relative"
                  >
                    <div className="absolute top-0 right-0 bottom-0 w-8 bg-white/30 blur-[4px]" />
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        
        <div className="order-1 lg:order-2">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs md:text-sm font-medium tracking-[0.2em] text-[var(--color-brand-purple-light)] uppercase mb-4"
          >
            Expertise
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-display font-bold text-white mb-6 leading-[1.2] tracking-tight"
          >
            The tools and techniques behind the craft.
          </motion.h3>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 text-lg leading-relaxed mb-10 font-light"
          >
            My skill set is deeply rooted in vector-based design, allowing for pixel-perfect precision and infinite scalability. I continuously refine my techniques to deliver top-tier visual assets that meet modern industry standards.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="glass-panel p-8 md:p-10 rounded-[32px] border-l-[6px] border-l-[var(--color-brand-purple)] border-t-white/10 border-b-black/50 border-r-black/50 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-brand-purple)]/10 rounded-full blur-[40px] pointer-events-none" />
            <p className="text-gray-300 italic text-lg md:text-xl font-display font-light relative z-10 leading-relaxed">
              "Mastery is not just about knowing the tools; it's about translating vision into reality with precision and soul."
            </p>
          </motion.div>
        </div>
      </div>
    </Section>
  );
}
