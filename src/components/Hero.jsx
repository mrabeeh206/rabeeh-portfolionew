import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { HiArrowDown } from 'react-icons/hi2'

const ROLES = ['Graphic Designer', 'Web Developer', 'UI/UX Designer', 'Brand Strategist']

function useTypewriter(words, speed = 90, pause = 1400) {
  const [text, setText] = useState('')
  const [wordIndex, setWordIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = words[wordIndex % words.length]
    let timeout

    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), pause)
    } else if (deleting && text === '') {
      setDeleting(false)
      setWordIndex((i) => i + 1)
    } else {
      timeout = setTimeout(() => {
        setText((t) =>
          deleting ? current.slice(0, t.length - 1) : current.slice(0, t.length + 1)
        )
      }, deleting ? speed / 2 : speed)
    }

    return () => clearTimeout(timeout)
  }, [text, deleting, wordIndex, words, speed, pause])

  return text
}

function scrollTo(href) {
  const el = document.querySelector(href)
  if (el && window.__lenis) {
    window.__lenis.scrollTo(el, { offset: -20 })
  } else if (el) {
    el.scrollIntoView({ behavior: 'smooth' })
  }
}

export default function Hero() {
  const typed = useTypewriter(ROLES)

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6"
    >
      {/* Animated multicolor aurora background */}
      <div className="absolute inset-0 -z-10 bg-grain-gradient" />
      <motion.div
        className="absolute -z-10 top-[10%] left-[15%] w-[45vw] h-[45vw] max-w-[600px] max-h-[600px] rounded-full bg-accent/25 blur-[130px]"
        animate={{ opacity: [0.4, 0.7, 0.4], scale: [1, 1.1, 1], x: [0, 40, 0], y: [0, -20, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -z-10 top-[20%] right-[10%] w-[40vw] h-[40vw] max-w-[520px] max-h-[520px] rounded-full bg-violet/25 blur-[130px]"
        animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.15, 1], x: [0, -30, 0], y: [0, 30, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
      />
      <motion.div
        className="absolute -z-10 bottom-[10%] left-[35%] w-[35vw] h-[35vw] max-w-[450px] max-h-[450px] rounded-full bg-cyan/20 blur-[120px]"
        animate={{ opacity: [0.3, 0.55, 0.3], scale: [1, 1.1, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 0.7 }}
      />

      {/* Floating abstract shapes in varied colors */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-[15%] left-[10%] w-24 h-24 border border-accent/30 rounded-2xl rotate-12 animate-float-slow" />
        <div className="absolute top-[60%] left-[8%] w-16 h-16 border border-violet/30 rounded-full animate-float" />
        <div className="absolute top-[20%] right-[12%] w-32 h-32 border border-cyan/20 rounded-full animate-float-slow" />
        <div className="absolute bottom-[15%] right-[15%] w-20 h-20 bg-amber/10 border border-amber/20 rounded-2xl -rotate-12 animate-float" />
        <div className="absolute top-[45%] right-[6%] w-3 h-3 bg-accent rounded-full animate-float shadow-glow" />
        <div className="absolute bottom-[30%] left-[20%] w-2 h-2 bg-cyan rounded-full animate-float-slow" />
        <div className="absolute top-[35%] left-[45%] w-2.5 h-2.5 bg-violet rounded-full animate-float" />
        <div className="absolute bottom-[45%] right-[30%] w-1.5 h-1.5 bg-amber rounded-full animate-float-slow" />
      </div>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="eyebrow mb-6 text-gradient-warm"
      >
        Welcome to my portfolio
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.35, ease: 'easeOut' }}
        whileHover={{ letterSpacing: '0.02em' }}
        className="font-display font-extrabold text-center leading-[0.95] text-[15vw] sm:text-[10vw] lg:text-[7.5rem] tracking-tight cursor-default text-gradient"
      >
        RABEEH CK
      </motion.h1>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.55, ease: 'easeOut' }}
        className="font-heading font-medium text-center mt-4 text-2xl sm:text-3xl lg:text-4xl text-white/90"
      >
        <span className="inline-block min-h-[1.2em]">
          {typed}
          <span className="border-r-2 border-violet ml-1 animate-blink" />
        </span>
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.75 }}
        className="max-w-xl text-center mt-6 text-white/50 text-base sm:text-lg leading-relaxed"
      >
        Creating premium websites and modern digital experiences with creativity and innovation.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.9 }}
        className="flex flex-col sm:flex-row gap-4 mt-10"
      >
        <motion.button
          data-hover
          onClick={() => scrollTo('#portfolio')}
          whileHover={{ scale: 1.05, y: -3 }}
          whileTap={{ scale: 0.96 }}
          transition={{ type: 'spring', stiffness: 400, damping: 15 }}
          className="ripple-btn shimmer rounded-full bg-warm-gradient bg-[length:200%_100%] animate-gradient-shift px-8 py-3.5 font-medium text-sm tracking-wide shadow-glow hover:shadow-glow-lg transition-shadow duration-300"
        >
          View Portfolio
        </motion.button>
        <motion.button
          data-hover
          onClick={() => scrollTo('#contact')}
          whileHover={{ scale: 1.05, y: -3 }}
          whileTap={{ scale: 0.96 }}
          transition={{ type: 'spring', stiffness: 400, damping: 15 }}
          className="ripple-btn gradient-border-live rounded-full glass px-8 py-3.5 font-medium text-sm tracking-wide hover:bg-white/10 transition-colors duration-300"
        >
          Contact Me
        </motion.button>
      </motion.div>

      {/* Scroll indicator */}
      <motion.button
        data-hover
        onClick={() => scrollTo('#about')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute bottom-10 flex flex-col items-center gap-2 text-white/40 hover:text-cyan transition-colors"
        aria-label="Scroll down"
      >
        <span className="text-[0.65rem] tracking-[0.3em] uppercase">Scroll</span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <HiArrowDown className="text-lg" />
        </motion.span>
      </motion.button>
    </section>
  )
}
