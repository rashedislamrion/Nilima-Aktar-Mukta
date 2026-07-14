import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import { useEffect, useState } from 'react';

export function BackgroundGlow() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const { scrollY } = useScroll();

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const smoothMouseX = useSpring(mousePosition.x * 50, { stiffness: 40, damping: 20 });
  const smoothMouseY = useSpring(mousePosition.y * 50, { stiffness: 40, damping: 20 });
  const scrollYTransform = useTransform(scrollY, [0, 1000], [0, 150]);
  const smoothScrollY = useSpring(scrollYTransform, { stiffness: 40, damping: 20 });

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      <motion.div 
        style={{ x: smoothMouseX, y: smoothScrollY }}
        className="absolute inset-0 w-full h-full"
      >
        <motion.div
          animate={{
            x: [0, 50, -30, 0],
            y: [0, -40, 50, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-[var(--color-brand-purple)] opacity-[0.12] blur-[120px]"
        />
      </motion.div>
      <motion.div 
        style={{ x: smoothMouseX, y: smoothScrollY }}
        className="absolute inset-0 w-full h-full"
      >
        <motion.div
          animate={{
            x: [0, -60, 40, 0],
            y: [0, 60, -30, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-[var(--color-brand-purple-light)] opacity-[0.08] blur-[150px]"
        />
      </motion.div>
      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.03, 0.08, 0.03],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-[40%] left-[40%] w-[40vw] h-[40vw] rounded-full bg-[var(--color-brand-purple-dark)] blur-[100px]"
      />
    </div>
  );
}
