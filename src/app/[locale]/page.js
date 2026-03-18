import Hero from '@/components/layout/hero';
import Navbar from '@/components/layout/navbar';

export default function Home() {
  return (
    <div className="h-screen w-screen bg-primary flex items-center flex-col">
      <Navbar />
      <Hero />
    </div>
  );
}
