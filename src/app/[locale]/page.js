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

export default function Home() {
  return (
    <div className="min-h-screen w-full bg-primary flex items-center flex-col overflow-hidden">
      <Navbar />
      <main className="max-4xl w-full px-4">
        <Hero />
        <Philosophy />
        <Classes />
        <Pricing />
        <Team />
        <Testimonials />
        <Faq />
        <Location />
        <Footer />
      </main>
    </div>
  );
}
