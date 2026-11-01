import { useState, useCallback, useEffect } from 'react';
import type { Car } from '@/data/cars';
import { siteConfig } from '@/data/siteConfig';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Stats from '@/components/Stats';
import CarGrid from '@/components/CarGrid';
import Gallery from '@/components/Gallery';
import CarDetail from '@/components/CarDetail';
import Footer from '@/components/Footer';

export default function App() {
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);

  useEffect(() => {
    document.title = `${siteConfig.fullName} — ${siteConfig.tagline}`;
  }, []);

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const scrollToGarage = useCallback(() => {
    const el = document.getElementById('garage');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen bg-ink-950 text-white">
      <Navbar onLogoClick={scrollToTop} />
      <Hero onExplore={scrollToGarage} />
      <Stats />
      <CarGrid onSelectCar={setSelectedCar} />
      <Gallery onSelectCar={setSelectedCar} />
      <Footer />
      {selectedCar && (
        <CarDetail car={selectedCar} onClose={() => setSelectedCar(null)} />
      )}
    </div>
  );
}
