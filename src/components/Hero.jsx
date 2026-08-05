import { motion } from 'framer-motion';
import { Mic } from 'lucide-react';

/**
 * Hero — Landing section with headline, subheading, and CTA button.
 *
 * @param {Object}   props
 * @param {Function} props.onTalkClick - Callback when the user clicks "Talk to Emma"
 */
export default function Hero({ onTalkClick }) {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center"
    >
      {/* Gradient background */}
      <div className="hero-gradient" />

      {/* Logo placeholder */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="relative z-10 mb-8"
      >
        <div className="glass-card mx-auto flex items-center gap-3 px-5 py-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10">
            <span className="text-lg">☀️</span>
          </div>
          <span className="text-sm font-semibold tracking-wide text-text-primary">
            Solar Mounts LLC
          </span>
        </div>
      </motion.div>

      {/* Headline */}
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.15, ease: 'easeOut' }}
        className="relative z-10 mb-6 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
      >
        Meet Your{' '}
        <span className="bg-gradient-to-r from-accent to-emerald-300 bg-clip-text text-transparent">
          AI Receptionist
        </span>
      </motion.h1>

      {/* Subheading */}
      <motion.p
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
        className="relative z-10 mb-12 max-w-xl text-base font-light leading-relaxed text-text-secondary sm:text-lg"
      >
        Experience how AI answers calls, qualifies leads and books
        appointments for your business&nbsp;24/7.
      </motion.p>

      {/* CTA Button */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.5, ease: 'easeOut' }}
        className="relative z-10"
      >
        <button
          id="hero-cta"
          onClick={onTalkClick}
          className="group relative flex cursor-pointer items-center gap-3 rounded-full border border-accent/30 bg-accent/10 px-8 py-4 text-lg font-semibold text-accent transition-all duration-300 hover:border-accent/50 hover:bg-accent/20 hover:shadow-[0_0_40px_rgba(45,212,191,0.2)]"
        >
          {/* Ripple rings */}
          <span className="ripple-ring absolute inset-0 rounded-full border border-accent/20" />
          <span
            className="ripple-ring absolute inset-0 rounded-full border border-accent/10"
            style={{ animationDelay: '0.6s' }}
          />

          <Mic className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
          Talk to Emma
        </button>
      </motion.div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-10 z-10"
      >
        <div className="flex flex-col items-center gap-2 text-xs text-text-secondary/50">
          <span>Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="h-6 w-3.5 rounded-full border border-text-secondary/20 p-0.5"
          >
            <div className="h-1.5 w-full rounded-full bg-text-secondary/30" />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
