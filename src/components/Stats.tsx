import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useMotionValue, useTransform, animate } from 'framer-motion';
import { Users, Briefcase, Award, Clock } from 'lucide-react';

const stats = [
  { icon: Users, value: 150, suffix: '+', label: 'Happy Clients', description: 'Brands that trust us globally' },
  { icon: Briefcase, value: 320, suffix: '+', label: 'Projects Done', description: 'Delivered on time, on budget' },
  { icon: Award, value: 42, suffix: '', label: 'Awards Won', description: 'Industry recognition worldwide' },
  { icon: Clock, value: 12, suffix: 'yrs', label: 'Years Active', description: 'Crafting icons since 2012' },
];

function CountUp({ target, suffix, duration = 2 }: { target: number; suffix: string; duration?: number }) {
  const motionValue = useMotionValue(0);
  const rounded = useTransform(motionValue, (v) => Math.round(v));
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!inView) return;
    const controls = animate(motionValue, target, {
      duration,
      ease: [0.22, 1, 0.36, 1],
    });
    return controls.stop;
  }, [inView, target, duration, motionValue]);

  useEffect(() => {
    return rounded.on('change', (v) => setDisplay(v));
  }, [rounded]);

  return (
    <span ref={ref}>
      {display}{suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section id="stats" className="py-32 bg-slate-50 dark:bg-dark-surface relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-violet-primary/30 to-transparent" />

      {/* Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gradient-radial from-violet-primary/5 to-transparent blur-3xl" />
      </div>

      <div className="container mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-20"
        >
          <span className="inline-block text-xs font-bold tracking-widest text-violet-primary uppercase mb-4">
            By The Numbers
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white leading-tight">
            Proof in
            <span className="italic text-gradient"> Performance.</span>
          </h2>
        </motion.div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 }}
                className="relative group"
              >
                <div className="h-full bg-white dark:bg-dark-bg rounded-2xl p-8 border border-slate-200 dark:border-dark-border hover:border-violet-primary/40 dark:hover:border-violet-primary/30 transition-all duration-300 hover:shadow-xl hover:shadow-violet-primary/10 hover:-translate-y-1">
                  {/* Icon */}
                  <div className="w-12 h-12 rounded-xl bg-violet-primary/10 dark:bg-violet-primary/15 flex items-center justify-center mb-5 group-hover:bg-violet-primary/20 transition-colors duration-300">
                    <Icon size={22} className="text-violet-primary" strokeWidth={1.8} />
                  </div>

                  {/* Number */}
                  <div className="font-serif text-4xl sm:text-5xl font-black text-slate-900 dark:text-white mb-2 tabular-nums">
                    <CountUp target={stat.value} suffix={stat.suffix} duration={2 + i * 0.2} />
                  </div>

                  {/* Label */}
                  <p className="font-semibold text-slate-800 dark:text-slate-200 mb-1">
                    {stat.label}
                  </p>
                  <p className="text-sm text-slate-400 dark:text-slate-500">
                    {stat.description}
                  </p>

                  {/* Accent line */}
                  <div className="absolute bottom-0 left-6 right-6 h-0.5 bg-gradient-to-r from-violet-primary to-cyan-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Testimonial */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
          className="mt-16 max-w-3xl mx-auto text-center"
        >
          <div className="bg-white dark:bg-dark-bg rounded-2xl p-10 border border-slate-200 dark:border-dark-border relative">
            <div className="text-6xl font-serif text-violet-primary/20 leading-none mb-4 select-none">"</div>
            <p className="font-serif text-xl sm:text-2xl italic text-slate-700 dark:text-slate-200 leading-relaxed mb-6">
              Lumina didn't just build our brand — they built our future. The team's precision and vision
              transformed how the market sees us.
            </p>
            <div className="flex items-center justify-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-violet-primary to-cyan-400 flex items-center justify-center text-white font-bold text-lg">
                A
              </div>
              <div className="text-left">
                <p className="font-semibold text-slate-900 dark:text-white">Alexandra Chen</p>
                <p className="text-sm text-slate-400">CEO, Apex Industries</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
