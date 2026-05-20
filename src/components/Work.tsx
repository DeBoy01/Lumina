import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const projects = [
  {
    title: 'Apex Brand Identity',
    category: 'Brand & Identity',
    image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800',
    span: 'col-span-1 row-span-2',
    tags: ['Branding', 'Strategy'],
  },
  {
    title: 'Meridian Web Platform',
    category: 'Web Development',
    image: 'https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=800',
    span: 'col-span-1',
    tags: ['UI/UX', 'Development'],
  },
  {
    title: 'Aura E-Commerce',
    category: 'Digital Experience',
    image: 'https://images.pexels.com/photos/5632382/pexels-photo-5632382.jpeg?auto=compress&cs=tinysrgb&w=800',
    span: 'col-span-1',
    tags: ['E-Commerce', 'Design'],
  },
  {
    title: 'Skyline Campaign',
    category: 'Motion & Campaign',
    image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800',
    span: 'col-span-2',
    tags: ['Campaign', 'Motion'],
  },
  {
    title: 'Nucleus App Design',
    category: 'Product Design',
    image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800',
    span: 'col-span-1',
    tags: ['App Design', 'UX'],
  },
];

export default function Work() {
  return (
    <section id="work" className="py-32 bg-white dark:bg-[#0B0E23] relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-slate-200 dark:via-white/10 to-transparent" />

      <div className="container mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16"
        >
          <div>
            <span className="inline-block text-xs font-bold tracking-widest text-violet-primary uppercase mb-4">
              Selected Work
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white leading-tight">
              Icons We've
              <br />
              <span className="italic text-gradient">Built.</span>
            </h2>
          </div>
          <button className="flex-shrink-0 flex items-center gap-2 px-6 py-3.5 rounded-xl border border-slate-200 dark:border-white/15 text-slate-700 dark:text-slate-300 font-semibold hover:border-violet-primary/50 hover:text-violet-primary dark:hover:text-violet-light transition-all duration-200 self-start sm:self-auto">
            View All Work
            <ArrowUpRight size={16} />
          </button>
        </motion.div>

        {/* Gallery grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[280px]">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 }}
              className={`group relative rounded-2xl overflow-hidden cursor-pointer ${project.span}`}
            >
              {/* Image */}
              <img
                src={project.image}
                alt={project.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />

              {/* Content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  {/* Tags */}
                  <div className="flex gap-2 mb-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-75">
                    {project.tags.map((tag) => (
                      <span key={tag} className="px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-sm text-white text-xs font-medium border border-white/20">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <p className="text-white/60 text-xs font-semibold tracking-widest uppercase mb-1">
                    {project.category}
                  </p>
                  <div className="flex items-end justify-between">
                    <h3 className="font-serif text-white text-xl font-bold leading-tight">
                      {project.title}
                    </h3>
                    <span className="w-9 h-9 rounded-full bg-violet-primary flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0 flex-shrink-0 ml-3">
                      <ArrowUpRight size={16} className="text-white" />
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
