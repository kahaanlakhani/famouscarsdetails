import { cars } from '@/data/cars';
import type { Car } from '@/data/cars';

interface GalleryProps {
  onSelectCar: (car: Car) => void;
}

export default function Gallery({ onSelectCar }: GalleryProps) {
  const galleryImages = cars.flatMap((car) =>
    car.gallery.slice(0, 2).map((img) => ({ img, car }))
  );

  return (
    <section id="gallery" className="py-24 lg:py-32 bg-ink-900/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="mb-14">
          <p className="text-sm font-semibold text-rose-500 tracking-widest uppercase mb-3">
            Visual Feast
          </p>
          <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight">
            Photo Gallery
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
          {galleryImages.map((item, index) => (
            <button
              key={index}
              onClick={() => onSelectCar(item.car)}
              className={`relative overflow-hidden rounded-2xl group ${
                index === 0 || index === 5 ? 'col-span-2 row-span-2' : ''
              }`}
            >
              <img
                src={item.img}
                alt={`${item.car.manufacturer} ${item.car.name}`}
                className={`w-full ${index === 0 || index === 5 ? 'h-full min-h-[300px]' : 'h-48 sm:h-56'} object-cover transition-transform duration-700 group-hover:scale-110`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 p-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                <p className="text-xs text-rose-400 font-medium">{item.car.manufacturer}</p>
                <p className="text-white font-display font-bold text-sm">{item.car.name}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
