'use client';
import { motion } from 'framer-motion';
import { useState } from 'react';
import Icon, { type IconName } from './Icon';

const contactLinks = [
  { icon: 'discord', label: 'discord.gg/zerorder', href: '#' },
  { icon: 'github', label: 'github.com/zerorder', href: '#' },
  { icon: 'mail', label: 'hello@zerorder.dev', href: 'mailto:hello@zerorder.dev' },
] satisfies Array<{
  icon: IconName;
  label: string;
  href: string;
}>;

export default function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <section id="contact" className="py-20 px-6 max-w-6xl mx-auto">
      <motion.p
        className="section-label text-accent-red"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        Let&apos;s Build
      </motion.p>
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        Get in Touch
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-6 items-start">
        {/* Info */}
        <motion.div
          className="glass-card p-8 md:col-span-2"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22,1,0.36,1] }}
        >
          <h3 className="text-xl font-extrabold mb-3">Have a project in mind?</h3>
          <p className="text-sm leading-relaxed mb-7" style={{ color: 'var(--muted)' }}>
            Whether it&apos;s a Minecraft server, a Discord bot, a custom API, or something
            entirely different - let&apos;s talk. Available for freelance, collaborations,
            and long-term partnerships.
          </p>
          <div className="flex flex-col gap-3">
            {contactLinks.map(({ icon, label, href }) => (
              <a
                key={label}
                href={href}
                className="flex items-center gap-3 text-sm font-mono px-4 py-3 rounded-xl border border-transparent transition-all duration-200 hover:border-white/10 hover:bg-white/5"
                style={{ color: 'var(--muted)' }}
              >
                <Icon name={icon} className="h-5 w-5 flex-shrink-0" />
                <span className="hover:text-white transition-colors">{label}</span>
              </a>
            ))}
          </div>
        </motion.div>

        {/* Form */}
        <motion.div
          className="glass-card p-8 md:col-span-3"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22,1,0.36,1] }}
        >
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div>
              <label className="block text-xs font-mono tracking-widest uppercase mb-2" style={{ color: 'var(--muted)' }}>Name</label>
              <input className="form-input" type="text" placeholder="Your name" required />
            </div>
            <div>
              <label className="block text-xs font-mono tracking-widest uppercase mb-2" style={{ color: 'var(--muted)' }}>Email</label>
              <input className="form-input" type="email" placeholder="you@example.com" required />
            </div>
            <div>
              <label className="block text-xs font-mono tracking-widest uppercase mb-2" style={{ color: 'var(--muted)' }}>Message</label>
              <textarea
                className="form-input"
                placeholder="Tell me about your project..."
                rows={5}
                required
                style={{ resize: 'vertical' }}
              />
            </div>
            <motion.button
              type="submit"
              className="btn-primary w-full py-4 text-base"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="inline-flex items-center justify-center gap-2">
                {sent && <Icon name="check" className="h-4 w-4" />}
                {sent ? 'Message Sent!' : 'Send Message'}
              </span>
            </motion.button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
