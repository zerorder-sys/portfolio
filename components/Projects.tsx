'use client';
import { motion } from 'framer-motion';
import Icon, { type IconName } from './Icon';

interface Project {
  icon: IconName;
  title: string;
  desc: string;
  tags: string[];
  accentColor: string;
  delay: number;
}

const projects: Project[] = [
  {
    icon: 'server',
    title: 'Minecraft Server Network',
    desc: 'Architected and managed a multi-server Minecraft network with custom game modes, 100+ concurrent players, BungeeCord/Velocity proxy, automated backups, and Pterodactyl-based infrastructure.',
    tags: ['Server Admin', 'BungeeCord', 'Pterodactyl', 'Linux VPS'],
    accentColor: '#FF3D00',
    delay: 0,
  },
  {
    icon: 'puzzle',
    title: 'Custom Spigot Plugins',
    desc: 'Built production-ready Spigot/PaperMC plugins in Java - custom items, economy systems, world management, anti-cheat hooks, and full event-driven architectures with config-driven behaviour.',
    tags: ['Plugin Dev', 'Java', 'Spigot API', 'Paper', 'Maven'],
    accentColor: '#FFB000',
    delay: 0.08,
  },
  {
    icon: 'bot',
    title: 'AI-Powered Discord Bots',
    desc: 'Developed feature-rich Discord bots with Groq LLM integration, slash commands, role automation, ticket systems, moderation tools, and real-time Minecraft server bridging via RCON.',
    tags: ['Discord.py / .js', 'Groq API', 'Python', 'RCON'],
    accentColor: '#FF1744',
    delay: 0.16,
  },
  {
    icon: 'plug',
    title: 'Custom REST API Platform',
    desc: 'Designed and deployed RESTful APIs with JWT auth, rate limiting, webhook delivery, and API key management - consumed by Discord bots, web dashboards, and Minecraft plugins alike.',
    tags: ['API Dev', 'FastAPI', 'Node.js', 'JWT', 'MySQL'],
    accentColor: '#FF6A00',
    delay: 0.24,
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-6 max-w-6xl mx-auto">
      <motion.p
        className="section-label text-accent-purple"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        Portfolio
      </motion.p>
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        Projects &amp; Experience
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {projects.map((proj) => (
          <motion.div
            key={proj.title}
            className="glass-card p-7 relative overflow-hidden group"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6, delay: proj.delay, ease: [0.22,1,0.36,1] }}
          >
            {/* Accent top line */}
            <div
              className="absolute top-0 left-0 right-0 h-0.5"
              style={{ background: `linear-gradient(90deg,${proj.accentColor},transparent)` }}
            />

            <Icon name={proj.icon} className="h-11 w-11 mb-4" style={{ color: proj.accentColor }} />
            <h3 className="text-xl font-extrabold mb-2">{proj.title}</h3>
            <p className="text-sm leading-relaxed mb-5" style={{ color: 'var(--muted)' }}>
              {proj.desc}
            </p>
            <div className="flex flex-wrap gap-2">
              {proj.tags.map((tag, ti) => (
                <span
                  key={tag}
                  className={ti === 0 ? 'tag-chip-accent' : 'tag-chip'}
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
