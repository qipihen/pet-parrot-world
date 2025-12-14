import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './app/page';
import ShopPage from './app/shop/[...slug]/page';
import SpeciesPage from './app/by-bird/[species]/page';
import ProductDetailPage from './app/product/[id]/page';
import BlogPage from './app/blog/page';
import BlogPostPage from './app/blog/[id]/page';
import AboutPage from './app/about/page';
import FAQPage from './app/faq/page';
import { LanguageProvider } from './lib/context';

const App = () => {
  return (
    <LanguageProvider>
      <Router>
        <div className="min-h-screen bg-white font-sans text-gray-900">
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<HomePage />} />
              
              {/* Shop Routes */}
              <Route path="/shop" element={<Navigate to="/shop/all" replace />} />
              <Route path="/shop/:slug" element={<ShopPage />} />
              <Route path="/shop/:slug/:subslug" element={<ShopPage />} />
              
              {/* Product Detail */}
              <Route path="/product/:id" element={<ProductDetailPage />} />

              {/* Species Route */}
              <Route path="/by-bird/:species" element={<SpeciesPage />} />

              {/* Content Pages */}
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/blog/:id" element={<BlogPostPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/faq" element={<FAQPage />} />
            </Routes>
          </main>
          
          <footer className="bg-navy text-white/80 py-8 md:py-12 mt-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-8">
                
                {/* Brand - Full width on mobile or col-1 */}
                <div className="col-span-2 md:col-span-1">
                  <h3 className="text-white font-bold text-lg mb-2">Pet Parrot World</h3>
                  <p className="text-xs text-white/50 leading-relaxed max-w-xs">
                    Dedicated to the health and happiness of parrots everywhere.
                  </p>
                </div>

                {/* Links - Side by Side on Mobile (2 cols) */}
                <div>
                  <h4 className="text-white font-bold mb-3 text-sm uppercase tracking-wider">Help</h4>
                  <ul className="space-y-2 text-xs md:text-sm text-white/70">
                    <li>Shipping Policy</li>
                    <li>Returns</li>
                    <li><a href="#/faq" className="hover:text-brand">FAQ</a></li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="text-white font-bold mb-3 text-sm uppercase tracking-wider">Resources</h4>
                  <ul className="space-y-2 text-xs md:text-sm text-white/70">
                    <li><a href="#/blog" className="hover:text-brand">Care Guides</a></li>
                    <li>Vet Directory</li>
                    <li><a href="#/blog" className="hover:text-brand">Blog</a></li>
                  </ul>
                </div>

                {/* Newsletter - Full width on mobile */}
                <div className="col-span-2 md:col-span-1 bg-white/5 rounded-xl p-4 md:bg-transparent md:p-0">
                  <h4 className="text-white font-bold mb-2 text-sm">Join the Flock</h4>
                  <p className="text-[10px] md:text-xs mb-3 text-white/70">Get expert tips & exclusive deals.</p>
                  <div className="flex gap-2">
                    <input 
                      type="email" 
                      placeholder="Email address" 
                      className="bg-white/10 border border-white/10 rounded-lg px-3 py-2.5 w-full text-sm text-white placeholder:text-white/40 focus:ring-1 focus:ring-brand outline-none" 
                    />
                    <button className="bg-brand text-white px-4 py-2.5 rounded-lg font-bold text-sm hover:bg-brand-hover transition-colors whitespace-nowrap">
                      Join
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="mt-8 pt-8 border-t border-white/10 text-center text-[10px] text-white/30">
                © 2025 Pet Parrot World. All rights reserved.
              </div>
            </div>
          </footer>
        </div>
      </Router>
    </LanguageProvider>
  );
};

export default App;