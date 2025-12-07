import React from 'react';
import { HashRouter, Routes, Route, useLocation, Link } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Home } from './pages/Home';
import { Cart } from './pages/Cart';
import { About } from './pages/About';
import { Checkout } from './pages/Checkout';
import { Login } from './pages/Login';
import { Account } from './pages/Account';
import { AdminDashboard } from './pages/AdminDashboard';
import { PrivacyPolicy } from './pages/PrivacyPolicy';
import { Terms } from './pages/Terms';
import { Shipping } from './pages/Shipping';
import { SizeGuide } from './pages/SizeGuide';
import { FAQ } from './pages/FAQ';
import { CartProvider } from './contexts/CartContext';
import { AuthProvider } from './contexts/AuthContext';
import { ProductProvider } from './contexts/ProductContext';
import { OrderProvider } from './contexts/OrderContext';
import { NotificationProvider } from './contexts/NotificationContext';
import { EmailProvider } from './contexts/EmailContext';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <NotificationProvider>
        <ProductProvider>
          <OrderProvider>
            <EmailProvider>
              <CartProvider>
                <HashRouter>
                  <ScrollToTop />
                  <div className="flex flex-col min-h-screen font-sans text-gray-900">
                    <Navbar />
                    {/* Added pt-[112px] to push all content below the fixed header (approx 7rem) */}
                    <main className="flex-grow pt-[112px]">
                      <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/about" element={<About />} />
                        <Route path="/cart" element={<Cart />} />
                        <Route path="/checkout" element={<Checkout />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/account" element={<Account />} />
                        <Route path="/admin" element={<AdminDashboard />} />
                        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                        <Route path="/terms" element={<Terms />} />
                        <Route path="/shipping" element={<Shipping />} />
                        <Route path="/size-guide" element={<SizeGuide />} />
                        <Route path="/faq" element={<FAQ />} />
                      </Routes>
                    </main>
                    <footer className="bg-black text-white py-12">
                      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
                        <div>
                          <h3 className="font-serif text-lg font-bold mb-4">LuxeStep.</h3>
                          <p className="text-gray-400">Elevating every step you take with premium footwear.</p>
                        </div>
                        <div>
                          <h4 className="font-bold mb-4 uppercase tracking-wider">Help</h4>
                          <ul className="space-y-2 text-gray-400">
                            <li><Link to="/shipping" className="hover:text-white transition-colors">Shipping & Returns</Link></li>
                            <li><Link to="/size-guide" className="hover:text-white transition-colors">Size Guide</Link></li>
                            <li><Link to="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-bold mb-4 uppercase tracking-wider">Legal</h4>
                          <ul className="space-y-2 text-gray-400">
                            <li><Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                            <li><Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
                          </ul>
                        </div>
                      </div>
                      <div className="max-w-7xl mx-auto px-4 mt-12 pt-8 border-t border-gray-800 text-center text-gray-500 text-xs">
                        © 2024 LuxeStep Inc. All rights reserved.
                      </div>
                    </footer>
                  </div>
                </HashRouter>
              </CartProvider>
            </EmailProvider>
          </OrderProvider>
        </ProductProvider>
      </NotificationProvider>
    </AuthProvider>
  );
};

export default App;