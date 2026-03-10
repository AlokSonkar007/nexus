import { Zap, ArrowRight } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export default function Footer({ onNavigate }: { onNavigate: (page: string) => void }) {
  return (
    <footer className="relative bg-dark-900 border-t border-white/5 pt-20 pb-8">
      <div className="absolute inset-0 hero-gradient opacity-30 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="lg:col-span-1">
              <button onClick={() => onNavigate('home')} className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-neon-blue via-neon-purple to-neon-pink flex items-center justify-center">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <span className="font-display font-bold text-2xl">NEX<span className="gradient-text">US</span></span>
              </button>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                The future of shopping is here. Discover cutting-edge technology products designed for tomorrow, available today.
              </p>
              <div className="flex gap-3">
                {['𝕏', 'in', 'IG', 'YT'].map((s, i) => (
                  <button key={i} className="w-10 h-10 rounded-xl glass hover:bg-white/10 flex items-center justify-center text-sm font-bold text-gray-400 hover:text-white transition-colors">
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-display font-semibold text-lg mb-6">Shop</h4>
              <ul className="space-y-3">
                {['All Products', 'Best Sellers', 'New Arrivals', 'Deals & Offers', 'Gift Cards'].map((item) => (
                  <li key={item}>
                    <button onClick={() => onNavigate('shop')} className="text-gray-400 hover:text-white text-sm transition-colors flex items-center gap-2 group">
                      <ArrowRight className="w-3 h-3 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-display font-semibold text-lg mb-6">Support</h4>
              <ul className="space-y-3">
                {['Help Center', 'Shipping Info', 'Returns & Exchanges', 'Order Tracking', 'Contact Us'].map((item) => (
                  <li key={item}>
                    <button className="text-gray-400 hover:text-white text-sm transition-colors flex items-center gap-2 group">
                      <ArrowRight className="w-3 h-3 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-display font-semibold text-lg mb-6">Newsletter</h4>
              <p className="text-gray-400 text-sm mb-4">Get exclusive deals and first access to new products.</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-1 px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:border-neon-purple/50 transition-all"
                />
                <button className="px-4 py-2.5 bg-gradient-to-r from-neon-purple to-neon-pink rounded-xl text-sm font-semibold hover:opacity-90 transition-opacity">
                  Join
                </button>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {['Visa', 'MC', 'Amex', 'PayPal'].map((p) => (
                  <span key={p} className="px-3 py-1.5 glass rounded-lg text-[10px] font-bold text-gray-400">{p}</span>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-xs">© 2025 NEXUS. All rights reserved. Built for the future.</p>
          <div className="flex gap-6">
            {['Privacy', 'Terms', 'Cookies'].map((item) => (
              <button key={item} className="text-gray-500 hover:text-gray-300 text-xs transition-colors">{item}</button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
