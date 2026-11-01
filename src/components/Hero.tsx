import { ChevronDown, Zap, Gauge, Trophy } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';

interface HeroProps {
  onExplore: () => void;
}

export default function Hero({ onExplore }: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden hero-gradient">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/27968215/pexels-photo-27968215.jpeg?auto=compress&cs=tinysrgb&h=1200&w=1920"
          alt="Dark moody sports car"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-950/60 via-ink-950/80 to-ink-950" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-transparent to-ink-950/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 w-full">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-500/10 border border-rose-500/20 mb-8 animate-fade-in">
            <Zap className="w-4 h-4 text-rose-500" />
            <span className="text-sm font-medium text-rose-400 tracking-wide">
              {siteConfig.badge}
            </span>
          </div>

          <h1 className="font-display font-extrabold text-5xl sm:text-6xl lg:text-8xl leading-[0.95] tracking-tight text-white animate-fade-in-up">
            {siteConfig.tagline.split(' ').slice(0, -2).join(' ')}<br />
            {siteConfig.tagline.split(' ').slice(-2, -1)[0]} <span className="text-rose-500">{siteConfig.tagline.split(' ').slice(-1)[0]}</span>
          </h1>

          <p className="mt-8 text-lg sm:text-xl text-gray-400 max-w-xl leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            {siteConfig.description}
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <button
              onClick={onExplore}
              className="group inline-flex items-center gap-2 px-8 py-4 bg-rose-500 hover:bg-rose-450 text-white font-semibold rounded-xl transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_30px_-5px_rgba(244,63,94,0.5)]"
            >
              Explore {siteConfig.accent.charAt(0) + siteConfig.accent.slice(1).toLowerCase()}
              <ChevronDown className="w-5 h-5 group-hover:translate-y-0.5 transition-transform" />
            </button>
            <div className="flex items-center gap-6 text-sm">
              <div className="flex items-center gap-2 text-gray-400">
                <Gauge className="w-5 h-5 text-rose-500" />
                <span>1600 hp max</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <Trophy className="w-5 h-5 text-rose-500" />
                <span>Nürburgring record</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <ChevronDown className="w-6 h-6 text-gray-600 animate-bounce" />
      </div>
    </section>
  );
}
