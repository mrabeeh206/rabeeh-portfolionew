import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiBars3, HiXMark } from 'react-icons/hi2'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Skills', href: '#skills' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (href) => {
    setOpen(false)
    const el = document.querySelector(href)
    if (el && window.__lenis) {
      window.__lenis.scrollTo(el, { offset: -20 })
    } else if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-[9990] transition-all duration-500 ${
          scrolled ? 'py-3' : 'py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div
            className={`glass rounded-2xl px-6 py-3 flex items-center justify-between transition-shadow duration-500 ${
              scrolled ? 'shadow-glass' : ''
            }`}
          >
            <motion.a
              href="#home"
              data-hover
              whileHover={{ scale: 1.05 }}
              onClick={(e) => {
                e.preventDefault()
                scrollTo('#home')
              }}
              className="font-display font-bold text-lg tracking-wide"
            >
              RABEEH<span className="text-gradient">.</span>
            </motion.a>

            <nav className="hidden lg:flex items-center gap-8">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  data-hover
                  onClick={(e) => {
                    e.preventDefault()
                    scrollTo(link.href)
                  }}
                  className="text-sm text-white/70 hover:text-white transition-colors relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-warm-gradient bg-[length:200%_100%] animate-gradient-shift transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </nav>

            <motion.a
              href="#contact"
              data-hover
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={(e) => {
                e.preventDefault()
                scrollTo('#contact')
              }}
              className="hidden lg:inline-flex items-center rounded-full bg-warm-gradient bg-[length:200%_100%] animate-gradient-shift px-5 py-2 text-sm font-medium shadow-glow"
            >
              Let&apos;s Talk
            </motion.a>

            <button
              data-hover
              onClick={() => setOpen(!open)}
              className="lg:hidden text-2xl"
              aria-label="Toggle menu"
            >
              {open ? <HiXMark /> : <HiBars3 />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35 }}
            className="fixed top-24 left-6 right-6 z-[9989] glass-strong rounded-2xl p-6 lg:hidden"
          >
            <nav className="flex flex-col gap-4">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault()
                    scrollTo(link.href)
                  }}
                  className="text-white/80 hover:text-accent transition-colors text-base py-1"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
