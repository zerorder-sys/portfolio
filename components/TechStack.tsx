'use client';
import { motion } from 'framer-motion';
import Icon, { type IconName } from './Icon';

const cardVariants = {
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

interface LangCard {
  icon: IconName;
  name: string;
  color: string;
  desc: string;
  proficiency: number;
  tags: string[];
  colSpan?: string;
  extraStyle?: React.CSSProperties;
}

const languages: LangCard[] = [
  {
    icon: 'code', name: 'Python', color: '#FF3D00', proficiency: 92,
    desc: 'Automation, bots & API integrations with Groq + OpenAI SDKs',
    tags: ['discord.py', 'FastAPI', 'Groq'],
    colSpan: 'md:col-span-4',
  },
  {
    icon: 'terminal', name: 'C++', color: '#FFB000', proficiency: 70,
    desc: 'Systems, performance-critical logic & low-level optimisation',
    tags: ['STL', 'CMake'],
    colSpan: 'md:col-span-4',
  },
  {
    icon: 'cloud', name: 'JavaScript', color: '#FF1744', proficiency: 88,
    desc: 'Full-stack web, REST APIs, Node.js servers & Discord.js bots',
    tags: ['Node.js', 'Discord.js', 'Next.js'],
    colSpan: 'md:col-span-4',
  },
  {
    icon: 'coffee', name: 'Java', color: '#F97316', proficiency: 85,
    desc: 'Minecraft plugin development - Spigot, Paper API, custom game mechanics & server-side logic at scale.',
    tags: ['Spigot', 'Paper', 'Maven', 'Gradle'],
    colSpan: 'md:col-span-5',
    extraStyle: { background: 'linear-gradient(135deg,rgba(255,61,0,0.08),rgba(255,23,68,0.04))' },
  },
  {
    icon: 'moon', name: 'Lua', color: '#FF8A00', proficiency: 75,
    desc: 'Game scripting, automation & modding environments',
    tags: ['FiveM', 'Roblox'],
    colSpan: 'md:col-span-4',
  },
];

const tools = [
  'Git & GitHub','Docker','Linux / VPS','REST APIs','MySQL','MongoDB','Nginx',
  'Pterodactyl','BungeeCord','Velocity','Redis','Cloudflare',
];

export default function TechStack() {
  return (
    <section id="tech" className="py-20 px-6 max-w-6xl mx-auto">
      <motion.p
        className="section-label text-accent-teal"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        Tech Stack
      </motion.p>
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        Languages &amp; Tools
      </motion.h2>

      {/* Bento grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        {languages.map((lang, i) => (
          <motion.div
            key={lang.name}
            className={`glass-card p-7 relative overflow-hidden ${lang.colSpan ?? 'md:col-span-4'}`}
            style={lang.extraStyle}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22,1,0.36,1] }}
          >
            {/* Top shimmer line */}
            <div
              className="absolute top-0 left-0 right-0 h-px"
              style={{ background: 'linear-gradient(90deg,transparent,rgba(255,255,255,0.2),transparent)' }}
            />
            <Icon name={lang.icon} className="h-12 w-12 mb-3 block" style={{ color: lang.color }} />
            <p className="text-lg font-extrabold mb-1" style={{ color: lang.color }}>{lang.name}</p>
            <p className="text-xs font-mono leading-relaxed" style={{ color: 'var(--muted)' }}>{lang.desc}</p>
            <div className="proficiency-bar">
              <motion.div
                className="proficiency-fill"
                initial={{ width: 0 }}
                whileInView={{ width: `${lang.proficiency}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.4, ease: 'easeOut' }}
              />
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {lang.tags.map(t => (
                <span key={t} className="tag-chip">{t}</span>
              ))}
            </div>
          </motion.div>
        ))}

        {/* Stats card */}
        <motion.div
          className="glass-card md:col-span-3 p-7 flex flex-col items-center justify-center text-center"
          style={{ background: 'linear-gradient(135deg,rgba(255,61,0,0.07),transparent)' }}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <p
            className="font-extrabold leading-none mb-2"
            style={{
              fontSize: 64,
              letterSpacing: -4,
              background: 'linear-gradient(135deg,#FF3D00,#FF1744)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            5+
          </p>
          <p className="text-xs font-mono tracking-widest uppercase" style={{ color: 'var(--muted)' }}>
            Languages
          </p>
        </motion.div>

        {/* Tools row */}
        <motion.div
          className="glass-card md:col-span-12 p-5 px-7"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="flex items-center gap-3 flex-wrap">
            <span className="text-xs font-mono mr-2" style={{ color: 'var(--muted)' }}>Also fluent in:</span>
            {tools.map(t => <span key={t} className="tag-chip">{t}</span>)}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
