import { motion } from 'framer-motion';
import { ArrowRight, Star, Truck, Shield, RotateCcw, Headphones, ChevronRight, Sparkles, TrendingUp, Zap, Clock } from 'lucide-react';
import ScrollReveal, { StaggerContainer, StaggerItem } from '../components/ScrollReveal';
import ProductCard from '../components/ProductCard';
import { products, categories, testimonials, getBestSellers, getNewArrivals } from '../data/products';

interface HomePageProps {
  onNavigate: (page: string, id?: number) => void;
}

function HeroSection({ onNavigate }: HomePageProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden hero-gradient grid-pattern">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-purple/20 rounded-full blur-[128px] animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-blue/15 rounded-full blur-[128px] animate-pulse-glow" style={{ animationDelay: '1.5s' }} />
      <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-neon-pink/10 rounded-full blur-[100px] animate-pulse-glow" style={{ animationDelay: '3s' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full mb-8"
            >
              <Sparkles className="w-4 h-4 text-neon-purple" />
              <span className="text-sm font-medium text-gray-300">The Future of Technology Shopping</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-display font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.1] mb-6"
            >
              Discover
              <br />
              <span className="gradient-text">Tomorrow's</span>
              <br />
              Tech Today
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-gray-400 text-base sm:text-lg max-w-md mb-10 leading-relaxed"
            >
              Explore cutting-edge gadgets and devices designed to push the boundaries of what's possible. Welcome to the next era.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(168, 85, 247, 0.4)' }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onNavigate('shop')}
                className="px-8 py-4 bg-gradient-to-r from-neon-purple to-neon-pink rounded-xl font-display font-bold text-base flex items-center gap-2 group"
              >
                Shop Now
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onNavigate('bestsellers')}
                className="px-8 py-4 glass rounded-xl font-display font-bold text-base hover:bg-white/10 transition-colors"
              >
                Best Sellers
              </motion.button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex items-center gap-8 mt-12"
            >
              {[
                { value: '50K+', label: 'Products' },
                { value: '200K+', label: 'Customers' },
                { value: '4.9', label: 'Rating' },
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="font-display font-bold text-xl sm:text-2xl gradient-text">{stat.value}</div>
                  <div className="text-gray-500 text-xs mt-1">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotateY: -15 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative hidden lg:block"
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-neon-purple/20 via-neon-blue/20 to-neon-pink/20 rounded-3xl blur-2xl" />
              <div className="relative neon-border rounded-3xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700&q=80"
                  alt="Hero Product"
                  className="w-full aspect-square object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900/60 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="glass-strong rounded-2xl p-5">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-semibold text-neon-purple">Featured Product</span>
                      <div className="flex items-center gap-1">
                        <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                        <span className="text-xs font-medium">4.9</span>
                      </div>
                    </div>
                    <h3 className="font-display font-bold text-lg">Quantum Pro Headphones</h3>
                    <p className="text-gray-400 text-sm mt-1">$349.99</p>
                  </div>
                </div>
              </div>
            </div>

            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-6 -right-6 glass-strong rounded-2xl p-4 glow-purple"
            >
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-neon-purple/20 flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 text-neon-purple" />
                </div>
                <div>
                  <p className="text-[10px] text-gray-400">This Week</p>
                  <p className="text-sm font-bold">+250% Sales</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute -bottom-4 -left-6 glass-strong rounded-2xl p-4 glow-blue"
            >
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-neon-blue/20 flex items-center justify-center">
                  <Zap className="w-4 h-4 text-neon-blue" />
                </div>
                <div>
                  <p className="text-[10px] text-gray-400">Free Shipping</p>
                  <p className="text-sm font-bold">On All Orders</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark-900 to-transparent" />
    </section>
  );
}

