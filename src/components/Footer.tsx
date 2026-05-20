import { motion } from 'framer-motion';
import { ArrowUpRight, Twitter, Linkedin, Instagram, Github, Mail, MapPin, Phone } from 'lucide-react';
import Logo from './Logo';

const services = ['Brand Strategy', 'UI/UX Design', 'Web Development', 'Motion Design', 'SEO & Growth', 'Digital Campaigns'];
const company = ['About Us', 'Case Studies', 'Careers', 'Press Kit', 'Blog'];
const social = [
  { icon: Twitter, label: 'Twitter', href: '#' },
  { icon: Linkedin, label: 'LinkedIn', href: '#' },
  { icon: Instagram, label: 'Instagram', href: '#' },
  { icon: Github, label: 'GitHub', href: '#' },
];

export default function Footer() {
  return (
    <footer id="footer" className="bg-slate-900 dark:bg-[#060818] text-white relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-violet-primary/50 to-transparent" />

      {/* CTA band */}
      <div className="border-b border-white/10">
        <div className="container mx-auto px-6 lg:px-12 py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col lg:flex-row items-center justify-between gap-10"
          >
            <div>
              <span className="inline-block text-xs font-bold tracking-widest text-violet-light uppercase mb-4">
                Start a Project
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight">
                Ready to Build
                <br />
                <span className="italic text-gradient">Your Icon?</span>
              </h2>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 flex-shrink-0">
              <button className="group flex items-center gap-2.5 px-8 py-4 rounded-2xl bg-violet-primary text-white font-semibold text-base hover:bg-violet-light transition-all duration-300 hover:shadow-xl hover:shadow-violet-primary/40 hover:-translate-y-1">
                Let's Talk
                <ArrowUpRight size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
              </button>
              <button className="flex items-center gap-2.5 px-8 py-4 rounded-2xl border border-white/20 text-white font-semibold text-base hover:border-white/40 hover:bg-white/5 transition-all duration-300">
                <Mail size={18} />
                hello@lumina.studio
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Main footer */}
      <div className="container mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1"
          >
            <div className="mb-5">
              <Logo />
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6 max-w-xs">
              We design and build digital icons for brands that lead. Strategy, design, and code — all under one roof.
            </p>
            <div className="space-y-3 text-sm text-slate-400">
              <div className="flex items-center gap-2.5">
                <MapPin size={14} className="text-violet-light flex-shrink-0" />
                <span>San Francisco, CA · London, UK</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone size={14} className="text-violet-light flex-shrink-0" />
                <span>+1 (415) 555-0142</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail size={14} className="text-violet-light flex-shrink-0" />
                <span>hello@lumina.studio</span>
              </div>
            </div>
          </motion.div>

          {/* Services column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="font-semibold text-white mb-6 text-sm uppercase tracking-widest">Services</h4>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s}>
                  <button className="text-slate-400 hover:text-white text-sm transition-colors duration-200 text-left">
                    {s}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Company column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="font-semibold text-white mb-6 text-sm uppercase tracking-widest">Company</h4>
            <ul className="space-y-3">
              {company.map((c) => (
                <li key={c}>
                  <button className="text-slate-400 hover:text-white text-sm transition-colors duration-200 text-left">
                    {c}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Social / Newsletter column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="font-semibold text-white mb-6 text-sm uppercase tracking-widest">Follow</h4>
            <div className="flex flex-wrap gap-3 mb-8">
              {social.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-10 h-10 rounded-xl bg-white/8 border border-white/12 flex items-center justify-center text-slate-400 hover:text-white hover:bg-violet-primary hover:border-violet-primary transition-all duration-200"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>

            <div>
              <p className="text-sm text-slate-400 mb-3">Get insights & updates</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 min-w-0 px-4 py-2.5 rounded-xl bg-white/8 border border-white/12 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-violet-primary transition-colors duration-200"
                />
                <button className="px-4 py-2.5 rounded-xl bg-violet-primary text-white text-sm font-semibold hover:bg-violet-light transition-all duration-200 flex-shrink-0">
                  Go
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">
            &copy; 2026 Lumina Studio. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <button className="text-slate-500 hover:text-slate-300 text-sm transition-colors duration-200">Privacy Policy</button>
            <button className="text-slate-500 hover:text-slate-300 text-sm transition-colors duration-200">Terms of Use</button>
            <button className="text-slate-500 hover:text-slate-300 text-sm transition-colors duration-200">Cookies</button>
          </div>
        </div>
      </div>
    </footer>
  );
}
