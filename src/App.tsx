import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import ProductPage from './pages/ProductPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';

function AppContent() {
  const [currentPage, setCurrentPage] = useState('home');
  const [productId, setProductId] = useState(1);

  const navigate = (page: string, id?: number) => {
    if (id) setProductId(id);
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const titles: Record<string, string> = {
      home: 'NEXUS — Future of Shopping',
      shop: 'Shop All Products — NEXUS',
      bestsellers: 'Best Sellers — NEXUS',
      newarrivals: 'New Arrivals — NEXUS',
      deals: 'Deals & Offers — NEXUS',
      product: 'Product Details — NEXUS',
      cart: 'Shopping Cart — NEXUS',
      checkout: 'Checkout — NEXUS',
    };
    document.title = titles[currentPage] || 'NEXUS';
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={navigate} />;
      case 'shop':
        return <ShopPage onNavigate={navigate} />;
      case 'bestsellers':
        return <ShopPage onNavigate={navigate} filter="bestsellers" />;
      case 'newarrivals':
        return <ShopPage onNavigate={navigate} filter="newarrivals" />;
      case 'deals':
        return <ShopPage onNavigate={navigate} filter="deals" />;
      case 'product':
        return <ProductPage productId={productId} onNavigate={navigate} />;
      case 'cart':
        return <CartPage onNavigate={navigate} />;
      case 'checkout':
        return <CheckoutPage onNavigate={navigate} />;
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-dark-900 text-white">
      <Navbar currentPage={currentPage} onNavigate={navigate} />
      <CartDrawer onNavigate={navigate} />
      <AnimatePresence mode="wait">
        <motion.main
          key={currentPage + (currentPage === 'product' ? productId : '')}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
        >
          {renderPage()}
        </motion.main>
      </AnimatePresence>
      {currentPage !== 'checkout' && <Footer onNavigate={navigate} />}
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}
