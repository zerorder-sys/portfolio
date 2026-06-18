'use client';
import { motion } from 'framer-motion';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col items-center justify-center text-center px-6 pt-24 pb-16"
    >
      {/* Badge */}
      <motion.div {...fadeUp(0)}>
        <span
          className="inline-flex items-center gap-2 px-5 py-1.5 rounded-full text-xs font-mono tracking-widest mb-7"
          style={{
            background: 'rgba(255,61,0,0.15)',
            border: '1px solid rgba(255,61,0,0.35)',
            color: '#FFB000',
          }}
        >
          <span className="live-dot" />
          Available for Projects
        </span>
      </motion.div>

      {/* Headline */}
      <motion.h1
        {...fadeUp(0.1)}
        className="font-extrabold leading-none tracking-tighter mb-4"
        style={{ fontSize: 'clamp(52px,9vw,104px)' }}
      >
        Dev &amp;{' '}
        <br />
        <span className="gradient-text">Network Owner</span>
      </motion.h1>

      {/* Subheadline */}
      <motion.p
        {...fadeUp(0.2)}
        className="text-base md:text-lg max-w-xl mx-auto leading-relaxed mb-10"
        style={{ color: 'var(--muted)' }}
      >
        Crafting Minecraft universes, Discord bots with AI brains, and custom APIs - one
        clean line of code at a time.
      </motion.p>

      {/* CTAs */}
      <motion.div {...fadeUp(0.3)} className="flex gap-4 flex-wrap justify-center">
        <button
          className="btn-primary"
          onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
        >
          View Projects
        </button>
        <button
          className="btn-ghost"
          onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
        >
          Get in Touch
        </button>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        {...fadeUp(0.5)}
        className="flex flex-col items-center gap-2 mt-20 opacity-40"
        style={{ fontSize: 11, fontFamily: 'var(--font-mono)', letterSpacing: '0.2em' }}
      >
        <div
          style={{
            width: 1,
            height: 40,
            background: 'linear-gradient(to bottom,rgba(240,240,255,0.5),transparent)',
            animation: 'scrollPulse 1.5s ease-in-out infinite',
          }}
        />
        SCROLL
      </motion.div>
    </section>
  );
}
