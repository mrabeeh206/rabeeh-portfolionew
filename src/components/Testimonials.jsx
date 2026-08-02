import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { HiChevronLeft, HiChevronRight } from 'react-icons/hi2'
import { FaQuoteLeft } from 'react-icons/fa'
import { testimonials } from '../data/testimonials'

export default function Testimonials() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % testimonials.length)
    }, 5500)
    return () => clearInterval(timer)
  }, [])

  const next = () => setIndex((i) => (i + 1) % testimonials.length)
  const prev = () => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length)
  const t = testimonials[index]

  return (
    <section id="testimonials" className="relative py-32 px-6 overflow-hidden">
      <motion.div
        aria-hidden="true"
        className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[36rem] h-[36rem] bg-violet/10 rounded-full blur-[140px] pointer-events-none"
        animate={{ opacity: [0.3, 0.55, 0.3], scale: [1, 1.1, 1] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="max-w-4xl mx-auto text-center relative">
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="eyebrow mb-4 text-gradient-warm"
        >
          Testimonials
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="font-display font-bold text-4xl sm:text-5xl mb-16"
        >
          Trusted by <span className="text-gradient">ambitious brands</span>
        </motion.h2>

        <div className="relative h-[340px] sm:h-[280px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -30, scale: 0.96 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="glass-strong gradient-border-live rounded-3xl p-8 sm:p-12 absolute inset-0 flex flex-col items-center justify-center"
            >
              <motion.div
                animate={{ rotate: [0, -6, 6, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              >
                <FaQuoteLeft className="text-violet text-3xl mb-6 opacity-70" />
              </motion.div>
              <p className="text-white/80 text-base sm:text-lg leading-relaxed max-w-2xl mb-8">
                {t.text}
              </p>
              <motion.img
                src={t.avatar}
                alt={t.name}
                whileHover={{ scale: 1.1 }}
                className="w-14 h-14 rounded-full object-cover border-2 border-accent/50 mb-3 shadow-glow"
              />
              <p className="font-heading font-semibold">{t.name}</p>
              <p className="text-white/40 text-sm">{t.role}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-center gap-4 mt-10">
          <motion.button
            data-hover
            onClick={prev}
            whileHover={{ scale: 1.1, x: -2 }}
            whileTap={{ scale: 0.9 }}
            className="w-11 h-11 rounded-full glass flex items-center justify-center hover:bg-white/10 transition-colors"
            aria-label="Previous testimonial"
          >
            <HiChevronLeft />
          </motion.button>

          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                aria-label={`Go to testimonial ${i + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === index ? 'bg-warm-gradient bg-[length:200%_100%] animate-gradient-shift w-6' : 'bg-white/20 w-2'
                }`}
              />
            ))}
          </div>

          <motion.button
            data-hover
            onClick={next}
            whileHover={{ scale: 1.1, x: 2 }}
            whileTap={{ scale: 0.9 }}
            className="w-11 h-11 rounded-full glass flex items-center justify-center hover:bg-white/10 transition-colors"
            aria-label="Next testimonial"
          >
            <HiChevronRight />
          </motion.button>
        </div>
      </div>
    </section>
  )
}
