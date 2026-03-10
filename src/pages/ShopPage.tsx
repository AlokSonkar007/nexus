import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, Grid3X3, LayoutList, SlidersHorizontal, X, ChevronDown } from 'lucide-react';
import ScrollReveal, { StaggerContainer, StaggerItem } from '../components/ScrollReveal';
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data/products';

interface ShopPageProps {
  onNavigate: (page: string, id?: number) => void;
  filter?: string;
}

export default function ShopPage({ onNavigate, filter }: ShopPageProps) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('featured');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 3000]);
  const [showFilters, setShowFilters] = useState(false);
  const [gridCols, setGridCols] = useState(4);

  const pageTitle = useMemo(() => {
    switch (filter) {
      case 'bestsellers': return 'Best Sellers';
      case 'newarrivals': return 'New Arrivals';
      case 'deals': return 'Deals & Offers';
      default: return 'All Products';
    }
  }, [filter]);

  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    if (filter === 'bestsellers') filtered = filtered.filter(p => p.badge === 'Best Seller');
    else if (filter === 'newarrivals') filtered = filtered.filter(p => p.badge === 'New Arrival');
    else if (filter === 'deals') filtered = filtered.filter(p => p.originalPrice || p.badge === 'Sale');

    if (selectedCategory !== 'All') {
      filtered = filtered.filter(p => p.category === selectedCategory);
    }

    filtered = filtered.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

    switch (sortBy) {
      case 'price-asc': filtered.sort((a, b) => a.price - b.price); break;
      case 'price-desc': filtered.sort((a, b) => b.price - a.price); break;
      case 'rating': filtered.sort((a, b) => b.rating - a.rating); break;
      case 'reviews': filtered.sort((a, b) => b.reviews - a.reviews); break;
      default: break;
    }

    return filtered;
  }, [selectedCategory, sortBy, priceRange, filter]);

  return (
    <div className="min-h-screen pt-24 md:pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mb-12">
            <div className="flex items-center gap-2 text-sm text-gray-400 mb-4">
              <button onClick={() => onNavigate('home')} className="hover:text-white transition-colors">Home</button>
              <span>/</span>
              <span className="text-white">{pageTitle}</span>
            </div>
            <h1 className="font-display font-bold text-4xl md:text-5xl">
              {pageTitle === 'All Products' ? (
                <>All <span className="gradient-text">Products</span></>
              ) : (
                <span className="gradient-text">{pageTitle}</span>
              )}
            </h1>
            <p className="text-gray-400 mt-3">{filteredProducts.length} products found</p>
          </div>
        </ScrollReveal>

        <ScrollReveal animation="fadeUp" delay={0.1}>
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-2 overflow-x-auto pb-2">
              {['All', ...categories.map(c => c.name)].map((cat) => (
                <motion.button
                  key={cat}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                    selectedCategory === cat
                      ? 'bg-gradient-to-r from-neon-purple to-neon-pink text-white'
                      : 'glass text-gray-400 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {cat}
                </motion.button>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none pl-4 pr-10 py-2.5 glass rounded-xl text-sm bg-transparent text-gray-300 focus:outline-none focus:border-neon-purple/50 cursor-pointer"
                >
                  <option value="featured" className="bg-dark-800">Featured</option>
                  <option value="price-asc" className="bg-dark-800">Price: Low to High</option>
                  <option value="price-desc" className="bg-dark-800">Price: High to Low</option>
                  <option value="rating" className="bg-dark-800">Highest Rated</option>
                  <option value="reviews" className="bg-dark-800">Most Reviews</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>

              <button
                onClick={() => setShowFilters(!showFilters)}
                className="p-2.5 glass rounded-xl hover:bg-white/10 transition-colors lg:hidden"
              >
                <SlidersHorizontal className="w-4 h-4" />
              </button>

              <div className="hidden sm:flex items-center gap-1 glass rounded-xl p-1">
                {[3, 4].map(cols => (
                  <button
                    key={cols}
                    onClick={() => setGridCols(cols)}
                    className={`p-2 rounded-lg transition-colors ${gridCols === cols ? 'bg-white/10' : 'hover:bg-white/5'}`}
                  >
                    {cols === 3 ? <LayoutList className="w-4 h-4" /> : <Grid3X3 className="w-4 h-4" />}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>

        <div className="flex gap-8">
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, x: -20, width: 0 }}
                animate={{ opacity: 1, x: 0, width: 256 }}
                exit={{ opacity: 0, x: -20, width: 0 }}
                className="shrink-0 hidden lg:block"
              >
                <div className="glass rounded-2xl p-6 sticky top-28">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="font-display font-semibold flex items-center gap-2">
                      <Filter className="w-4 h-4" /> Filters
                    </h3>
                    <button onClick={() => setShowFilters(false)} className="p-1 hover:bg-white/10 rounded-lg transition-colors">
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <h4 className="text-sm font-semibold mb-3">Price Range</h4>
                      <input
                        type="range"
                        min="0"
                        max="3000"
                        value={priceRange[1]}
                        onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                        className="w-full accent-purple-500"
                      />
                      <div className="flex justify-between text-xs text-gray-400 mt-1">
                        <span>$0</span>
                        <span>${priceRange[1].toLocaleString()}</span>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold mb-3">Rating</h4>
                      {[4.5, 4.0, 3.5].map(r => (
                        <button key={r} className="flex items-center gap-2 w-full py-1.5 text-sm text-gray-400 hover:text-white transition-colors">
                          <span>★ {r}+</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex-1">
            <StaggerContainer
              className={`grid grid-cols-1 sm:grid-cols-2 ${
                gridCols === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'
              } gap-6`}
              staggerDelay={0.06}
            >
              {filteredProducts.map((product) => (
                <StaggerItem key={product.id}>
                  <ProductCard product={product} onNavigate={onNavigate} />
                </StaggerItem>
              ))}
            </StaggerContainer>

            {filteredProducts.length === 0 && (
              <div className="text-center py-20">
                <p className="text-gray-400 text-lg">No products found matching your criteria.</p>
                <button
                  onClick={() => { setSelectedCategory('All'); setPriceRange([0, 3000]); }}
                  className="mt-4 px-6 py-3 glass rounded-xl text-sm hover:bg-white/10 transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
