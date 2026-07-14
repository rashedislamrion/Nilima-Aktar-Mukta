import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Section } from './Section';
import { Mail, MapPin, Instagram, Facebook, Send, Loader2, CheckCircle2 } from 'lucide-react';
import { SOCIAL_LINKS } from '../config/socials';

export function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');

    try {
      const res = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
        // Reset success state after a few seconds
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        setStatus('error');
        setErrorMsg(data.error || 'Failed to send message');
      }
    } catch (err) {
      setStatus('error');
      setErrorMsg('An error occurred. Please try again.');
    }
  };

  return (
    <Section id="contact" className="pb-32">
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="glass-panel rounded-[40px] md:rounded-[64px] p-8 md:p-16 relative overflow-hidden border-t-white/10 border-l-white/10 border-b-black/50 border-r-black/50 shadow-2xl"
      >
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-[50vw] h-[50vw] max-w-[500px] max-h-[500px] bg-[var(--color-brand-purple)] opacity-10 rounded-full blur-[100px] pointer-events-none translate-x-1/3 -translate-y-1/3" />
        <div className="absolute bottom-0 left-0 w-[40vw] h-[40vw] max-w-[400px] max-h-[400px] bg-[var(--color-brand-purple-light)] opacity-10 rounded-full blur-[80px] pointer-events-none -translate-x-1/3 translate-y-1/3" />
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 relative z-10">
          <div className="lg:col-span-5">
            <h2 className="text-xs md:text-sm font-medium tracking-[0.2em] text-[var(--color-brand-purple-light)] uppercase mb-4">
              Get In Touch
            </h2>
            <h3 className="text-3xl md:text-5xl font-display font-bold text-white mb-6 tracking-tight leading-[1.2]">
              Let's create something unique together.
            </h3>
            <p className="text-gray-300 text-lg leading-relaxed mb-10 font-light">
              Feel free to get in touch for your next creative project, collaboration, or just to say hello.
            </p>
            
            <div className="flex flex-col gap-6 mb-12">
              <a href={`mailto:${SOCIAL_LINKS.EMAIL}`} className="flex items-center gap-5 text-gray-300 hover:text-white transition-colors group">
                <div className="w-14 h-14 rounded-full glass-panel flex items-center justify-center group-hover:bg-white/10 transition-colors border border-white/10 shadow-lg">
                  <Mail className="w-6 h-6 text-white group-hover:scale-110 transition-transform" strokeWidth={1.5} />
                </div>
                <span className="text-lg font-medium">{SOCIAL_LINKS.EMAIL}</span>
              </a>
              <div className="flex items-center gap-5 text-gray-300">
                <div className="w-14 h-14 rounded-full glass-panel flex items-center justify-center border border-white/10 shadow-lg">
                  <MapPin className="w-6 h-6 text-white" strokeWidth={1.5} />
                </div>
                <span className="text-lg font-medium">Available Worldwide</span>
              </div>
            </div>
            
            <div className="flex gap-4">
              <a href={SOCIAL_LINKS.INSTAGRAM} target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full glass-panel flex items-center justify-center text-white hover:border-[var(--color-brand-purple-light)] hover:bg-white/10 transition-all duration-300 border border-white/10 shadow-lg hover:-translate-y-1">
                <Instagram className="w-5 h-5" strokeWidth={1.5} />
              </a>
              <a href={SOCIAL_LINKS.FACEBOOK} target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full glass-panel flex items-center justify-center text-white hover:border-[var(--color-brand-purple-light)] hover:bg-white/10 transition-all duration-300 border border-white/10 shadow-lg hover:-translate-y-1">
                <Facebook className="w-5 h-5" strokeWidth={1.5} />
              </a>
              <a href={`mailto:${SOCIAL_LINKS.EMAIL}`} className="w-12 h-12 rounded-full glass-panel flex items-center justify-center text-white hover:border-[var(--color-brand-purple-light)] hover:bg-white/10 transition-all duration-300 border border-white/10 shadow-lg hover:-translate-y-1">
                <Mail className="w-5 h-5" strokeWidth={1.5} />
              </a>
            </div>
          </div>
          
          <div className="lg:col-span-7">
            <form className="glass-panel p-8 md:p-12 rounded-[40px] flex flex-col gap-6 bg-black/40 border-t-white/10 border-l-white/10 border-b-black/50 border-r-black/50" onSubmit={handleSubmit}>
              {status === 'error' && (
                <div className="text-red-400 text-sm bg-red-900/20 py-3 px-4 rounded-xl border border-red-500/20 mb-2">
                  {errorMsg}
                </div>
              )}
              {status === 'success' && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-green-400 text-sm bg-green-900/20 py-3 px-4 rounded-xl border border-green-500/20 mb-2 flex items-center gap-2"
                >
                  <CheckCircle2 className="w-5 h-5" />
                  Message sent successfully! I'll get back to you soon.
                </motion.div>
              )}
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2.5">
                  <label htmlFor="name" className="text-sm font-medium text-gray-400 ml-2 tracking-wide">Name</label>
                  <input 
                    type="text" 
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4.5 text-white placeholder-gray-600 focus:outline-none focus:border-[var(--color-brand-purple-light)] focus:bg-white/10 transition-all duration-300 shadow-inner"
                    placeholder="John Doe"
                  />
                </div>
                <div className="flex flex-col gap-2.5">
                  <label htmlFor="email" className="text-sm font-medium text-gray-400 ml-2 tracking-wide">Email</label>
                  <input 
                    type="email" 
                    id="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4.5 text-white placeholder-gray-600 focus:outline-none focus:border-[var(--color-brand-purple-light)] focus:bg-white/10 transition-all duration-300 shadow-inner"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-2.5">
                <label htmlFor="message" className="text-sm font-medium text-gray-400 ml-2 tracking-wide">Message</label>
                <textarea 
                  id="message"
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4.5 text-white placeholder-gray-600 focus:outline-none focus:border-[var(--color-brand-purple-light)] focus:bg-white/10 transition-all duration-300 resize-none shadow-inner"
                  placeholder="Tell me about your project..."
                />
              </div>
              <button 
                type="submit"
                disabled={status === 'loading'}
                className="group relative w-full py-5 rounded-2xl bg-white text-black font-semibold overflow-hidden transition-transform active:scale-[0.98] flex items-center justify-center gap-2 mt-4 shadow-[0_0_20px_rgba(255,255,255,0.1)] disabled:opacity-70 disabled:cursor-not-allowed"
              >
                <span className="relative z-10 text-base">
                  {status === 'loading' ? 'Sending...' : status === 'error' ? 'Try Again' : 'Send Message'}
                </span>
                {status === 'loading' ? (
                  <Loader2 className="w-5 h-5 relative z-10 animate-spin" />
                ) : (
                  <Send className="w-5 h-5 relative z-10 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                )}
                <div className="absolute inset-0 bg-gradient-to-r from-white to-gray-300 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            </form>
          </div>
        </div>
      </motion.div>
    </Section>
  );
}
