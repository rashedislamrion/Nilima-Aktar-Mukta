/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Portfolio } from './components/Portfolio';
import { Skills } from './components/Skills';
import { Contact } from './components/Contact';
import { BackgroundGlow } from './components/BackgroundGlow';
import { Particles } from './components/Particles';
import { FloatingInstagram } from './components/FloatingInstagram';
import { SOCIAL_LINKS } from './config/socials';
import { Instagram, Facebook, Mail } from 'lucide-react';

export default function PublicLayout() {
  return (
    <div className="relative min-h-screen font-sans selection:bg-[var(--color-brand-purple)] selection:text-white">
      <BackgroundGlow />
      <Particles />
      <FloatingInstagram />
      <Navbar />
      
      <main className="relative z-10">
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <Skills />
        <Contact />
      </main>
      
      <footer className="relative z-10 py-10 border-t border-white/5 flex flex-col items-center justify-center gap-4">
        <p className="text-gray-400 text-base font-medium">
          Creating Visuals That Inspire, Connect, and Last.
        </p>
        <div className="flex gap-4">
          <a href={SOCIAL_LINKS.INSTAGRAM} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
            <Instagram className="w-5 h-5" />
          </a>
          <a href={SOCIAL_LINKS.FACEBOOK} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
            <Facebook className="w-5 h-5" />
          </a>
          <a href={`mailto:${SOCIAL_LINKS.EMAIL}`} className="text-gray-400 hover:text-white transition-colors">
            <Mail className="w-5 h-5" />
          </a>
        </div>
        <p className="text-gray-500 text-sm font-light">
          © {new Date().getFullYear()} Nilima Aktar Mukta. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

