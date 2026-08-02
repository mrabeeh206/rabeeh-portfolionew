import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiOutlineXMark, HiOutlineArrowUpRight } from 'react-icons/hi2'

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-start sm:items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} case study`}
          onClick={onClose}
        >
          <div className="absolute inset-0 bg-base/90 backdrop-blur-md" />

          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl my-8 rounded-3xl gradient-border-live glass overflow-hidden"
          >
            <motion.button
              data-hover
              onClick={onClose}
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Close case study"
              className="absolute top-4 right-4 z-10 flex items-center justify-center w-10 h-10 rounded-full bg-black/40 hover:bg-accent transition-colors"
            >
              <HiOutlineXMark className="text-xl" />
            </motion.button>

            <img
              src={project.image}
              alt={project.title}
              className="w-full h-56 sm:h-72 object-cover"
            />

            <div className="p-6 sm:p-10">
              <span className="text-gradient-warm text-xs tracking-[0.25em] uppercase font-semibold">
                {project.category}
              </span>
              <h3 className="font-display font-bold text-3xl sm:text-4xl mt-2 mb-1">
                {project.title}
              </h3>
              <p className="text-white/40 text-sm mb-8">{project.tech}</p>

              <div className="grid sm:grid-cols-2 gap-8">
                {[
                  { label: 'Overview', text: project.overview, color: 'accent' },
                  { label: 'Challenge', text: project.challenge, color: 'violet' },
                  { label: 'Process', text: project.process, color: 'cyan' },
                  { label: 'Solution', text: project.solution, color: 'amber' },
                ].map((block, i) => (
                  <motion.div
                    key={block.label}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + i * 0.08, duration: 0.4 }}
                  >
                    <h4 className={`text-xs tracking-[0.2em] uppercase text-${block.color} mb-2`}>
                      {block.label}
                    </h4>
                    <p className="text-white/70 text-sm leading-relaxed">{block.text}</p>
                  </motion.div>
                ))}
              </div>

              {project.liveUrl && (
                <motion.a
                  data-hover
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="ripple-btn shimmer inline-flex items-center gap-2 mt-10 rounded-full bg-warm-gradient bg-[length:200%_100%] animate-gradient-shift px-6 py-3 text-sm font-medium shadow-glow"
                >
                  Visit Live Site <HiOutlineArrowUpRight />
                </motion.a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
