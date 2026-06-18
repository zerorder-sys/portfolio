/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        mono: ['DM Mono', 'monospace'],
      },
      colors: {
        'accent-purple': '#FF3D00',
        'accent-teal':   '#FFB000',
        'accent-red':    '#FF1744',
        'space':         '#050818',
      },
      backgroundImage: {
        'glass-gradient':    'linear-gradient(135deg, rgba(255,255,255,0.07), rgba(255,255,255,0.02))',
        'hero-gradient':     'linear-gradient(135deg, #FF3D00, #FF1744)',
        'purple-teal':       'linear-gradient(135deg, #FF3D00 0%, #FF1744 100%)',
        'teal-blue':         'linear-gradient(135deg, #FFB000, #FF3D00)',
        'amber-fade':        'linear-gradient(90deg, #FACC15, transparent)',
        'purple-fade':       'linear-gradient(90deg, #FF3D00, transparent)',
        'teal-fade':         'linear-gradient(90deg, #FFB000, transparent)',
        'red-fade':          'linear-gradient(90deg, #FF1744, transparent)',
        'orb-purple':        'radial-gradient(circle, #FF3D00, transparent 70%)',
        'orb-teal':          'radial-gradient(circle, #FFB000, transparent 70%)',
        'orb-red':           'radial-gradient(circle, #FF1744, transparent 70%)',
      },
      backdropBlur: {
        xs: '4px',
        sm: '8px',
        md: '16px',
        lg: '24px',
        xl: '32px',
      },
      animation: {
        'drift':       'drift 12s ease-in-out infinite alternate',
        'pulse-dot':   'pulseDot 1.5s ease-in-out infinite',
        'twinkle':     'twinkle 3s ease-in-out infinite alternate',
        'bar-bounce':  'barBounce 1.5s ease-in-out infinite alternate',
        'scroll-line': 'scrollPulse 1.5s ease-in-out infinite',
        'float':       'float 6s ease-in-out infinite',
      },
      keyframes: {
        drift: {
          '0%':   { transform: 'translate(0, 0) scale(1)' },
          '100%': { transform: 'translate(30px, 30px) scale(1.1)' },
        },
        pulseDot: {
          '0%, 100%': { transform: 'scale(1)', opacity: '1' },
          '50%':       { transform: 'scale(1.4)', opacity: '0.6' },
        },
        twinkle: {
          '0%':   { opacity: '0.1' },
          '100%': { opacity: '0.8' },
        },
        barBounce: {
          '0%':   { transform: 'scaleY(0.4)' },
          '100%': { transform: 'scaleY(1)' },
        },
        scrollPulse: {
          '0%, 100%': { transform: 'scaleY(1)' },
          '50%':       { transform: 'scaleY(0.6)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':       { transform: 'translateY(-12px)' },
        },
      },
      boxShadow: {
        'glass':       '0 8px 32px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255,255,255,0.1)',
        'glass-hover': '0 12px 40px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255,255,255,0.15)',
        'glow-purple': '0 0 30px rgba(255, 61, 0, 0.4)',
        'glow-teal':   '0 0 30px rgba(255, 176, 0, 0.4)',
        'glow-red':    '0 0 30px rgba(255, 23, 68, 0.4)',
      },
    },
  },
  plugins: [],
};
