import { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, ShoppingCart, Heart, Share2, Check, Truck, Shield, RotateCcw, ChevronRight, Minus, Plus } from 'lucide-react';
import ScrollReveal, { StaggerContainer, StaggerItem } from '../components/ScrollReveal';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';

interface ProductPageProps {
  productId: number;
  onNavigate: (page: string, id?: number) => void;
}

export default function ProductPage({ productId, onNavigate }: ProductPageProps) {
  const product = products.find(p => p.id === productId) || products[0];
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [liked, setLiked] = useState(false);
  const { addToCart } = useCart();

  const relatedProducts = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedColor);
  };

  return (
    <div className="min-h-screen pt-24 md:pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex items-center gap-2 text-sm text-gray-400 mb-8">
            <button onClick={() => onNavigate('home')} className="hover:text-white transition-colors">Home</button>
            <ChevronRight className="w-3 h-3" />
            <button onClick={() => onNavigate('shop')} className="hover:text-white transition-colors">Shop</button>
            <ChevronRight className="w-3 h-3" />
            <span className="text-white">{product.name}</span>
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          <ScrollReveal animation="fadeLeft">
            <div className="space-y-4">
              <div className="relative overflow-hidden rounded-3xl glass aspect-square group">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {product.badge && (
                  <span className="absolute top-6 left-6 px-4 py-2 bg-gradient-to-r from-neon-purple to-neon-pink rounded-full text-xs font-bold uppercase tracking-wider">
                    {product.badge}
                  </span>
                )}
                <button
                  onClick={() => setLiked(!liked)}
                  className="absolute top-6 right-6 p-3 glass-strong rounded-xl hover:bg-white/20 transition-colors"
                >
                  <Heart className={`w-5 h-5 ${liked ? 'fill-red-500 text-red-500' : ''}`} />
                </button>
              </div>
              <div className="grid grid-cols-4 gap-3">
                {[0, 1, 2, 3].map((i) => (
                  <div key={i} className={`rounded-xl overflow-hidden glass cursor-pointer ${i === 0 ? 'ring-2 ring-neon-purple' : 'opacity-60 hover:opacity-100'} transition-opacity`}>
                    <img src={product.image} alt="" className="w-full aspect-square object-cover" />
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal animation="fadeRight">
            <div>
              <span className="text-neon-purple text-sm font-semibold uppercase tracking-wider">{product.category}</span>
              <h1 className="font-display font-bold text-3xl md:text-4xl mt-2 mb-4">{product.name}</h1>

              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-gray-600'}`}
                    />
                  ))}
                </div>
                <span className="text-sm font-medium">{product.rating}</span>
                <span className="text-gray-500">|</span>
                <span className="text-sm text-gray-400">{product.reviews.toLocaleString()} reviews</span>
              </div>

              <div className="flex items-center gap-4 mb-8">
                <span className="font-display font-bold text-3xl">${product.price.toFixed(2)}</span>
                {product.originalPrice && (
                  <>
                    <span className="text-xl text-gray-500 line-through">${product.originalPrice.toFixed(2)}</span>
                    <span className="px-3 py-1 bg-red-500/20 text-red-400 rounded-full text-sm font-bold">
                      Save ${(product.originalPrice - product.price).toFixed(2)}
                    </span>
                  </>
                )}
              </div>

              <p className="text-gray-400 leading-relaxed mb-8">{product.description}</p>

              <div className="mb-8">
                <h3 className="text-sm font-semibold mb-3">Color</h3>
                <div className="flex gap-3">
                  {product.colors.map((color, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedColor(color)}
                      className={`w-10 h-10 rounded-full border-2 transition-all flex items-center justify-center ${
                        selectedColor === color ? 'border-neon-purple scale-110' : 'border-white/20 hover:border-white/40'
                      }`}
                      style={{ backgroundColor: color }}
                    >
                      {selectedColor === color && <Check className="w-4 h-4 text-white drop-shadow-lg" />}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-8">
                <h3 className="text-sm font-semibold mb-3">Quantity</h3>
                <div className="flex items-center gap-4">
                  <div className="flex items-center glass rounded-xl">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-4 py-3 hover:bg-white/5 transition-colors rounded-l-xl"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-12 text-center font-semibold">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-4 py-3 hover:bg-white/5 transition-colors rounded-r-xl"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  <span className="text-sm text-gray-400">
                    {product.inStock ? (
                      <span className="flex items-center gap-1 text-neon-green">
                        <Check className="w-4 h-4" /> In Stock
                      </span>
                    ) : (
                      <span className="text-red-400">Out of Stock</span>
                    )}
                  </span>
                </div>
              </div>

              <div className="flex gap-4 mb-8">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleAddToCart}
                  className="flex-1 py-4 bg-gradient-to-r from-neon-purple to-neon-pink rounded-xl font-display font-bold text-base flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
                >
                  <ShoppingCart className="w-5 h-5" /> Add to Cart
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-4 glass rounded-xl hover:bg-white/10 transition-colors"
                >
                  <Share2 className="w-5 h-5" />
                </motion.button>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {[
                  { icon: Truck, text: 'Free Shipping' },
                  { icon: Shield, text: '2yr Warranty' },
                  { icon: RotateCcw, text: '30-Day Return' },
                ].map((item, i) => (
                  <div key={i} className="glass rounded-xl p-3 text-center">
                    <item.icon className="w-4 h-4 text-neon-purple mx-auto mb-1" />
                    <span className="text-[11px] text-gray-400">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>

        <ScrollReveal animation="fadeUp" delay={0.2}>
          <div className="mt-20">
            <div className="flex gap-1 mb-8 border-b border-white/5">
              {['description', 'features', 'reviews'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-3 text-sm font-medium capitalize transition-colors relative ${
                    activeTab === tab ? 'text-white' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {tab}
                  {activeTab === tab && (
                    <motion.div
                      layoutId="product-tab"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-neon-purple to-neon-pink"
                    />
                  )}
                </button>
              ))}
            </div>

            {activeTab === 'description' && (
              <div className="glass rounded-2xl p-8 max-w-3xl">
                <p className="text-gray-300 leading-relaxed">{product.description}</p>
                <p className="text-gray-400 mt-4 leading-relaxed">
                  Crafted with precision and designed for the future, this product represents the pinnacle of modern technology.
                  Every detail has been carefully considered to provide you with the best possible experience.
                </p>
              </div>
            )}

            {activeTab === 'features' && (
              <div className="glass rounded-2xl p-8 max-w-3xl">
                <ul className="space-y-4">
                  {product.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-neon-purple/20 flex items-center justify-center shrink-0">
                        <Check className="w-4 h-4 text-neon-purple" />
                      </div>
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="glass rounded-2xl p-8 max-w-3xl">
                <div className="flex items-center gap-6 mb-8">
                  <div className="text-center">
                    <div className="font-display font-bold text-4xl">{product.rating}</div>
                    <div className="flex items-center gap-1 mt-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-gray-600'}`} />
                      ))}
                    </div>
                    <p className="text-sm text-gray-400 mt-1">{product.reviews.toLocaleString()} reviews</p>
                  </div>
                  <div className="flex-1 space-y-2">
                    {[5, 4, 3, 2, 1].map((stars) => {
                      const pct = stars === 5 ? 72 : stars === 4 ? 20 : stars === 3 ? 5 : stars === 2 ? 2 : 1;
                      return (
                        <div key={stars} className="flex items-center gap-3">
                          <span className="text-xs text-gray-400 w-3">{stars}</span>
                          <Star className="w-3 h-3 text-amber-400" />
                          <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden">
                            <div className="h-full bg-gradient-to-r from-amber-400 to-amber-500 rounded-full" style={{ width: `${pct}%` }} />
                          </div>
                          <span className="text-xs text-gray-400 w-8">{pct}%</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {[
                  { name: 'Alex M.', date: '2 days ago', rating: 5, text: 'Absolutely incredible product. The build quality is outstanding and it exceeds all my expectations.' },
                  { name: 'Jordan K.', date: '1 week ago', rating: 5, text: 'Best purchase I\'ve made this year. The features are exactly as described and the performance is top-notch.' },
                  { name: 'Sam L.', date: '2 weeks ago', rating: 4, text: 'Great product overall. Minor learning curve but once you get used to it, it\'s fantastic.' },
                ].map((review, i) => (
                  <div key={i} className="border-t border-white/5 pt-6 mt-6">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-r from-neon-purple to-neon-pink flex items-center justify-center text-xs font-bold">{review.name[0]}</div>
                        <span className="font-semibold text-sm">{review.name}</span>
                      </div>
                      <span className="text-xs text-gray-400">{review.date}</span>
                    </div>
                    <div className="flex gap-1 mb-2">
                      {Array.from({ length: review.rating }).map((_, j) => (
                        <Star key={j} className="w-3 h-3 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <p className="text-gray-300 text-sm">{review.text}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </ScrollReveal>

        {relatedProducts.length > 0 && (
          <div className="mt-20">
            <ScrollReveal>
              <h2 className="font-display font-bold text-2xl md:text-3xl mb-8">You May Also Like</h2>
            </ScrollReveal>
            <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" staggerDelay={0.1}>
              {relatedProducts.map((p) => (
                <StaggerItem key={p.id}>
                  <ProductCard product={p} onNavigate={onNavigate} />
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        )}
      </div>
    </div>
  );
}