function FeaturesBar() {
  const features = [
    { icon: Truck, title: 'Free Shipping', desc: 'On orders over $50' },
    { icon: Shield, title: 'Secure Payment', desc: '256-bit encryption' },
    { icon: RotateCcw, title: '30-Day Returns', desc: 'No questions asked' },
    { icon: Headphones, title: '24/7 Support', desc: 'Always here to help' },
  ];

  return (
    <section className="py-8 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <StaggerContainer className="grid grid-cols-2 lg:grid-cols-4 gap-6" staggerDelay={0.1}>
          {features.map((f, i) => (
            <StaggerItem key={i}>
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-neon-purple/20 to-neon-blue/20 flex items-center justify-center group-hover:from-neon-purple/30 group-hover:to-neon-blue/30 transition-colors shrink-0">
                  <f.icon className="w-5 h-5 text-neon-purple" />
                </div>
                <div>
                  <h4 className="font-semibold text-sm">{f.title}</h4>
                  <p className="text-gray-400 text-xs">{f.desc}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}

function CategoriesSection({ onNavigate }: HomePageProps) {
  return (
    <section className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex items-end justify-between mb-12">
            <div>
              <span className="text-neon-purple text-sm font-semibold uppercase tracking-wider">Browse</span>
              <h2 className="font-display font-bold text-3xl md:text-4xl mt-2">Shop by Category</h2>
            </div>
            <button onClick={() => onNavigate('shop')} className="hidden sm:flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors group">
              View All <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </ScrollReveal>

        <StaggerContainer className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4" staggerDelay={0.08}>
          {categories.map((cat) => (
            <StaggerItem key={cat.id}>
              <motion.button
                whileHover={{ y: -5, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onNavigate('shop')}
                className="relative w-full group overflow-hidden rounded-2xl aspect-[3/4]"
              >
                <img src={cat.image} alt={cat.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/40 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="text-3xl mb-2 block">{cat.icon}</span>
                  <h3 className="font-display font-bold text-sm">{cat.name}</h3>
                  <p className="text-gray-400 text-[11px]">{cat.count} products</p>
                </div>
              </motion.button>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}

function BestSellersSection({ onNavigate }: HomePageProps) {
  const bestSellers = getBestSellers();

  return (
    <section className="py-20 md:py-28 relative">
      <div className="absolute inset-0 hero-gradient opacity-50 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <ScrollReveal>
          <div className="flex items-end justify-between mb-12">
            <div>
              <span className="text-amber-400 text-sm font-semibold uppercase tracking-wider flex items-center gap-2">
                <TrendingUp className="w-4 h-4" /> Trending
              </span>
              <h2 className="font-display font-bold text-3xl md:text-4xl mt-2">Best Sellers</h2>
              <p className="text-gray-400 mt-2 max-w-md">Our most popular products based on sales. Updated hourly.</p>
            </div>
            <button onClick={() => onNavigate('bestsellers')} className="hidden sm:flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors group">
              View All <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </ScrollReveal>

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" staggerDelay={0.1}>
          {bestSellers.map((product) => (
            <StaggerItem key={product.id}>
              <ProductCard product={product} onNavigate={onNavigate} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}

function PromoBanner({ onNavigate }: HomePageProps) {
  return (
    <section className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal animation="scale">
          <div className="relative overflow-hidden rounded-3xl">
            <div className="absolute inset-0 bg-gradient-to-r from-neon-purple/30 via-neon-blue/20 to-neon-pink/30" />
            <div className="absolute inset-0 grid-pattern opacity-50" />
            <div className="relative px-8 py-16 md:px-16 md:py-24 flex flex-col md:flex-row items-center gap-8">
              <div className="flex-1 text-center md:text-left">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full mb-6">
                  <Clock className="w-4 h-4 text-neon-green" />
                  <span className="text-sm font-semibold text-neon-green">Limited Time Offer</span>
                </div>
                <h2 className="font-display font-bold text-3xl md:text-5xl mb-4">
                  Up to <span className="gradient-text">40% Off</span>
                </h2>
                <p className="text-gray-300 text-base md:text-lg mb-8 max-w-md">
                  Don't miss our biggest sale of the season. Premium tech at unbeatable prices.
                </p>
                <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                  <div className="flex gap-3">
                    {[
                      { value: '02', label: 'Days' },
                      { value: '14', label: 'Hours' },
                      { value: '36', label: 'Mins' },
                      { value: '52', label: 'Secs' },
                    ].map((t, i) => (
                      <div key={i} className="text-center">
                        <div className="w-14 h-14 glass-strong rounded-xl flex items-center justify-center font-display font-bold text-xl">{t.value}</div>
                        <span className="text-[10px] text-gray-400 mt-1">{t.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => onNavigate('deals')}
                  className="mt-8 px-8 py-4 bg-white text-dark-900 rounded-xl font-display font-bold text-base hover:bg-gray-100 transition-colors inline-flex items-center gap-2"
                >
                  Shop the Sale <ArrowRight className="w-5 h-5" />
                </motion.button>
              </div>
              <div className="w-full md:w-80 lg:w-96 shrink-0">
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <img
                    src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80"
                    alt="Sale Product"
                    className="w-full rounded-2xl shadow-2xl shadow-neon-purple/20"
                  />
                </motion.div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

function NewArrivalsSection({ onNavigate }: HomePageProps) {
  const newArrivals = getNewArrivals();

  return (
    <section className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex items-end justify-between mb-12">
            <div>
              <span className="text-neon-blue text-sm font-semibold uppercase tracking-wider flex items-center gap-2">
                <Sparkles className="w-4 h-4" /> Just Landed
              </span>
              <h2 className="font-display font-bold text-3xl md:text-4xl mt-2">New Arrivals</h2>
              <p className="text-gray-400 mt-2 max-w-md">The latest and greatest products fresh to our collection.</p>
            </div>
            <button onClick={() => onNavigate('newarrivals')} className="hidden sm:flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors group">
              View All <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </ScrollReveal>

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" staggerDelay={0.1}>
          {newArrivals.map((product) => (
            <StaggerItem key={product.id}>
              <ProductCard product={product} onNavigate={onNavigate} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section className="py-20 md:py-28 relative">
      <div className="absolute inset-0 hero-gradient opacity-30 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="text-neon-pink text-sm font-semibold uppercase tracking-wider">Testimonials</span>
            <h2 className="font-display font-bold text-3xl md:text-4xl mt-2">Loved by Thousands</h2>
            <p className="text-gray-400 mt-3 max-w-md mx-auto">See what our customers have to say about their experience.</p>
          </div>
        </ScrollReveal>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" staggerDelay={0.1}>
          {testimonials.map((t) => (
            <StaggerItem key={t.id}>
              <div className="glass rounded-2xl p-6 h-full flex flex-col card-hover">
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-gray-300 text-sm leading-relaxed flex-1">"{t.text}"</p>
                <div className="flex items-center gap-3 mt-6 pt-4 border-t border-white/5">
                  <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <h4 className="font-semibold text-sm">{t.name}</h4>
                    <p className="text-gray-400 text-xs">{t.role}</p>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}

function AllProductsPreview({ onNavigate }: HomePageProps) {
  return (
    <section className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-12">
            <span className="text-neon-green text-sm font-semibold uppercase tracking-wider">Explore</span>
            <h2 className="font-display font-bold text-3xl md:text-4xl mt-2">Featured Products</h2>
            <p className="text-gray-400 mt-3 max-w-md mx-auto">Hand-picked selection of our finest products.</p>
          </div>
        </ScrollReveal>

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" staggerDelay={0.08}>
          {products.slice(4, 12).map((product) => (
            <StaggerItem key={product.id}>
              <ProductCard product={product} onNavigate={onNavigate} />
            </StaggerItem>
          ))}
        </StaggerContainer>

        <ScrollReveal animation="fadeUp" delay={0.3}>
          <div className="text-center mt-12">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onNavigate('shop')}
              className="px-10 py-4 neon-border rounded-xl font-display font-bold text-base hover:bg-white/5 transition-colors inline-flex items-center gap-2"
            >
              View All Products <ArrowRight className="w-5 h-5" />
            </motion.button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

function NewsletterSection() {
  return (
    <section className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal animation="scale">
          <div className="relative overflow-hidden rounded-3xl neon-border">
            <div className="absolute inset-0 hero-gradient" />
            <div className="relative px-8 py-16 md:px-16 md:py-20 text-center">
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute top-10 right-10 w-32 h-32 border border-neon-purple/20 rounded-full hidden md:block"
              />
              <motion.div
                animate={{ rotate: [360, 0] }}
                transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
                className="absolute bottom-10 left-10 w-24 h-24 border border-neon-blue/20 rounded-full hidden md:block"
              />

              <Sparkles className="w-10 h-10 text-neon-purple mx-auto mb-6" />
              <h2 className="font-display font-bold text-3xl md:text-4xl mb-4">
                Stay in the <span className="gradient-text">Loop</span>
              </h2>
              <p className="text-gray-400 max-w-md mx-auto mb-8">
                Subscribe to get exclusive access to new launches, limited drops, and member-only deals.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="flex-1 px-6 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-neon-purple/50 focus:ring-1 focus:ring-neon-purple/30 transition-all"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-gradient-to-r from-neon-purple to-neon-pink rounded-xl font-display font-bold text-base hover:opacity-90 transition-opacity whitespace-nowrap"
                >
                  Subscribe
                </motion.button>
              </div>
              <p className="text-gray-500 text-xs mt-4">No spam, ever. Unsubscribe anytime.</p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

export default function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div>
      <HeroSection onNavigate={onNavigate} />
      <FeaturesBar />
      <CategoriesSection onNavigate={onNavigate} />
      <BestSellersSection onNavigate={onNavigate} />
      <PromoBanner onNavigate={onNavigate} />
      <NewArrivalsSection onNavigate={onNavigate} />
      <AllProductsPreview onNavigate={onNavigate} />
      <TestimonialsSection />
      <NewsletterSection />
    </div>
  );
}
