import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Section } from './Section';
import { ArrowUpRight } from 'lucide-react';

import nexoroBrand from '../assets/images/portfolio/nexoro-brand.jpg';
import travenixBrand from '../assets/images/portfolio/travenix-brand.jpg';
import kinetronLogo from '../assets/images/portfolio/kinetron-logo.jpg';
import greenSwirlGLogo from '../assets/images/portfolio/green-swirl-g-logo.jpg';
import blueSwirlCLogo from '../assets/images/portfolio/blue-swirl-c-logo.jpg';
import donutPinkLogo from '../assets/images/portfolio/donut-pink-logo.jpg';
import abstractSpiralLogo from '../assets/images/portfolio/abstract-spiral-logo.jpg';
import tealAMarkLogo from '../assets/images/portfolio/teal-a-mark-logo.jpg';
import cookingWithIlmaSadia from '../assets/images/portfolio/cooking-with-ilma-sadia.jpg';
import iconStickerSet from '../assets/images/portfolio/icon-sticker-set.jpg';

const categories = ['All', 'Logo Design', 'Brand Identity', 'Illustration'];

interface Project {
  id: number;
  title: string;
  description: string;
  category: string;
  image: string;
  alt: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: 'Nexoro Brand Identity',
    description: 'Minimalist brand mark on premium black card mockup',
    category: 'Logo Design',
    image: nexoroBrand,
    alt: 'Nexoro brand mark displayed on a black card mockup showcasing minimalist logo design',
  },
  {
    id: 2,
    title: 'Travenix Brand Mark',
    description: 'Geometric brand mark for modern tech identity',
    category: 'Logo Design',
    image: travenixBrand,
    alt: 'Travenix geometric brand mark presented on a dark card mockup',
  },
  {
    id: 3,
    title: 'Kinetron Logo',
    description: 'Dynamic blue circular swirl logo mark',
    category: 'Logo Design',
    image: kinetronLogo,
    alt: 'Kinetron blue circular swirl logo mark representing motion and energy',
  },
  {
    id: 4,
    title: 'Green Swirl "G" Logo',
    description: 'Elegant green swirl monogram logo design',
    category: 'Logo Design',
    image: greenSwirlGLogo,
    alt: 'Green swirl letter G monogram logo mockup with fluid curves',
  },
  {
    id: 5,
    title: 'Blue Swirl "C" Logo',
    description: 'Fluid blue swirl monogram logo concept',
    category: 'Logo Design',
    image: blueSwirlCLogo,
    alt: 'Blue swirl letter C monogram logo mockup with flowing lines',
  },
  {
    id: 6,
    title: 'Donut Pink Logo',
    description: 'Playful donut-themed circular brand mark',
    category: 'Logo Design',
    image: donutPinkLogo,
    alt: 'Donut-shaped pink circular logo design with playful aesthetic',
  },
  {
    id: 7,
    title: 'Abstract Spiral Logo',
    description: 'Colorful abstract spiral logo composition',
    category: 'Logo Design',
    image: abstractSpiralLogo,
    alt: 'Colorful abstract spiral logo design with vibrant gradient colors',
  },
  {
    id: 8,
    title: 'Teal "A" Mark Logo',
    description: 'Modern teal letter mark logo design',
    category: 'Logo Design',
    image: tealAMarkLogo,
    alt: 'Teal letter A mark logo mockup with clean modern styling',
  },
  {
    id: 9,
    title: 'Cooking with Ilma Sadia',
    description: 'Complete brand identity for a cooking channel',
    category: 'Brand Identity',
    image: cookingWithIlmaSadia,
    alt: 'Cooking with Ilma Sadia brand identity mockup featuring logo and packaging design',
  },
  {
    id: 10,
    title: 'Icon & Sticker Collection',
    description: 'Custom icon and sticker illustration pack',
    category: 'Illustration',
    image: iconStickerSet,
    alt: 'Collection of custom designed icons and stickers in various styles and colors',
  },
];

export function Portfolio() {
  const [activeTab, setActiveTab] = useState('All');
  const [fetchedProjects, setFetchedProjects] = useState<Project[]>([]);
  const [useFallback, setUseFallback] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/projects')
      .then(res => {
        if (!res.ok) throw new Error('API Error');
        return res.json();
      })
      .then(data => {
        if (data.length > 0) {
          // ensure the API returns the correct keys, map if needed
          const mappedData = data.map((d: any) => ({
            id: d.id,
            title: d.title,
            description: d.title, // Use title as description for fetched projects if description doesn't exist
            category: d.category,
            image: d.image_url,
            alt: d.title,
          }));
          setFetchedProjects(mappedData);
        } else {
          setUseFallback(true);
        }
      })
      .catch((err) => {
        console.error('Failed to fetch projects from API:', err);
        setUseFallback(true);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const currentProjects = useFallback ? projects : fetchedProjects;

  const filteredProjects = activeTab === 'All'
    ? currentProjects
    : currentProjects.filter(p => p.category === activeTab);

  return (
    <Section id="portfolio">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16 md:mb-20">
        <div className="max-w-2xl">
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-xs md:text-sm font-medium tracking-[0.2em] text-[var(--color-brand-purple-light)] uppercase mb-4"
          >
            Selected Works
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-display font-bold text-white tracking-tight"
          >
            A glimpse into my creative journey.
          </motion.h3>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap gap-2 p-1.5 glass-panel rounded-full w-fit border-t-white/10 border-l-white/10 border-b-black/50 border-r-black/50"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                activeTab === cat
                  ? 'bg-white text-black shadow-lg'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>
      </div>

      <motion.div
        layout
        className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className="group cursor-pointer"
            >
              <div className="glass-panel p-3 md:p-4 rounded-[24px] md:rounded-[32px] transition-all duration-500 hover:border-[var(--color-brand-purple-light)] hover:bg-white/5 h-full flex flex-col border-t-white/10 border-l-white/10 border-b-black/50 border-r-black/50 shadow-xl hover:shadow-[0_8px_30px_rgba(155,93,229,0.15)]">
                <div className="w-full aspect-[4/3] rounded-[16px] md:rounded-[24px] mb-4 md:mb-6 relative overflow-hidden flex items-center justify-center border border-white/5">
                  <img
                    src={project.image}
                    alt={project.alt}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-110 z-10"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />

                  <div className="absolute top-3 right-3 md:top-4 md:right-4 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 border border-white/20 shadow-lg z-20">
                    <ArrowUpRight className="w-4 h-4 md:w-5 md:h-5 text-white" />
                  </div>
                </div>
                <div className="px-1 md:px-3 pb-1 md:pb-2 mt-auto">
                  <span className="text-[var(--color-brand-purple-light)] text-[10px] md:text-xs font-semibold uppercase tracking-widest mb-1 md:mb-2 block">
                    {project.category}
                  </span>
                  <h4 className="text-sm md:text-xl font-display font-semibold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-400 transition-colors tracking-tight leading-tight md:leading-normal">
                    {project.title}
                  </h4>
                  {project.description && (
                    <p className="text-[10px] md:text-sm text-gray-500 mt-0.5 md:mt-1 font-light leading-tight md:leading-relaxed line-clamp-2">
                      {project.description}
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </Section>
  );
}
