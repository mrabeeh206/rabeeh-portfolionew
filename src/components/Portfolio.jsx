import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiOutlineArrowUpRight, HiOutlineEye } from 'react-icons/hi2'
import { categories, projects } from '../data/projects'
import ProjectModal from './ProjectModal'

export default function Portfolio() {
  const [active, setActive] = useState('All')
  const [selected, setSelected] = useState(null)

  const filtered =
    active === 'All' ? projects : projects.filter((p) => p.category === active)

  return (
    <section id="portfolio" className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto relative">
        {/* Ambient glow */}
        <motion.div
          aria-hidden="true"
          className="absolute -top-20 right-0 w-80 h-80 bg-rose/10 rounded-full blur-[120px] pointer-events-none"
          animate={{ opacity: [0.3, 0.55, 0.3] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        />

        <div className="text-center max-w-2xl mx-auto mb-12 relative">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="eyebrow mb-4 text-gradient-warm"
          >
            Selected Work
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display font-bold text-4xl sm:text-5xl"
          >
            A glimpse into my <span className="text-gradient">portfolio</span>
          </motion.h2>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-14">
          {categories.map((cat) => (
            <motion.button
              key={cat}
              data-hover
              onClick={() => setActive(cat)}
              whileHover={{ scale: 1.06, y: -2 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 400, damping: 15 }}
              className={`ripple-btn px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                active === cat
                  ? 'bg-warm-gradient bg-[length:200%_100%] animate-gradient-shift text-white shadow-glow'
                  : 'glass text-white/60 hover:text-white hover:bg-white/10'
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </div>

        {/* Masonry grid */}
        <motion.div layout className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => {
              const color = ['accent', 'violet', 'cyan', 'amber'][i % 4]
              return (
                <motion.div
                  layout
                  key={project.id}
                  initial={{ opacity: 0, y: 40, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5, delay: i * 0.06, type: 'spring', stiffness: 100 }}
                  whileHover={{ y: -6 }}
                  data-hover
                  onClick={() => setSelected(project)}
                  className="group relative break-inside-avoid rounded-2xl overflow-hidden gradient-border cursor-pointer"
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-base via-base/40 to-transparent opacity-70 group-hover:opacity-95 transition-opacity duration-500" />
                  <div
                    className={`absolute inset-0 bg-${color}/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-overlay`}
                  />

                  <div className="absolute inset-0 flex flex-col justify-end p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                    <span className={`text-${color} text-xs tracking-[0.25em] uppercase mb-2`}>
                      {project.category}
                    </span>
                    <h3 className="font-heading font-semibold text-xl mb-1">{project.title}</h3>
                    <p className="text-white/50 text-xs mb-4">{project.tech}</p>

                    <div className="flex gap-3">
                      <button
                        onClick={() => setSelected(project)}
                        className={`ripple-btn flex-1 flex items-center justify-center gap-2 rounded-full bg-${color} px-4 py-2.5 text-xs font-medium hover:opacity-90 transition-opacity`}
                      >
                        <HiOutlineEye /> View Project
                      </button>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="ripple-btn flex items-center justify-center gap-2 rounded-full glass px-4 py-2.5 text-xs font-medium hover:bg-white/10 transition-colors"
                        >
                          Live Demo <HiOutlineArrowUpRight />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
