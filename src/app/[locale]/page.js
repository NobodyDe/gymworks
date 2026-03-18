import Hero from '@/components/layout/hero';
import Navbar from '@/components/layout/navbar';

export default function Home() {
  return (
    <div className="min-h-screen w-full bg-primary flex items-center flex-col overflow-hidden">
      <Navbar />
      <main className="max-4xl w-full">
        <Hero />
      </main>
    </div>
  );
}
