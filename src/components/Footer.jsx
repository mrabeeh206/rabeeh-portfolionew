import { motion } from 'framer-motion'
import { FaInstagram, FaLinkedinIn, FaGithub } from 'react-icons/fa'

const palette = ['accent', 'violet', 'cyan']

function scrollTo(href) {
  const el = document.querySelector(href)
  if (el && window.__lenis) {
    window.__lenis.scrollTo(el, { offset: -20 })
  } else if (el) {
    el.scrollIntoView({ behavior: 'smooth' })
  }
}

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 px-6 py-10 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 relative">
        <motion.a
          href="#home"
          data-hover
          whileHover={{ scale: 1.05 }}
          onClick={(e) => {
            e.preventDefault()
            scrollTo('#home')
          }}
          className="font-display font-bold text-lg"
        >
          RABEEH<span className="text-accent">.</span>
        </motion.a>

        <p className="text-white/40 text-sm order-3 sm:order-2">© 2026 Rabeeh CK. All rights reserved.</p>

        <div className="flex gap-3 order-2 sm:order-3">
          {[FaInstagram, FaLinkedinIn, FaGithub].map((Icon, i) => (
            <motion.a
              key={i}
              href="#"
              data-hover
              whileHover={{ scale: 1.15, y: -3, rotate: 6 }}
              whileTap={{ scale: 0.92 }}
              transition={{ type: 'spring', stiffness: 350 }}
              className={`w-9 h-9 rounded-full glass flex items-center justify-center hover:bg-${palette[i]} transition-colors text-sm`}
            >
              <Icon />
            </motion.a>
          ))}
        </div>
      </div>
    </footer>
  )
}
