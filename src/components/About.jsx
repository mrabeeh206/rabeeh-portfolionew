import { useEffect, useRef, useState } from 'react'
import { motion, useInView, animate } from 'framer-motion'
import { HiOutlineBriefcase, HiOutlineUserGroup, HiOutlineTrophy, HiOutlineClock } from 'react-icons/hi2'

const stats = [
  { icon: HiOutlineBriefcase, value: 40, suffix: '+', label: 'Projects Completed', color: 'accent' },
  { icon: HiOutlineUserGroup, value: 25, suffix: '+', label: 'Happy Clients', color: 'violet' },
  { icon: HiOutlineTrophy, value: 2, suffix: '+', label: 'Years Experience', color: 'cyan' },
  { icon: HiOutlineClock, value: 99, suffix: '%', label: 'On-Time Delivery', color: 'amber' },
]

function Counter({ value, suffix, color = 'accent' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView) return
    const controls = animate(0, value, {
      duration: 1.8,
      ease: 'easeOut',
      onUpdate: (v) => setDisplay(Math.floor(v)),
    })
    return () => controls.stop()
  }, [inView, value])

  return (
    <span ref={ref} className="font-display text-4xl sm:text-5xl font-bold text-white">
      {display}
      <span className={`text-${color}`}>{suffix}</span>
    </span>
  )
}

export default function About() {
  return (
    <section id="about" className="relative py-32 px-6 overflow-hidden">
      {/* Ambient floating blobs, multicolor */}
      <motion.div
        aria-hidden="true"
        className="absolute top-10 -left-24 w-72 h-72 rounded-full bg-accent/10 blur-3xl pointer-events-none"
        animate={{ y: [0, 30, 0], x: [0, 20, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        aria-hidden="true"
        className="absolute bottom-10 -right-24 w-80 h-80 rounded-full bg-violet/10 blur-3xl pointer-events-none"
        animate={{ y: [0, -25, 0], x: [0, -15, 0], scale: [1, 1.15, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      />
      <motion.div
        aria-hidden="true"
        className="absolute top-1/2 left-1/3 w-56 h-56 rounded-full bg-cyan/5 blur-3xl pointer-events-none"
        animate={{ y: [0, 20, 0], scale: [1, 1.2, 1] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      />

      <div className="max-w-7xl mx-auto relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            className="relative"
          >
            <motion.div
              className="relative rounded-3xl overflow-hidden gradient-border-live"
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              whileHover={{ scale: 1.02 }}
            >
              <motion.img
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=900&auto=format&fit=crop"
                alt="Rabeeh CK working"
                className="w-full h-[480px] object-cover grayscale hover:grayscale-0 transition-all duration-700"
                initial={{ scale: 1.15 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: 'easeOut' }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-base via-transparent to-transparent" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30, rotate: -4 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.7, type: 'spring', stiffness: 120 }}
              whileHover={{ scale: 1.06, rotate: -2 }}
              className="absolute -bottom-8 -right-6 sm:-right-10 glass-strong rounded-2xl px-6 py-5 shadow-glass"
            >
              <motion.p
                className="font-display text-3xl font-bold text-gradient-warm"
                animate={{ opacity: [1, 0.7, 1] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
              >
                2+
              </motion.p>
              <p className="text-xs text-white/60 tracking-wide mt-1">Years of Craft</p>
            </motion.div>
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
          >
            <motion.p
              className="eyebrow mb-4 text-gradient-warm"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              About Me
            </motion.p>
            <h2 className="font-display font-bold text-4xl sm:text-5xl leading-tight mb-6">
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="inline-block"
              >
                Designing with purpose,{' '}
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.25 }}
                className="text-gradient inline-block"
              >
                building with precision.
              </motion.span>
            </h2>
            <motion.p
              className="text-white/60 leading-relaxed text-base sm:text-lg mb-10"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              I&apos;m Rabeeh CK, a passionate Graphic Designer and Web Developer specializing in
              creating visually stunning brands, modern websites, UI/UX experiences, and creative
              digital products.
            </motion.p>

            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.6 }}
                  whileHover={{ y: -6, scale: 1.03, transition: { duration: 0.2 } }}
                  className={`glass glow-card rounded-2xl p-5 border border-${stat.color}/20 hover:border-${stat.color}/40`}
                >
                  <motion.div
                    whileHover={{ rotate: 12, scale: 1.15 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                    className={`inline-flex items-center justify-center w-10 h-10 rounded-xl bg-${stat.color}/10 mb-3`}
                  >
                    <stat.icon className={`text-${stat.color} text-xl`} />
                  </motion.div>
                  <Counter value={stat.value} suffix={stat.suffix} color={stat.color} />
                  <p className="text-xs text-white/50 mt-1 tracking-wide">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
