import { stats } from '@/data/cars';

export default function Stats() {
  return (
    <section className="relative py-20 border-y border-ink-800 bg-ink-900/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="text-center animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <p className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white">
                {stat.value}
              </p>
              <p className="mt-2 text-sm text-gray-500 font-medium tracking-wide">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
