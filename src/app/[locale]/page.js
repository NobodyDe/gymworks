import Hero from '@/components/layout/hero';
import Navbar from '@/components/layout/navbar';
import Philosophy from '@/components/layout/philosophy';
import Classes from '@/components/layout/classes';
import Pricing from '@/components/layout/pricing';

export default function Home() {
  return (
    <div className="min-h-screen w-full bg-primary flex items-center flex-col overflow-hidden">
      <Navbar />
      <main className="max-4xl w-full">
        <Hero />
        <Philosophy />
        <Classes />
        <Pricing />
      </main>
    </div>
  );
}
