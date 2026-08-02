import { motion } from 'framer-motion'
import { services } from '../data/services'

const palette = ['accent', 'violet', 'cyan', 'amber']

export default function Services() {
  return (
    <section id="services" className="relative py-32 px-6 overflow-hidden">
      {/* Ambient color wash */}
      <motion.div
        aria-hidden="true"
        className="absolute top-0 right-0 w-96 h-96 bg-violet/10 rounded-full blur-[120px] pointer-events-none"
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="max-w-7xl mx-auto relative">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="eyebrow mb-4 text-gradient-warm"
          >
            What I Do
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display font-bold text-4xl sm:text-5xl"
          >
            Services built for <span className="text-gradient">impact</span>
          </motion.h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => {
            const color = palette[i % palette.length]
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: i * 0.12, type: 'spring', stiffness: 90 }}
                whileHover={{ y: -10, transition: { duration: 0.25 } }}
                data-hover
                className="group gradient-border glass glow-card rounded-[1.25rem] p-8 relative overflow-hidden cursor-default"
              >
                <div
                  className={`absolute -top-10 -right-10 w-32 h-32 bg-${color}/15 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                />

                <motion.div
                  className={`relative w-14 h-14 rounded-2xl flex items-center justify-center bg-${color}/10 border border-${color}/20 mb-6`}
                  whileHover={{ rotate: [0, -8, 8, 0], scale: 1.08 }}
                  transition={{ duration: 0.5 }}
                >
                  <service.icon className={`text-2xl text-${color}`} />
                </motion.div>

                <h3 className="font-heading font-semibold text-xl mb-3">{service.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{service.description}</p>

                <div className={`mt-6 h-[1px] w-0 group-hover:w-full bg-${color}/50 transition-all duration-500`} />
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
