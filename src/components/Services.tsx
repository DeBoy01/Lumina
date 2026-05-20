import { useRef, useState } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { Lightbulb, Palette, Code2, ArrowUpRight } from 'lucide-react';

const services = [
  {
    icon: Lightbulb,
    title: 'Strategy',
    subtitle: 'Vision & Direction',
    description:
      'We decode markets, dissect audiences, and map the shortest path from idea to impact. Every decision is backed by data, driven by instinct.',
    features: ['Brand Architecture', 'Market Research', 'Growth Roadmap', 'Competitive Analysis'],
    accentColor: '#F59E0B',
  },
  {
    icon: Palette,
    title: 'Design',
    subtitle: 'Craft & Aesthetics',
    description:
      'From identity systems to immersive interfaces, our design language commands attention and earns trust. Beautiful is the baseline.',
    features: ['UI/UX Design', 'Brand Identity', 'Motion Design', 'Design Systems'],
    accentColor: '#7C3AED',
    featured: true,
  },
  {
    icon: Code2,
    title: 'Code',
    subtitle: 'Engineering & Launch',
    description:
      'We architect and ship production-grade digital products — fast, scalable, and obsessively optimized. Performance is a feature.',
    features: ['Web Development', 'App Engineering', 'API Architecture', 'DevOps & Hosting'],
    accentColor: '#06B6D4',
  },
];

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
}

function TiltCard({ children, className = '' }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [spotlight, setSpotlight] = useState({ x: 0, y: 0, visible: false });

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-0.5, 0.5], [8, -8]);
  const rotateY = useTransform(x, [-0.5, 0.5], [-8, 8]);

  const springConfig = { stiffness: 200, damping: 20 };
  const springRotateX = useSpring(rotateX, springConfig);
  const springRotateY = useSpring(rotateY, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(px);
    y.set(py);
    setSpotlight({ x: e.clientX - rect.left, y: e.clientY - rect.top, visible: true });
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setSpotlight((s) => ({ ...s, visible: false }));
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX: springRotateX, rotateY: springRotateY, transformStyle: 'preserve-3d' }}
      className={`perspective relative ${className}`}
    >
      {spotlight.visible && (
        <div
          className="absolute inset-0 rounded-2xl pointer-events-none z-10"
          style={{
            background: `radial-gradient(350px circle at ${spotlight.x}px ${spotlight.y}px, rgba(124,58,237,0.12), transparent 70%)`,
          }}
        />
      )}
      {children}
    </motion.div>
  );
}

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

export default function Services() {
  return (
    <section id="services" className="py-32 bg-slate-50 dark:bg-[#0B0E23] relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-violet-primary/30 to-transparent" />
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-violet-primary/20 to-transparent" />

      <div className="container mx-auto px-6 lg:px-12">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-20"
        >
          <span className="inline-block text-xs font-bold tracking-widest text-violet-primary uppercase mb-4">
            What We Do
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white leading-tight">
            The Full Spectrum
            <br />
            <span className="italic text-gradient">of Excellence.</span>
          </h2>
          <p className="mt-6 max-w-xl mx-auto text-slate-500 dark:text-slate-400 text-lg leading-relaxed">
            Three disciplines. One integrated team. Infinite possibilities for your brand.
          </p>
        </motion.div>

        {/* Cards grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid md:grid-cols-3 gap-6"
        >
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <motion.div key={service.title} variants={cardVariants}>
                <TiltCard>
                  <div
                    className={`relative h-full rounded-2xl p-8 border transition-all duration-300 group cursor-pointer ${
                      service.featured
                        ? 'bg-violet-primary border-violet-primary shadow-2xl shadow-violet-primary/30'
                        : 'bg-white dark:bg-dark-surface border-slate-200 dark:border-dark-border hover:border-violet-primary/40 dark:hover:border-violet-primary/30 hover:shadow-xl hover:shadow-violet-primary/10'
                    }`}
                  >
                    {/* Icon */}
                    <div
                      className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110 ${
                        service.featured
                          ? 'bg-white/15'
                          : 'bg-slate-50 dark:bg-dark-muted'
                      }`}
                    >
                      <Icon
                        size={26}
                        style={{ color: service.featured ? '#fff' : service.accentColor }}
                        strokeWidth={1.8}
                      />
                    </div>

                    {/* Text */}
                    <div className="mb-6">
                      <p className={`text-xs font-bold tracking-widest uppercase mb-2 ${service.featured ? 'text-violet-200' : 'text-slate-400 dark:text-slate-500'}`}>
                        {service.subtitle}
                      </p>
                      <h3 className={`font-serif text-2xl font-black mb-3 ${service.featured ? 'text-white' : 'text-slate-900 dark:text-white'}`}>
                        {service.title}
                      </h3>
                      <p className={`text-sm leading-relaxed ${service.featured ? 'text-violet-100' : 'text-slate-500 dark:text-slate-400'}`}>
                        {service.description}
                      </p>
                    </div>

                    {/* Features list */}
                    <ul className="space-y-2 mb-8">
                      {service.features.map((f) => (
                        <li
                          key={f}
                          className={`flex items-center gap-2.5 text-sm font-medium ${service.featured ? 'text-violet-100' : 'text-slate-600 dark:text-slate-300'}`}
                        >
                          <span
                            className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                            style={{ background: service.featured ? 'rgba(255,255,255,0.6)' : service.accentColor }}
                          />
                          {f}
                        </li>
                      ))}
                    </ul>

                    {/* CTA */}
                    <button
                      className={`flex items-center gap-2 text-sm font-semibold group/btn transition-all duration-200 ${
                        service.featured
                          ? 'text-white hover:gap-3'
                          : 'text-violet-primary hover:gap-3'
                      }`}
                    >
                      Learn More
                      <ArrowUpRight size={16} className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform duration-200" />
                    </button>

                    {/* Featured badge */}
                    {service.featured && (
                      <div className="absolute top-5 right-5 px-2.5 py-1 rounded-full bg-white/20 text-white text-xs font-bold tracking-wide">
                        Popular
                      </div>
                    )}
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
