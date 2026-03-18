import Hero from '@/components/layout/hero';
import Navbar from '@/components/layout/navbar';
import Philosophy from '@/components/layout/philosophy';
import Classes from '@/components/layout/classes';
import Pricing from '@/components/layout/pricing';

export default function Home() {
  return (
    <div className="min-h-screen min-w-screen flex items-center flex-col">
      <Navbar />
      <Hero />
      <Philosophy />
      <Classes />
      <Pricing />
    </div>
  );
}
