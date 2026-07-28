# Zerorder Portfolio

A high-performance Next.js 15 portfolio with Glassmorphism design, Framer Motion animations, and a deep space aesthetic.

## Tech Stack
- **Next.js 15** (App Router) + TypeScript
- **Tailwind CSS** with custom glass gradients
- **Framer Motion** for scroll-triggered animations

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run dev server
npm run dev

# 3. Open http://localhost:3000
```

## Build for Production
```bash
npm run build
npm start
```

## Project Structure
```
zerorder-portfolio/
├── app/
│   ├── layout.tsx        # Root layout + metadata
│   └── page.tsx          # Main page
├── components/
│   ├── Background.tsx    # Animated orbs + stars
│   ├── Navbar.tsx        # Sticky glass nav
│   ├── Hero.tsx          # Hero section
│   ├── TechStack.tsx     # Bento grid tech stack
│   ├── Projects.tsx      # Project cards
│   ├── LiveStats.tsx     # Animated live status cards
│   ├── Contact.tsx       # Glass contact form
│   ├── Footer.tsx        # Footer
│   └── ScrollReveal.tsx  # Intersection observer hook
├── styles/
│   └── globals.css       # Tailwind + glass utilities + keyframes
├── tailwind.config.js    # Custom glass gradients, animations, colors
├── next.config.ts
├── tsconfig.json
└── package.json
```

## Customization

### Colors (tailwind.config.js)
```js
colors: {
  'accent-purple': '#6C63FF',
  'accent-teal':   '#00FFCC',
  'accent-red':    '#FF6B6B',
  'space':         '#050818',
}
```

### Glass Effect Classes (globals.css)
- `.glass-card` — frosted glass card with hover lift
- `.gradient-text` — purple→teal gradient text
- `.live-badge` — pulsing live indicator
- `.proficiency-bar` / `.proficiency-fill` — animated skill bars

### Updating Live Stats (LiveStats.tsx)
Replace the placeholder numbers with a real API call:
```ts
// Example: fetch your Minecraft server status
const res = await fetch('https://api.mcsrvstat.us/2/play.zerorder.net');
const data = await res.json();
// data.players.online
```

### Updating Contact Links (Contact.tsx)
Edit `contactLinks` array with your real Discord invite, GitHub URL, and email.
#
