import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-white dark:bg-[#0B0E23]"
    >
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-violet-primary/5 dark:bg-violet-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-cyan-400/5 dark:bg-cyan-400/8 rounded-full blur-3xl" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(124,58,237,1) 1px, transparent 1px), linear-gradient(90deg, rgba(124,58,237,1) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="container mx-auto px-6 lg:px-12 pt-36 pb-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-2xl"
          >
            <motion.div variants={itemVariants} className="mb-6">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium bg-violet-primary/10 text-violet-primary dark:text-violet-light border border-violet-primary/20">
                <span className="w-1.5 h-1.5 rounded-full bg-violet-primary animate-pulse" />
                Award-Winning Creative Studio
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="font-serif text-5xl sm:text-6xl lg:text-7xl font-black leading-[1.05] text-slate-900 dark:text-white mb-8"
            >
              We Build
              <br />
              <span className="italic text-gradient">Digital Icons.</span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-lg text-slate-500 dark:text-slate-400 leading-relaxed mb-10 max-w-lg"
            >
              Lumina is a precision-craft studio turning visionary brands into unforgettable digital experiences. From strategy to pixel-perfect code — we make icons.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4">
              <button className="group flex items-center gap-2.5 px-7 py-4 rounded-2xl bg-violet-primary text-white font-semibold text-base hover:bg-violet-dark transition-all duration-300 hover:shadow-xl hover:shadow-violet-primary/40 hover:-translate-y-1 animate-pulse-glow">
                Get in Touch
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-200" />
              </button>
              <button className="group flex items-center gap-3 px-6 py-4 rounded-2xl border border-slate-200 dark:border-white/15 text-slate-700 dark:text-slate-300 font-semibold text-base hover:border-violet-primary/50 hover:text-violet-primary dark:hover:text-violet-light transition-all duration-300">
                <span className="w-9 h-9 rounded-full bg-violet-primary/10 flex items-center justify-center group-hover:bg-violet-primary/20 transition-colors duration-200">
                  <Play size={14} className="text-violet-primary ml-0.5" fill="currentColor" />
                </span>
                Watch Reel
              </button>
            </motion.div>

            {/* Trusted by */}
            <motion.div variants={itemVariants} className="mt-12 pt-10 border-t border-slate-100 dark:border-white/10">
              <p className="text-xs font-semibold tracking-widest text-slate-400 dark:text-slate-500 uppercase mb-5">
                Trusted by leading brands
              </p>
              <div className="flex flex-wrap items-center gap-8">
                {['Apex', 'Meridian', 'Aura Co', 'Skyline', 'Nucleus'].map((brand) => (
                  <span key={brand} className="font-serif font-semibold text-slate-300 dark:text-slate-600 text-lg hover:text-violet-primary dark:hover:text-violet-light transition-colors duration-200 cursor-default select-none">
                    {brand}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right: 3D rotating abstract shape */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
            className="hidden lg:flex items-center justify-center relative"
          >
            <div className="relative w-[480px] h-[480px] animate-float">
              {/* Outer ring */}
              <div className="absolute inset-0 rounded-full border border-violet-primary/20 animate-spin-slow" />

              {/* Mid ring */}
              <div
                className="absolute inset-8 rounded-full border border-cyan-400/20 animate-spin-reverse"
                style={{ borderStyle: 'dashed' }}
              />

              {/* Inner orbit ring */}
              <div className="absolute inset-16 rounded-full border border-violet-primary/15 animate-spin-slow" style={{ animationDuration: '25s' }} />

              {/* Core glow */}
              <div className="absolute inset-[30%] rounded-full bg-gradient-to-br from-violet-primary/30 to-cyan-400/20 blur-2xl animate-pulse-glow" />

              {/* Core sphere */}
              <div className="absolute inset-[32%] rounded-full bg-gradient-to-br from-violet-primary to-cyan-400 shadow-2xl shadow-violet-primary/50" />

              {/* Orbiting dots */}
              {[0, 72, 144, 216, 288].map((deg, i) => (
                <div
                  key={i}
                  className="absolute w-3 h-3 rounded-full bg-violet-primary shadow-lg shadow-violet-primary/60"
                  style={{
                    top: '50%',
                    left: '50%',
                    transform: `rotate(${deg}deg) translateX(180px) translateY(-50%)`,
                    animation: `spin-slow ${20 + i * 2}s linear infinite`,
                  }}
                />
              ))}

              {/* Corner accent dots */}
              {[
                { top: '8%', left: '50%', size: 8, opacity: 0.6 },
                { top: '50%', left: '92%', size: 6, opacity: 0.4 },
                { top: '92%', left: '50%', size: 8, opacity: 0.6 },
                { top: '50%', left: '8%', size: 6, opacity: 0.4 },
              ].map((dot, i) => (
                <div
                  key={i}
                  className="absolute rounded-full bg-cyan-400"
                  style={{
                    top: dot.top,
                    left: dot.left,
                    width: dot.size,
                    height: dot.size,
                    opacity: dot.opacity,
                    transform: 'translate(-50%, -50%)',
                  }}
                />
              ))}

              {/* Floating geometric accents */}
              <div className="absolute -top-4 -right-4 w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-primary/20 to-transparent border border-violet-primary/30 rotate-12 backdrop-blur-sm" />
              <div className="absolute -bottom-6 -left-6 w-20 h-20 rounded-2xl bg-gradient-to-br from-cyan-400/15 to-transparent border border-cyan-400/25 -rotate-12 backdrop-blur-sm" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs tracking-widest text-slate-400 dark:text-slate-600 uppercase font-medium">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-violet-primary/60 to-transparent" />
      </motion.div>
    </section>
  );
}
