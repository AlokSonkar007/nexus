import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CreditCard, Lock, ChevronRight, Check, ArrowLeft, Package, ShieldCheck, Truck } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import { useCart } from '../context/CartContext';

interface CheckoutPageProps {
  onNavigate: (page: string) => void;
}

export default function CheckoutPage({ onNavigate }: CheckoutPageProps) {
  const { items, totalPrice, clearCart } = useCart();
  const [step, setStep] = useState(1);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [formData, setFormData] = useState({
    email: '', firstName: '', lastName: '', address: '', city: '', state: '', zip: '', country: 'US',
    cardNumber: '', cardName: '', expiry: '', cvv: '',
  });
  const [processing, setProcessing] = useState(false);

  const tax = totalPrice * 0.08;
  const finalTotal = totalPrice + tax;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmitOrder = async () => {
    setProcessing(true);
    await new Promise(resolve => setTimeout(resolve, 2500));
    setProcessing(false);
    setOrderPlaced(true);
    clearCart();
  };

  if (orderPlaced) {
    return (
      <div className="min-h-screen pt-32 pb-20 flex items-center justify-center">
        <div className="text-center max-w-lg mx-auto px-4">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
            className="w-24 h-24 mx-auto mb-8 rounded-full bg-gradient-to-r from-neon-green to-emerald-400 flex items-center justify-center"
          >
            <Check className="w-12 h-12 text-white" />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-display font-bold text-3xl md:text-4xl mb-4"
          >
            Order Confirmed! 🎉
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-gray-400 text-lg mb-2"
          >
            Thank you for your purchase!
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-gray-500 text-sm mb-8"
          >
            Order #NXS-{Math.random().toString(36).substring(2, 8).toUpperCase()} • Confirmation sent to {formData.email || 'your email'}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="glass rounded-2xl p-6 mb-8 text-left"
          >
            <div className="flex items-center gap-3 mb-4">
              <Package className="w-5 h-5 text-neon-purple" />
              <h3 className="font-semibold">Estimated Delivery</h3>
            </div>
            <div className="flex items-center gap-4">
              {[1, 2, 3, 4].map((s) => (
                <div key={s} className="flex-1">
                  <div className={`h-1 rounded-full ${s === 1 ? 'bg-neon-green' : 'bg-white/10'}`} />
                  <p className="text-[10px] text-gray-400 mt-2">
                    {s === 1 ? 'Confirmed' : s === 2 ? 'Processing' : s === 3 ? 'Shipped' : 'Delivered'}
                  </p>
                </div>
              ))}
            </div>
            <p className="text-sm text-gray-400 mt-4">Expected delivery in 3-5 business days</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onNavigate('shop')}
              className="px-8 py-4 bg-gradient-to-r from-neon-purple to-neon-pink rounded-xl font-display font-bold inline-flex items-center justify-center gap-2"
            >
              Continue Shopping
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onNavigate('home')}
              className="px-8 py-4 glass rounded-xl font-display font-bold inline-flex items-center justify-center gap-2 hover:bg-white/10 transition-colors"
            >
              Back to Home
            </motion.button>
          </motion.div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen pt-32 pb-20 flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-display font-bold text-3xl mb-4">No items to checkout</h1>
          <p className="text-gray-400 mb-8">Add some items to your cart first.</p>
          <button onClick={() => onNavigate('shop')} className="px-8 py-4 bg-gradient-to-r from-neon-purple to-neon-pink rounded-xl font-bold">
            Shop Now
          </button>
        </div>
      </div>
    );
  }

  const steps = [
    { num: 1, label: 'Information' },
    { num: 2, label: 'Shipping' },
    { num: 3, label: 'Payment' },
  ];

  return (
    <div className="min-h-screen pt-24 md:pt-32 pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <button onClick={() => onNavigate('cart')} className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors mb-8">
            <ArrowLeft className="w-4 h-4" /> Back to Cart
          </button>
          <h1 className="font-display font-bold text-3xl md:text-4xl mb-10">
            <span className="gradient-text">Checkout</span>
          </h1>

          <div className="flex items-center gap-2 mb-12 max-w-md">
            {steps.map((s, i) => (
              <div key={s.num} className="flex items-center gap-2 flex-1">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                  step >= s.num ? 'bg-gradient-to-r from-neon-purple to-neon-pink' : 'bg-white/10 text-gray-400'
                }`}>
                  {step > s.num ? <Check className="w-4 h-4" /> : s.num}
                </div>
                <span className={`text-xs font-medium hidden sm:block ${step >= s.num ? 'text-white' : 'text-gray-500'}`}>{s.label}</span>
                {i < steps.length - 1 && <div className={`flex-1 h-px ${step > s.num ? 'bg-neon-purple' : 'bg-white/10'}`} />}
              </div>
            ))}
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-5 gap-8">
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="glass rounded-2xl p-6 md:p-8"
                >
                  <h2 className="font-display font-semibold text-xl mb-6">Contact Information</h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                      <input name="email" value={formData.email} onChange={handleChange} type="email" placeholder="your@email.com"
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-neon-purple/50 focus:ring-1 focus:ring-neon-purple/30 transition-all" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">First Name</label>
                        <input name="firstName" value={formData.firstName} onChange={handleChange} placeholder="John"
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-neon-purple/50 focus:ring-1 focus:ring-neon-purple/30 transition-all" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Last Name</label>
                        <input name="lastName" value={formData.lastName} onChange={handleChange} placeholder="Doe"
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-neon-purple/50 focus:ring-1 focus:ring-neon-purple/30 transition-all" />
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-end mt-8">
                    <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => setStep(2)}
                      className="px-8 py-3.5 bg-gradient-to-r from-neon-purple to-neon-pink rounded-xl font-semibold flex items-center gap-2">
                      Continue <ChevronRight className="w-4 h-4" />
                    </motion.button>
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="glass rounded-2xl p-6 md:p-8"
                >
                  <h2 className="font-display font-semibold text-xl mb-6">Shipping Address</h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Address</label>
                      <input name="address" value={formData.address} onChange={handleChange} placeholder="123 Future Street"
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-neon-purple/50 focus:ring-1 focus:ring-neon-purple/30 transition-all" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">City</label>
                        <input name="city" value={formData.city} onChange={handleChange} placeholder="San Francisco"
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-neon-purple/50 focus:ring-1 focus:ring-neon-purple/30 transition-all" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">State</label>
                        <input name="state" value={formData.state} onChange={handleChange} placeholder="CA"
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-neon-purple/50 focus:ring-1 focus:ring-neon-purple/30 transition-all" />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">ZIP Code</label>
                        <input name="zip" value={formData.zip} onChange={handleChange} placeholder="94105"
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-neon-purple/50 focus:ring-1 focus:ring-neon-purple/30 transition-all" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Country</label>
                        <select name="country" value={formData.country} onChange={handleChange}
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-neon-purple/50 focus:ring-1 focus:ring-neon-purple/30 transition-all">
                          <option value="US" className="bg-dark-800">United States</option>
                          <option value="CA" className="bg-dark-800">Canada</option>
                          <option value="UK" className="bg-dark-800">United Kingdom</option>
                          <option value="AU" className="bg-dark-800">Australia</option>
                          <option value="DE" className="bg-dark-800">Germany</option>
                        </select>
                      </div>
                    </div>

                    <div className="mt-6">
                      <h3 className="text-sm font-semibold mb-3">Shipping Method</h3>
                      <div className="space-y-3">
                        {[
                          { name: 'Standard Shipping', time: '5-7 business days', price: 'Free', selected: true },
                          { name: 'Express Shipping', time: '2-3 business days', price: '$9.99', selected: false },
                          { name: 'Next Day Delivery', time: '1 business day', price: '$19.99', selected: false },
                        ].map((method, i) => (
                          <label key={i} className={`flex items-center justify-between p-4 rounded-xl cursor-pointer transition-all ${
                            method.selected ? 'neon-border' : 'glass hover:bg-white/5'
                          }`}>
                            <div className="flex items-center gap-3">
                              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                                method.selected ? 'border-neon-purple' : 'border-white/20'
                              }`}>
                                {method.selected && <div className="w-2.5 h-2.5 rounded-full bg-neon-purple" />}
                              </div>
                              <div>
                                <p className="text-sm font-medium">{method.name}</p>
                                <p className="text-xs text-gray-400">{method.time}</p>
                              </div>
                            </div>
                            <span className={`text-sm font-semibold ${method.price === 'Free' ? 'text-neon-green' : ''}`}>{method.price}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-between mt-8">
                    <button onClick={() => setStep(1)} className="px-6 py-3.5 glass rounded-xl font-semibold flex items-center gap-2 hover:bg-white/10 transition-colors">
                      <ArrowLeft className="w-4 h-4" /> Back
                    </button>
                    <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => setStep(3)}
                      className="px-8 py-3.5 bg-gradient-to-r from-neon-purple to-neon-pink rounded-xl font-semibold flex items-center gap-2">
                      Continue <ChevronRight className="w-4 h-4" />
                    </motion.button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="glass rounded-2xl p-6 md:p-8"
                >
                  <h2 className="font-display font-semibold text-xl mb-6 flex items-center gap-2">
                    <CreditCard className="w-5 h-5 text-neon-purple" /> Payment Details
                  </h2>

                  <div className="flex gap-3 mb-6">
                    {['Visa', 'Mastercard', 'Amex', 'PayPal'].map((card) => (
                      <button key={card} className="px-4 py-2 glass rounded-xl text-xs font-bold text-gray-400 hover:text-white hover:bg-white/10 transition-colors">
                        {card}
                      </button>
                    ))}
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Card Number</label>
                      <div className="relative">
                        <input name="cardNumber" value={formData.cardNumber} onChange={handleChange} placeholder="4242 4242 4242 4242" maxLength={19}
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-neon-purple/50 focus:ring-1 focus:ring-neon-purple/30 transition-all pr-12" />
                        <CreditCard className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Cardholder Name</label>
                      <input name="cardName" value={formData.cardName} onChange={handleChange} placeholder="John Doe"
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-neon-purple/50 focus:ring-1 focus:ring-neon-purple/30 transition-all" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Expiry Date</label>
                        <input name="expiry" value={formData.expiry} onChange={handleChange} placeholder="MM/YY" maxLength={5}
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-neon-purple/50 focus:ring-1 focus:ring-neon-purple/30 transition-all" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">CVV</label>
                        <div className="relative">
                          <input name="cvv" value={formData.cvv} onChange={handleChange} placeholder="123" maxLength={4} type="password"
                            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-neon-purple/50 focus:ring-1 focus:ring-neon-purple/30 transition-all" />
                          <Lock className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 p-4 bg-neon-green/5 border border-neon-green/20 rounded-xl flex items-center gap-3">
                    <ShieldCheck className="w-5 h-5 text-neon-green shrink-0" />
                    <p className="text-xs text-gray-400">
                      Your payment information is encrypted and secure. We never store your card details.
                    </p>
                  </div>

                  <div className="flex justify-between mt-8">
                    <button onClick={() => setStep(2)} className="px-6 py-3.5 glass rounded-xl font-semibold flex items-center gap-2 hover:bg-white/10 transition-colors">
                      <ArrowLeft className="w-4 h-4" /> Back
                    </button>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handleSubmitOrder}
                      disabled={processing}
                      className="px-8 py-3.5 bg-gradient-to-r from-neon-purple to-neon-pink rounded-xl font-semibold flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {processing ? (
                        <>
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                            className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                          />
                          Processing...
                        </>
                      ) : (
                        <>
                          <Lock className="w-4 h-4" /> Pay ${finalTotal.toFixed(2)}
                        </>
                      )}
                    </motion.button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="lg:col-span-2">
            <ScrollReveal animation="fadeRight">
              <div className="glass rounded-2xl p-6 sticky top-28">
                <h3 className="font-display font-bold text-lg mb-6">Order Summary</h3>
                <div className="space-y-4 max-h-64 overflow-y-auto pr-2">
                  {items.map((item) => (
                    <div key={item.product.id} className="flex gap-3">
                      <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0">
                        <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                        <span className="absolute -top-1 -right-1 w-5 h-5 bg-neon-purple rounded-full text-[10px] font-bold flex items-center justify-center">
                          {item.quantity}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-medium truncate">{item.product.name}</h4>
                        <p className="text-xs text-gray-400">{item.product.category}</p>
                      </div>
                      <span className="text-sm font-semibold shrink-0">${(item.product.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-white/5 mt-6 pt-4 space-y-2">
                  <div className="flex justify-between text-sm text-gray-400">
                    <span>Subtotal</span>
                    <span>${totalPrice.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-400">
                    <span>Shipping</span>
                    <span className="text-neon-green">Free</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-400">
                    <span>Tax</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-display font-bold text-lg pt-2 border-t border-white/5">
                    <span>Total</span>
                    <span className="gradient-text">${finalTotal.toFixed(2)}</span>
                  </div>
                </div>

                <div className="mt-6 space-y-2">
                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <Truck className="w-4 h-4 text-neon-blue shrink-0" /> Free standard shipping
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <ShieldCheck className="w-4 h-4 text-neon-green shrink-0" /> Buyer protection guaranteed
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </div>
  );
}
