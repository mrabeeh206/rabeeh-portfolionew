import { motion, AnimatePresence } from 'framer-motion'

const letterVariants = {
  hidden: { opacity: 0, y: 20, rotate: -10 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    rotate: 0,
    transition: { delay: 0.15 + i * 0.08, duration: 0.5, type: 'spring', stiffness: 200 },
  }),
}

export default function Loader({ loading }) {
  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className="fixed inset-0 z-[9998] flex flex-col items-center justify-center bg-base overflow-hidden"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.08, transition: { duration: 0.7, ease: 'easeInOut' } }}
        >
          {/* Drifting ambient glow */}
          <motion.div
            className="absolute w-[32rem] h-[32rem] rounded-full bg-accent/10 blur-[120px] pointer-events-none"
            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />

          <motion.div
            className="relative flex items-center justify-center"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            {/* Outer rotating ring */}
            <motion.div
              className="absolute w-32 h-32 rounded-full border border-accent/30 border-t-accent"
              animate={{ rotate: 360 }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'linear' }}
            />
            {/* Inner counter-rotating ring */}
            <motion.div
              className="absolute w-20 h-20 rounded-full border border-violet/20 border-b-violet/60"
              animate={{ rotate: -360 }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'linear' }}
            />
            {/* Soft pulsing glow */}
            <motion.div
              className="absolute w-40 h-40 rounded-full bg-accent/10 blur-2xl"
              animate={{ scale: [1, 1.25, 1], opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            />

            {/* Orbiting dots */}
            <motion.div
              className="absolute w-28 h-28"
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            >
              <span className="absolute top-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-accent" />
            </motion.div>
            <motion.div
              className="absolute w-28 h-28"
              animate={{ rotate: -360 }}
              transition={{ duration: 3.6, repeat: Infinity, ease: 'linear' }}
            >
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-cyan" />
            </motion.div>

            {/* Letter-by-letter logo reveal */}
            <span className="font-display text-4xl font-bold tracking-widest text-white flex">
              {['R', 'B'].map((letter, i) => (
                <motion.span
                  key={letter}
                  custom={i}
                  variants={letterVariants}
                  initial="hidden"
                  animate="visible"
                  className={i === 1 ? 'text-gradient' : ''}
                >
                  {letter}
                </motion.span>
              ))}
            </span>
          </motion.div>

          {/* Shimmering progress bar */}
          <motion.div
            className="relative mt-8 h-[2px] w-40 bg-white/10 overflow-hidden rounded-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <motion.div
              className="h-full bg-multi-gradient"
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 1.6, ease: 'easeInOut' }}
            />
            <motion.div
              className="absolute top-0 left-0 h-full w-8 bg-white/40 blur-sm"
              animate={{ x: ['-2rem', '10rem'] }}
              transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
            />
          </motion.div>

          <motion.p
            className="mt-4 text-[0.65rem] tracking-[0.4em] uppercase text-white/40"
            initial={{ opacity: 0, letterSpacing: '0.1em' }}
            animate={{ opacity: 1, letterSpacing: '0.4em' }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            Rabeeh CK Portfolio
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
