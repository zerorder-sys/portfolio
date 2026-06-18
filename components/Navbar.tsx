'use client';
import { useState, useEffect } from 'react';

const links = [
  { href: '#tech',     label: 'Stack' },
  { href: '#projects', label: 'Projects' },
  { href: '#live',     label: 'Live' },
  { href: '#contact',  label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-8 py-4"
      style={{
        background: scrolled ? 'rgba(5,8,24,0.8)' : 'rgba(5,8,24,0.3)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
        transition: 'background 0.3s',
      }}
    >
      <span
        className="text-xl font-extrabold tracking-tight"
        style={{
          background: 'linear-gradient(135deg,#FF3D00,#FF1744)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}
      >
        Zerorder
      </span>

      <ul className="hidden md:flex items-center gap-7">
        {links.map(({ href, label }) => (
          <li key={href}>
            <a
              href={href}
              className="text-xs font-mono tracking-widest uppercase text-white/50 hover:text-white transition-colors duration-200"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
