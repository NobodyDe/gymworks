import Hero from '@/components/layout/hero';
import Navbar from '@/components/layout/navbar';
import Philosophy from '@/components/layout/philosophy';
import Classes from '@/components/layout/classes';
import Pricing from '@/components/layout/pricing';
import Team from '@/components/layout/team';
import Testimonials from '@/components/layout/testimonials';
import Faq from '@/components/layout/faq';
import Location from '@/components/layout/location';
import Footer from '@/components/layout/footer';
import SidePanels from '@/components/layout/side-panels';
import ScrollReveal from '@/components/ui/scroll-reveal';

export default function Home() {
  return (
    <div className="page-shell min-h-dvh w-full bg-primary flex items-center flex-col overflow-x-clip">
      <SidePanels />
      <Navbar />
      <main className="relative z-10 w-full max-w-[1120px] px-4 sm:px-6 lg:px-8">
        <Hero />
        <ScrollReveal animation="scale-in">
          <Philosophy />
        </ScrollReveal>
        <ScrollReveal animation="fade-up" delay={100}>
          <Classes />
        </ScrollReveal>
        <ScrollReveal animation="fade-up">
          <Pricing />
        </ScrollReveal>
        <ScrollReveal animation="fade-up">
          <Team />
        </ScrollReveal>
        <ScrollReveal animation="fade-in" delay={100}>
          <Testimonials />
        </ScrollReveal>
        <ScrollReveal animation="fade-up">
          <Faq />
        </ScrollReveal>
        <ScrollReveal animation="fade-up">
          <Location />
        </ScrollReveal>
        <Footer />
      </main>
    </div>
  );
}
