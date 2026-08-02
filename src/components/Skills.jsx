import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { skills } from '../data/skills'

gsap.registerPlugin(ScrollTrigger)

export default function Skills() {
  const sectionRef = useRef(null)
  const barsRef = useRef([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      barsRef.current.forEach((bar) => {
        if (!bar) return
        const target = bar.dataset.level
        gsap.fromTo(
          bar,
          { width: '0%' },
          {
            width: `${target}%`,
            duration: 1.4,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: bar,
              start: 'top 90%',
              toggleActions: 'play none none reverse',
            },
          }
        )
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="skills" ref={sectionRef} className="relative py-32 px-6">
      <div className="max-w-5xl mx-auto relative">
        {/* Ambient glow */}
        <motion.div
          aria-hidden="true"
          className="absolute -top-10 left-1/4 w-72 h-72 bg-cyan/10 rounded-full blur-[110px] pointer-events-none"
          animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.1, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />

        <div className="text-center max-w-2xl mx-auto mb-16 relative">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="eyebrow mb-4 text-gradient-warm"
          >
            Expertise
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display font-bold text-4xl sm:text-5xl"
          >
            Tools & <span className="text-gradient">technologies</span> I master
          </motion.h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-x-12 gap-y-8 relative">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 2) * 0.1, duration: 0.6 }}
              whileHover={{ x: 4 }}
              className="group"
            >
              <div className="flex justify-between mb-2">
                <span className="font-heading text-sm font-medium text-white/85 flex items-center gap-2.5">
                  <motion.span
                    className="w-7 h-7 shrink-0 rounded-lg bg-white/5 flex items-center justify-center text-base"
                    style={{ color: skill.color }}
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    <skill.icon />
                  </motion.span>
                  {skill.name}
                </span>
                <span className="text-sm font-medium" style={{ color: skill.color }}>
                  {skill.level}%
                </span>
              </div>
              <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                <div
                  ref={(el) => (barsRef.current[i] = el)}
                  data-level={skill.level}
                  className="h-full rounded-full shadow-glow transition-shadow duration-300 group-hover:shadow-glow-lg"
                  style={{
                    width: 0,
                    background: `linear-gradient(90deg, ${skill.color}99, ${skill.color})`,
                  }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
