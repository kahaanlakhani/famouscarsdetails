import { useState, useEffect } from 'react';
import { X, Zap, Gauge, Timer, DollarSign, Palette, Lightbulb, ChevronLeft, ChevronRight } from 'lucide-react';
import type { Car } from '@/data/cars';

interface CarDetailProps {
  car: Car;
  onClose: () => void;
}

export default function CarDetail({ car, onClose }: CarDetailProps) {
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setActiveImage((p) => (p + 1) % car.gallery.length);
      if (e.key === 'ArrowLeft') setActiveImage((p) => (p - 1 + car.gallery.length) % car.gallery.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [car.gallery.length, onClose]);

  const highlightStats = [
    { icon: Zap, label: 'Power', value: car.horsepower },
    { icon: Timer, label: '0-60 mph', value: car.zeroToSixty },
    { icon: Gauge, label: 'Top Speed', value: car.topSpeed },
    { icon: DollarSign, label: 'Price', value: car.price },
  ];

  return (
    <div
      className="fixed inset-0 z-[100] bg-ink-950/90 backdrop-blur-md overflow-y-auto animate-fade-in"
      onClick={onClose}
    >
      <div
        className="min-h-screen flex items-start justify-center p-4 sm:p-6 lg:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-full max-w-5xl bg-ink-900 rounded-3xl border border-ink-800 overflow-hidden animate-scale-in shadow-2xl">
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 z-20 w-11 h-11 rounded-full bg-ink-800/80 backdrop-blur-sm border border-ink-700 flex items-center justify-center text-gray-400 hover:text-white hover:bg-ink-700 transition-all"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Gallery */}
          <div className="relative h-72 sm:h-96 lg:h-[480px] bg-ink-850">
            <img
              src={car.gallery[activeImage]}
              alt={`${car.manufacturer} ${car.name}`}
              className="w-full h-full object-cover animate-fade-in"
              key={activeImage}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-transparent to-transparent" />

            {/* Gallery nav */}
            {car.gallery.length > 1 && (
              <>
                <button
                  onClick={() => setActiveImage((p) => (p - 1 + car.gallery.length) % car.gallery.length)}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-ink-950/60 backdrop-blur-sm border border-ink-700 flex items-center justify-center text-white hover:bg-ink-950/80 transition-all"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setActiveImage((p) => (p + 1) % car.gallery.length)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-ink-950/60 backdrop-blur-sm border border-ink-700 flex items-center justify-center text-white hover:bg-ink-950/80 transition-all"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>

                {/* Thumbnails */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                  {car.gallery.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImage(i)}
                      className={`w-2.5 h-2.5 rounded-full transition-all ${
                        i === activeImage ? 'bg-rose-500 w-8' : 'bg-white/40 hover:bg-white/60'
                      }`}
                    />
                  ))}
                </div>
              </>
            )}

            {/* Name overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-2">
                <span className="px-3 py-1 rounded-full bg-rose-500 text-xs font-bold text-white">
                  {car.year}
                </span>
                <span className="px-3 py-1 rounded-full bg-ink-950/80 backdrop-blur-sm border border-ink-700 text-xs font-medium text-gray-300">
                  {car.category}
                </span>
              </div>
              <p className="text-sm font-medium text-rose-400">{car.manufacturer}</p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
                {car.name}
              </h2>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 sm:p-8 lg:p-10">
            {/* Highlight stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-8">
              {highlightStats.map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="bg-ink-850 rounded-2xl p-4 sm:p-5 border border-ink-800"
                >
                  <Icon className="w-5 h-5 text-rose-500 mb-2" />
                  <p className="text-xs text-gray-500 font-medium mb-0.5">{label}</p>
                  <p className="font-display font-bold text-lg sm:text-xl text-white">{value}</p>
                </div>
              ))}
            </div>

            {/* Description */}
            <div className="mb-8">
              <h3 className="font-display font-bold text-xl text-white mb-3">The Story</h3>
              <p className="text-gray-400 leading-relaxed">{car.description}</p>
            </div>

            {/* Fun fact */}
            <div className="mb-8 flex items-start gap-4 bg-rose-500/5 border border-rose-500/15 rounded-2xl p-5">
              <div className="w-10 h-10 rounded-xl bg-rose-500/10 flex items-center justify-center shrink-0">
                <Lightbulb className="w-5 h-5 text-rose-500" />
              </div>
              <div>
                <p className="text-sm font-semibold text-rose-400 mb-1">Did You Know?</p>
                <p className="text-gray-400 text-sm leading-relaxed">{car.funFact}</p>
              </div>
            </div>

            {/* Full spec table */}
            <div className="mb-8">
              <h3 className="font-display font-bold text-xl text-white mb-4">Full Specifications</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-ink-800 rounded-2xl overflow-hidden border border-ink-800">
                {car.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="bg-ink-850 px-5 py-4 flex items-center justify-between gap-4"
                  >
                    <span className="text-sm text-gray-500 font-medium">{spec.label}</span>
                    <span className="text-sm text-white font-semibold text-right">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Meta info */}
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <Palette className="w-4 h-4 text-rose-500" />
                <span>Signature color: <span className="text-white font-medium">{car.color}</span></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
