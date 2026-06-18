'use client';
import { motion, useInView } from 'framer-motion';
import type { ReactNode } from 'react';
import { useEffect, useRef, useState } from 'react';
import Icon, { type IconName } from './Icon';

function AnimatedCounter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = Math.ceil(target / 45);
    const timer = setInterval(() => {
      start = Math.min(start + step, target);
      setCount(start);
      if (start >= target) clearInterval(timer);
    }, 28);
    return () => clearInterval(timer);
  }, [inView, target]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

function PlayerBar() {
  const heights = [34, 62, 48, 82, 55, 74, 42, 90, 68, 38, 79, 51, 96, 58, 72, 45];
  return (
    <div className="flex gap-1 items-end h-8 mt-3">
      {heights.map((h, i) => (
        <div
          key={i}
          style={{
            width: 8,
            height: `${h}%`,
            borderRadius: 2,
            background: 'linear-gradient(to top,#FF3D00,#FFB000)',
            opacity: 0.7,
            animation: `barBounce 1.5s ease-in-out infinite alternate`,
            animationDelay: `${i * 0.1}s`,
          }}
        />
      ))}
    </div>
  );
}

const statCards = [
  {
    icon: 'pickaxe',
    name: 'Minecraft Network',
    live: true,
    delay: 0,
    content: (
      <>
        <p
          className="font-extrabold tracking-tighter"
          style={{
            fontSize: 48,
            background: 'linear-gradient(135deg,#FFB000,#FF3D00)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          <AnimatedCounter target={47} />
        </p>
        <p className="text-xs font-mono mt-0.5" style={{ color: 'var(--muted)' }}>Players Online</p>
        <div className="flex items-center gap-2 mt-3">
          <span className="w-2 h-2 rounded-full bg-green-500" style={{ boxShadow: '0 0 8px rgba(34,197,94,0.7)' }} />
          <span className="text-xs font-mono" style={{ color: 'var(--muted)' }}>play.zerorder.net - All servers nominal</span>
        </div>
        <PlayerBar />
      </>
    ),
  },
  {
    icon: 'discord',
    name: 'Discord Server',
    live: true,
    delay: 0.1,
    content: (
      <>
        <p
          className="font-extrabold tracking-tighter"
          style={{
            fontSize: 48,
            background: 'linear-gradient(135deg,#FF3D00,#FF1744)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          <AnimatedCounter target={1284} />
        </p>
        <p className="text-xs font-mono mt-0.5" style={{ color: 'var(--muted)' }}>Total Members</p>
        <div className="flex items-center gap-3 mt-4">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-extrabold flex-shrink-0"
            style={{
              background: 'linear-gradient(135deg,#FF3D00,#FFB000)',
              color: '#050818',
            }}
          >
            Z
          </div>
          <div>
            <p className="text-sm font-bold">Zerorder#0001</p>
            <p className="text-xs font-mono" style={{ color: 'var(--muted)' }}>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-green-500" style={{ boxShadow: '0 0 8px rgba(34,197,94,0.7)' }} />
                Bot Online - 99.9% uptime
              </span>
            </p>
          </div>
        </div>
      </>
    ),
  },
  {
    icon: 'plug',
    name: 'API Gateway',
    live: true,
    delay: 0.2,
    content: (
      <>
        <div className="grid grid-cols-2 gap-4 mt-1">
          <div>
            <p className="text-3xl font-extrabold">14.2k</p>
            <p className="text-xs font-mono mt-0.5" style={{ color: 'var(--muted)' }}>Req / 24h</p>
          </div>
          <div>
            <p className="text-3xl font-extrabold" style={{ color: '#FFB000' }}>38ms</p>
            <p className="text-xs font-mono mt-0.5" style={{ color: 'var(--muted)' }}>Avg Latency</p>
          </div>
        </div>
        <div className="flex items-center gap-2 mt-4">
          <span className="w-2 h-2 rounded-full bg-green-500" style={{ boxShadow: '0 0 8px rgba(34,197,94,0.7)' }} />
          <span className="text-xs font-mono" style={{ color: 'var(--muted)' }}>All endpoints healthy</span>
        </div>
      </>
    ),
  },
  {
    icon: 'box',
    name: 'Plugins Deployed',
    live: false,
    delay: 0.3,
    content: (
      <>
        <div className="grid grid-cols-2 gap-4 mt-1">
          <div>
            <p className="text-3xl font-extrabold" style={{ color: '#FF3D00' }}>12</p>
            <p className="text-xs font-mono mt-0.5" style={{ color: 'var(--muted)' }}>Active Plugins</p>
          </div>
          <div>
            <p className="text-3xl font-extrabold" style={{ color: '#FFB000' }}>3</p>
            <p className="text-xs font-mono mt-0.5" style={{ color: 'var(--muted)' }}>In Development</p>
          </div>
        </div>
        <div className="flex items-center gap-2 mt-4">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-xs font-mono" style={{ color: 'var(--muted)' }}>PvP Arena plugin - beta testing</span>
        </div>
      </>
    ),
  },
] satisfies Array<{
  icon: IconName;
  name: string;
  live: boolean;
  delay: number;
  content: ReactNode;
}>;

export default function LiveStats() {
  return (
    <section id="live" className="pb-20 px-6 max-w-6xl mx-auto">
      <motion.p
        className="section-label text-accent-teal"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        Realtime
      </motion.p>
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        Live Status
      </motion.h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {statCards.map((card) => (
          <motion.div
            key={card.name}
            className="glass-card p-7"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6, delay: card.delay, ease: [0.22,1,0.36,1] }}
          >
            <div className="flex items-center gap-3 mb-4">
              <Icon name={card.icon} className="h-7 w-7 flex-shrink-0" />
              <div>
                <p className="font-bold text-sm">{card.name}</p>
                {card.live && (
                  <span className="live-badge mt-1">
                    <span className="live-dot" />
                    LIVE
                  </span>
                )}
              </div>
            </div>
            {card.content}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
