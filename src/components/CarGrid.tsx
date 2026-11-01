import { useMemo, useState } from 'react';
import { cars, categories } from '@/data/cars';
import type { Car } from '@/data/cars';
import CarCard from './CarCard';

interface CarGridProps {
  onSelectCar: (car: Car) => void;
}

export default function CarGrid({ onSelectCar }: CarGridProps) {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredCars = useMemo(() => {
    if (activeCategory === 'All') return cars;
    return cars.filter((c) => c.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="garage" className="relative py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Section header */}
        <div className="mb-14">
          <p className="text-sm font-semibold text-rose-500 tracking-widest uppercase mb-3">
            The Collection
          </p>
          <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight">
            Inside the Garage
          </h2>
          <p className="mt-4 text-lg text-gray-500 max-w-2xl">
            Every car tells a story of ambition, speed, and engineering
            obsession. Tap any card to dive into the full spec sheet.
          </p>
        </div>

        {/* Category filter */}
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-rose-500 text-white shadow-[0_0_20px_-5px_rgba(244,63,94,0.5)]'
                  : 'bg-ink-850 text-gray-400 hover:bg-ink-800 hover:text-white border border-ink-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredCars.map((car, index) => (
            <CarCard
              key={car.id}
              car={car}
              onClick={() => onSelectCar(car)}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
