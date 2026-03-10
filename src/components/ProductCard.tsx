import { motion } from 'framer-motion';
import { ShoppingCart, Star, Eye } from 'lucide-react';
import { Product } from '../data/products';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
  onNavigate: (page: string, id?: number) => void;
}

export default function ProductCard({ product, onNavigate }: ProductCardProps) {
  const { addToCart } = useCart();

  const badgeColors: Record<string, string> = {
    'Best Seller': 'from-amber-500 to-orange-500',
    'New Arrival': 'from-neon-blue to-cyan-400',
    'Hot': 'from-red-500 to-orange-500',
    'Sale': 'from-neon-green to-emerald-400',
  };

  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="group relative glass rounded-2xl overflow-hidden card-hover"
    >
      {product.badge && (
        <div className={`absolute top-4 left-4 z-10 px-3 py-1 bg-gradient-to-r ${badgeColors[product.badge] || 'from-neon-purple to-neon-pink'} rounded-full text-[10px] font-bold uppercase tracking-wider`}>
          {product.badge}
        </div>
      )}

      {product.originalPrice && (
        <div className="absolute top-4 right-4 z-10 px-2 py-1 bg-red-500/20 text-red-400 rounded-full text-[10px] font-bold">
          -{Math.round((1 - product.price / product.originalPrice) * 100)}%
        </div>
      )}

      <div className="relative overflow-hidden aspect-square bg-dark-700">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover product-image-zoom"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        <div className="absolute bottom-4 left-4 right-4 flex gap-2 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={(e) => { e.stopPropagation(); addToCart(product); }}
            className="flex-1 py-3 bg-gradient-to-r from-neon-purple to-neon-pink rounded-xl font-semibold text-sm flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
          >
            <ShoppingCart className="w-4 h-4" /> Add to Cart
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => onNavigate('product', product.id)}
            className="p-3 glass-strong rounded-xl hover:bg-white/20 transition-colors"
          >
            <Eye className="w-4 h-4" />
          </motion.button>
        </div>
      </div>

      <div className="p-5 cursor-pointer" onClick={() => onNavigate('product', product.id)}>
        <p className="text-[11px] font-medium text-neon-purple uppercase tracking-wider mb-1">{product.category}</p>
        <h3 className="font-display font-semibold text-base mb-2 group-hover:text-neon-blue transition-colors line-clamp-1">
          {product.name}
        </h3>
        <div className="flex items-center gap-2 mb-3">
          <div className="flex items-center gap-1">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span className="text-xs font-medium text-gray-300">{product.rating}</span>
          </div>
          <span className="text-gray-600">•</span>
          <span className="text-xs text-gray-400">{product.reviews.toLocaleString()} reviews</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-display font-bold text-lg">${product.price.toFixed(2)}</span>
          {product.originalPrice && (
            <span className="text-sm text-gray-500 line-through">${product.originalPrice.toFixed(2)}</span>
          )}
        </div>
        <div className="flex gap-1.5 mt-3">
          {product.colors.map((color, i) => (
            <div
              key={i}
              className="w-4 h-4 rounded-full border-2 border-white/20"
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}
