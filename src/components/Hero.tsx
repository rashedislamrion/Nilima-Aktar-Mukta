import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import heroBg from '../assets/images/hero_bg_1783111566038.jpg';

export function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 300]);
  
  const [mousePosition, setMousePosition] = useState({ x: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 2,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const smoothMouseX = useSpring(mousePosition.x * 30, { stiffness: 40, damping: 20 });

  return (
    <section id="home" className="relative z-10 min-h-[100dvh] flex items-center pt-32 pb-12 overflow-hidden">
      <motion.div 
        style={{ y, x: smoothMouseX }}
        className="absolute inset-0 w-full h-full z-0 opacity-15 pointer-events-none mix-blend-overlay scale-110"
      >
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${heroBg})` }} />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[var(--color-bg-dark)]" />
      </motion.div>
      <div className="container mx-auto px-6 md:px-12 max-w-7xl relative z-10">
        <div className="max-w-4xl relative">
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-3 px-4 py-2 rounded-full glass-panel mb-8 border border-white/10"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-brand-purple-light)] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[var(--color-brand-purple)]"></span>
            </span>
            <span className="text-xs md:text-sm font-medium tracking-wide text-gray-300 uppercase">
              Available for freelance work
            </span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-5xl md:text-7xl lg:text-[5.5rem] font-display font-bold leading-[1.1] text-white tracking-tight mb-4"
          >
            Nilima Aktar Mukta<span className="text-[var(--color-brand-purple-light)]">.</span>
          </motion.h1>
          
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="text-2xl md:text-3xl lg:text-4xl font-display font-medium text-transparent bg-clip-text bg-gradient-to-r from-gray-300 to-gray-500 mb-8 tracking-tight"
          >
            Graphic Designer
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="text-lg md:text-xl text-gray-300 max-w-2xl mb-12 leading-relaxed font-light"
          >
            "Creating Visuals That Inspire, Connect, and Last."
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-5"
          >
            <a
              href="#portfolio"
              className="group relative px-8 py-4 rounded-full bg-white text-black font-semibold overflow-hidden transition-transform hover:scale-105 active:scale-[0.98] flex items-center gap-2 shadow-[0_0_20px_rgba(255,255,255,0.1)]"
            >
              <span className="relative z-10">View Portfolio</span>
              <ArrowRight className="w-5 h-5 relative z-10 transition-transform group-hover:translate-x-1" />
              <div className="absolute inset-0 bg-gradient-to-r from-white to-gray-200 opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
            
            <a
              href="#contact"
              className="group px-8 py-4 rounded-full text-white font-medium glass-panel hover:bg-white/10 hover:border-[var(--color-brand-purple-light)] transition-all duration-300 flex items-center gap-2"
            >
              Let's Talk
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
