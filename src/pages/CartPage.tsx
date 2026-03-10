import { motion } from 'framer-motion';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, ArrowLeft, ShieldCheck, Truck, Tag } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import { useCart } from '../context/CartContext';

interface CartPageProps {
  onNavigate: (page: string) => void;
}

export default function CartPage({ onNavigate }: CartPageProps) {
  const { items, removeFromCart, updateQuantity, totalPrice, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="min-h-screen pt-32 pb-20 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
          >
            <ShoppingBag className="w-24 h-24 text-gray-600 mx-auto mb-6" />
          </motion.div>
          <h1 className="font-display font-bold text-3xl mb-4">Your Cart is Empty</h1>
          <p className="text-gray-400 mb-8">Looks like you haven't added anything to your cart yet. Let's change that!</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onNavigate('shop')}
            className="px-8 py-4 bg-gradient-to-r from-neon-purple to-neon-pink rounded-xl font-display font-bold inline-flex items-center gap-2"
          >
            Start Shopping <ArrowRight className="w-5 h-5" />
          </motion.button>
        </div>
      </div>
    );
  }

  const shipping = 0;
  const tax = totalPrice * 0.08;
  const finalTotal = totalPrice + shipping + tax;

  return (
    <div className="min-h-screen pt-24 md:pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex items-center justify-between mb-10">
            <div>
              <h1 className="font-display font-bold text-3xl md:text-4xl">
                Shopping <span className="gradient-text">Cart</span>
              </h1>
              <p className="text-gray-400 mt-2">{items.length} item{items.length !== 1 ? 's' : ''} in your cart</p>
            </div>
            <button
              onClick={clearCart}
              className="text-sm text-gray-400 hover:text-red-400 transition-colors flex items-center gap-2"
            >
              <Trash2 className="w-4 h-4" /> Clear Cart
            </button>
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {items.map((item, index) => (
              <ScrollReveal key={item.product.id} animation="fadeUp" delay={index * 0.1}>
                <motion.div
                  layout
                  className="glass rounded-2xl p-4 md:p-6 flex gap-4 md:gap-6"
                >
                  <div className="w-24 h-24 md:w-32 md:h-32 rounded-xl overflow-hidden shrink-0 cursor-pointer" onClick={() => onNavigate('product')}>
                    <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs text-neon-purple font-semibold uppercase tracking-wider">{item.product.category}</p>
                        <h3 className="font-display font-semibold text-base md:text-lg mt-1 line-clamp-1">{item.product.name}</h3>
                        <div className="flex items-center gap-2 mt-1">
                          <div className="w-4 h-4 rounded-full border border-white/20" style={{ backgroundColor: item.color }} />
                          <span className="text-xs text-gray-400">Selected color</span>
                        </div>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="p-2 rounded-lg hover:bg-red-500/10 text-gray-400 hover:text-red-400 transition-colors shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center glass rounded-xl">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="px-3 py-2 hover:bg-white/5 transition-colors rounded-l-xl"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-10 text-center text-sm font-semibold">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="px-3 py-2 hover:bg-white/5 transition-colors rounded-r-xl"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <span className="font-display font-bold text-lg">${(item.product.price * item.quantity).toFixed(2)}</span>
                    </div>
                  </div>
                </motion.div>
              </ScrollReveal>
            ))}

            <ScrollReveal animation="fadeUp" delay={0.3}>
              <button
                onClick={() => onNavigate('shop')}
                className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors mt-4"
              >
                <ArrowLeft className="w-4 h-4" /> Continue Shopping
              </button>
            </ScrollReveal>
          </div>

          <div className="lg:col-span-1">
            <ScrollReveal animation="fadeRight">
              <div className="glass rounded-2xl p-6 sticky top-28">
                <h3 className="font-display font-bold text-lg mb-6">Order Summary</h3>

                <div className="flex gap-2 mb-6">
                  <input
                    type="text"
                    placeholder="Promo code"
                    className="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:border-neon-purple/50 transition-all"
                  />
                  <button className="px-4 py-3 glass rounded-xl text-sm font-semibold hover:bg-white/10 transition-colors flex items-center gap-1">
                    <Tag className="w-3 h-3" /> Apply
                  </button>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Subtotal</span>
                    <span>${totalPrice.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Shipping</span>
                    <span className="text-neon-green font-semibold">Free</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Tax (8%)</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  <div className="border-t border-white/5 pt-3">
                    <div className="flex justify-between font-display font-bold text-xl">
                      <span>Total</span>
                      <span className="gradient-text">${finalTotal.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onNavigate('checkout')}
                  className="w-full py-4 bg-gradient-to-r from-neon-purple to-neon-pink rounded-xl font-display font-bold text-base flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
                >
                  Proceed to Checkout <ArrowRight className="w-5 h-5" />
                </motion.button>

                <div className="mt-6 space-y-3">
                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <ShieldCheck className="w-4 h-4 text-neon-green" />
                    <span>Secure 256-bit SSL encryption</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <Truck className="w-4 h-4 text-neon-blue" />
                    <span>Free shipping on all orders</span>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/5 flex justify-center gap-3">
                  {['Visa', 'MC', 'Amex', 'PayPal', 'GPay'].map((p) => (
                    <span key={p} className="px-2 py-1 glass rounded text-[9px] font-bold text-gray-500">{p}</span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </div>
  );
}
