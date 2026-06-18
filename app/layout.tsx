import type { Metadata } from 'next';
import '../styles/globals.css';

export const metadata: Metadata = {
  title: 'Zerorder - Dev & Network Owner',
  description:
    'Full-stack developer, Minecraft server admin, Discord bot engineer, and custom API builder. Crafting digital universes one line of code at a time.',
  keywords: ['Minecraft', 'Discord Bot', 'Plugin Dev', 'API', 'Spigot', 'Groq', 'Next.js'],
  authors: [{ name: 'Zerorder' }],
  openGraph: {
    title: 'Zerorder - Dev & Network Owner',
    description: 'Portfolio of Zerorder: Minecraft networks, Discord bots with AI, and custom APIs.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
