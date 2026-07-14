import { motion } from 'motion/react';
import { Section } from './Section';
import { PenTool, Hexagon, Component, Sparkles } from 'lucide-react';

const services = [
  {
    icon: <PenTool className="w-8 h-8 text-white" strokeWidth={1.5} />,
    title: 'Custom Illustration',
    description: 'Bespoke, handcrafted illustrations tailored to tell your unique brand story.',
  },
  {
    icon: <Hexagon className="w-8 h-8 text-white" strokeWidth={1.5} />,
    title: 'Logo Design',
    description: 'Minimal, memorable, and timeless logos that form the solid foundation of your brand.',
  },
  {
    icon: <Component className="w-8 h-8 text-white" strokeWidth={1.5} />,
    title: 'Vector Icon Design',
    description: 'Crisp, scalable, and cohesive icon sets designed specifically for digital and print.',
  },
  {
    icon: <Sparkles className="w-8 h-8 text-white" strokeWidth={1.5} />,
    title: 'Brand Identity Design',
    description: 'Comprehensive visual systems including typography, color palettes, and robust brand guidelines.',
  },
];

export function Services() {
  return (
    <Section id="services">
      <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xs md:text-sm font-medium tracking-[0.2em] text-[var(--color-brand-purple-light)] uppercase mb-4"
        >
          Services
        </motion.h2>
        <motion.h3 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl md:text-5xl font-display font-bold text-white mb-6 tracking-tight"
        >
          What I Can Do For You
        </motion.h3>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-gray-400 text-lg font-light"
        >
          Transforming concepts into compelling visual realities through specialized design disciplines.
        </motion.p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        {services.map((service, index) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="glass-panel p-8 md:p-10 rounded-[32px] group transition-all duration-500 hover:-translate-y-2 relative overflow-hidden border-t-white/10 border-l-white/10 border-b-black/50 border-r-black/50"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-brand-purple-light)]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:border-[var(--color-brand-purple-light)]/50 transition-all duration-500 relative z-10 shadow-lg">
              {service.icon}
            </div>
            
            <h4 className="text-2xl font-display font-semibold text-white mb-4 relative z-10 tracking-tight group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-300 transition-all duration-300">
              {service.title}
            </h4>
            
            <p className="text-gray-400 leading-relaxed font-light relative z-10">
              {service.description}
            </p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
