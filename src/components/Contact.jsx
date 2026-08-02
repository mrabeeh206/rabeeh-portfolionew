import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  HiOutlineEnvelope,
  HiOutlinePaperAirplane,
  HiOutlineUser,
} from 'react-icons/hi2'
import { FaWhatsapp, FaInstagram, FaLinkedinIn, FaGithub, FaPhoneAlt } from 'react-icons/fa'
import { SiGmail } from 'react-icons/si'

const PHONE = '9961517360'
const PHONE_INTL = '919961517360' // assuming +91 India country code
const EMAIL = 'mrabeeh206@gmail.com'

const socials = [
  {
    icon: FaInstagram,
    href: 'https://instagram.com/',
    label: 'Instagram',
    hoverClass: 'hover:bg-gradient-to-tr hover:from-[#f58529] hover:via-[#dd2a7b] hover:to-[#8134af] hover:text-white',
  },
  {
    icon: FaLinkedinIn,
    href: 'https://linkedin.com/',
    label: 'LinkedIn',
    hoverClass: 'hover:bg-[#0A66C2] hover:text-white',
  },
  {
    icon: FaGithub,
    href: 'https://github.com/',
    label: 'GitHub',
    hoverClass: 'hover:bg-white hover:text-black',
  },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    // Wire this up to your backend / email service (e.g. Formspree, EmailJS, Resend).
    setSent(true)
    setTimeout(() => setSent(false), 4000)
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <section id="contact" className="relative py-32 px-6 overflow-hidden">
      {/* Decorative animated color glows */}
      <motion.div
        className="absolute -z-10 top-10 left-[8%] w-72 h-72 rounded-full bg-[#25D366]/10 blur-[110px]"
        animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.1, 1] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -z-10 bottom-10 right-[10%] w-80 h-80 rounded-full bg-[#EA4335]/10 blur-[120px]"
        animate={{ opacity: [0.4, 0.7, 0.4], scale: [1, 1.12, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      />
      <motion.div
        className="absolute -z-10 top-1/3 right-[30%] w-56 h-56 rounded-full bg-accent/10 blur-[100px]"
        animate={{ opacity: [0.2, 0.5, 0.2] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
      />

      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="eyebrow mb-4 text-gradient-warm"
          >
            Get In Touch
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display font-bold text-4xl sm:text-5xl"
          >
            Let&apos;s create <span className="text-gradient">something great</span>
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Info column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2 glass-strong glow-card rounded-3xl p-8 flex flex-col justify-between"
          >
            <div>
              <p className="text-white/40 text-sm mb-1">Name</p>
              <p className="font-heading text-2xl font-semibold mb-6">Rabeeh CK</p>

              <p className="text-white/40 text-sm mb-1">Phone</p>
              <motion.p
                whileHover={{ x: 4 }}
                className="font-heading text-xl font-medium mb-6 tracking-wide flex items-center gap-2"
              >
                <motion.span
                  whileHover={{ rotate: 15, scale: 1.15 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                  className="w-8 h-8 rounded-full bg-accent/15 flex items-center justify-center text-accent text-sm"
                >
                  <FaPhoneAlt />
                </motion.span>
                {PHONE}
              </motion.p>

              <p className="text-white/40 text-sm mb-1">Email</p>
              <motion.a
                href={`mailto:${EMAIL}`}
                data-hover
                whileHover={{ x: 4 }}
                className="font-heading text-xl font-medium mb-8 tracking-wide flex items-center gap-2 break-all sm:break-normal"
              >
                <span className="w-8 h-8 shrink-0 rounded-full bg-[#EA4335]/15 flex items-center justify-center text-[#EA4335] text-sm">
                  <SiGmail />
                </span>
                {EMAIL}
              </motion.a>

              <div className="flex flex-col gap-3">
                <motion.a
                  href={`https://wa.me/${PHONE_INTL}`}
                  target="_blank"
                  rel="noreferrer"
                  data-hover
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="ripple-btn flex items-center justify-center gap-2 rounded-full bg-[#25D366] text-black px-5 py-3 text-sm font-semibold shadow-[0_0_25px_-8px_#25D366] transition-shadow"
                >
                  <FaWhatsapp className="text-lg" /> Chat on WhatsApp
                </motion.a>
                <motion.a
                  href={`mailto:${EMAIL}`}
                  data-hover
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="ripple-btn flex items-center justify-center gap-2 rounded-full bg-[#EA4335] px-5 py-3 text-sm font-semibold shadow-[0_0_25px_-8px_#EA4335] transition-shadow"
                >
                  <SiGmail className="text-lg" /> Send an Email
                </motion.a>
              </div>
            </div>

            <div className="mt-10">
              <p className="text-white/40 text-sm mb-4">Find me on</p>
              <motion.div
                className="flex gap-3"
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                transition={{ staggerChildren: 0.1, delayChildren: 0.2 }}
              >
                {socials.map((s) => (
                  <motion.a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    data-hover
                    aria-label={s.label}
                    variants={{
                      hidden: { opacity: 0, y: 12, scale: 0.8 },
                      show: { opacity: 1, y: 0, scale: 1 },
                    }}
                    whileHover={{ scale: 1.12, y: -3 }}
                    whileTap={{ scale: 0.92 }}
                    className={`w-11 h-11 rounded-full glass flex items-center justify-center transition-colors duration-300 ${s.hoverClass}`}
                  >
                    <s.icon />
                  </motion.a>
                ))}
              </motion.div>
            </div>
          </motion.div>

          {/* Form column */}
          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            onSubmit={handleSubmit}
            className="lg:col-span-3 glass glow-card rounded-3xl p-8 space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <div className="relative">
                <HiOutlineUser className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
                <input
                  required
                  type="text"
                  placeholder="Your Name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-xl bg-white/5 border border-white/10 pl-11 pr-4 py-3.5 text-sm placeholder:text-white/30 focus:outline-none focus:border-violet/60 focus:ring-1 focus:ring-violet/40 transition-all"
                />
              </div>
              <div className="relative">
                <HiOutlineEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
                <input
                  required
                  type="email"
                  placeholder="Your Email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full rounded-xl bg-white/5 border border-white/10 pl-11 pr-4 py-3.5 text-sm placeholder:text-white/30 focus:outline-none focus:border-cyan/60 focus:ring-1 focus:ring-cyan/40 transition-all"
                />
              </div>
            </div>

            <textarea
              required
              rows={6}
              placeholder="Tell me about your project..."
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3.5 text-sm placeholder:text-white/30 focus:outline-none focus:border-accent/60 focus:ring-1 focus:ring-accent/40 transition-all resize-none"
            />

            <motion.button
              type="submit"
              data-hover
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              animate={sent ? { scale: [1, 1.05, 1] } : {}}
              transition={{ type: 'spring', stiffness: 300 }}
              className="ripple-btn shimmer w-full flex items-center justify-center gap-2 rounded-full bg-warm-gradient bg-[length:200%_100%] animate-gradient-shift px-6 py-4 text-sm font-semibold shadow-glow hover:shadow-glow-lg transition-shadow duration-300"
            >
              {sent ? 'Message Sent ✓' : 'Send Message'} <HiOutlinePaperAirplane className="rotate-45" />
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
