import Background from '@/components/Background';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import TechStack from '@/components/TechStack';
import Projects from '@/components/Projects';
import LiveStats from '@/components/LiveStats';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import ScrollReveal from '@/components/ScrollReveal';

export default function Home() {
  return (
    <>
      <Background />
      <Navbar />
      <ScrollReveal />
      <main className="relative z-10">
        <Hero />
        <TechStack />
        <Projects />
        <LiveStats />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
