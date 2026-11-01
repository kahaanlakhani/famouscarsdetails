import { Gauge, Zap, Timer } from 'lucide-react';
import type { Car } from '@/data/cars';

interface CarCardProps {
  car: Car;
  onClick: () => void;
  index: number;
}

export default function CarCard({ car, onClick, index }: CarCardProps) {
  return (
    <article
      onClick={onClick}
      className="group relative bg-ink-900 rounded-2xl overflow-hidden cursor-pointer border border-ink-800 hover:border-ink-700 transition-all duration-500 card-glow animate-fade-in-up"
      style={{ animationDelay: `${index * 0.08}s` }}
    >
      {/* Image */}
      <div className="relative h-56 sm:h-64 overflow-hidden">
        <img
          src={car.image}
          alt={`${car.manufacturer} ${car.name}`}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/20 to-transparent" />
        <span className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-ink-950/80 backdrop-blur-sm border border-ink-700 text-xs font-medium text-gray-300">
          {car.category}
        </span>
        <span className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-rose-500/90 backdrop-blur-sm text-xs font-bold text-white">
          {car.year}
        </span>
      </div>

      {/* Body */}
      <div className="p-6">
        <p className="text-sm font-medium text-rose-500 mb-1">{car.manufacturer}</p>
        <h3 className="font-display font-bold text-2xl text-white mb-2 group-hover:text-rose-400 transition-colors">
          {car.name}
        </h3>
        <p className="text-sm text-gray-500 mb-5 leading-relaxed line-clamp-2">
          {car.tagline}
        </p>

        {/* Quick stats */}
        <div className="flex items-center gap-4 pt-4 border-t border-ink-800">
          <div className="flex items-center gap-1.5">
            <Zap className="w-4 h-4 text-rose-500" />
            <span className="text-sm font-semibold text-gray-300">{car.horsepower}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Timer className="w-4 h-4 text-rose-500" />
            <span className="text-sm font-semibold text-gray-300">{car.zeroToSixty}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Gauge className="w-4 h-4 text-rose-500" />
            <span className="text-sm font-semibold text-gray-300">{car.topSpeed}</span>
          </div>
        </div>
      </div>
    </article>
  );
}
