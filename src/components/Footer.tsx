import { Gauge, Github, Twitter, Instagram } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';

export default function Footer() {
  return (
    <footer className="border-t border-ink-800 bg-ink-950">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-10 h-10 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center">
                <Gauge className="w-5 h-5 text-rose-500" strokeWidth={2.5} />
              </div>
              <span className="font-display font-bold text-xl tracking-tight text-white">
                {siteConfig.name}<span className="text-rose-500">{siteConfig.accent}</span>
              </span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
              {siteConfig.footerTagline}
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-display font-bold text-white mb-4">Explore</h4>
            <ul className="space-y-2.5">
              {['Legends', 'Garage', 'Specs', 'Gallery'].map((item) => (
                <li key={item}>
                  <button
                    onClick={() => {
                      const el = document.getElementById(item.toLowerCase());
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="text-sm text-gray-500 hover:text-rose-400 transition-colors"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-display font-bold text-white mb-4">Connect</h4>
            <div className="flex gap-3">
              {[Github, Twitter, Instagram].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-xl bg-ink-850 border border-ink-800 flex items-center justify-center text-gray-500 hover:text-rose-500 hover:border-rose-500/30 transition-all"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-ink-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-600">
            Built with passion for automotive excellence.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-6">
            <p className="text-sm text-gray-600">
              {siteConfig.copyright}
            </p>
            <p className="text-sm text-gray-600">
              Crafted by <span className="text-gray-400 font-medium">Kahaan Lakhani</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
