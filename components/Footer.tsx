import Icon from './Icon';

export default function Footer() {
  return (
    <footer
      className="relative z-10 text-center py-12 px-6 text-xs font-mono border-t"
      style={{ borderColor: 'rgba(255,255,255,0.08)', color: 'var(--muted)' }}
    >
      <span
        className="font-extrabold text-sm"
        style={{
          background: 'linear-gradient(135deg,#FF3D00,#FF1744)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}
      >
        Zerorder
      </span>
      {' '}-{' '}Dev - Network Owner - Plugin Engineer{' '}-{' '}
      <span className="inline-flex items-center justify-center gap-1.5">
        Built with <Icon name="spark" className="h-3.5 w-3.5" /> and lots of coffee
      </span>
      <p className="mt-2 opacity-50">(c) {new Date().getFullYear()} Zerorder. All rights reserved.</p>
    </footer>
  );
}
