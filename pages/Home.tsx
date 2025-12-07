import React, { useState } from 'react';
import { useProducts } from '../contexts/ProductContext';
import { ProductCard } from '../components/ProductCard';
import { ArrowRight, Star } from 'lucide-react';

export const Home: React.FC = () => {
  const { products } = useProducts();
  const [filter, setFilter] = useState<'all' | 'running' | 'casual' | 'formal'>('all');

  const filteredProducts = filter === 'all' 
    ? products 
    : products.filter(p => p.category === filter);

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section - Height adjusted to fit viewport minus header */}
      <section className="relative w-full h-[calc(100vh-112px)] overflow-hidden flex items-center bg-gray-900">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=2000&auto=format&fit=crop" 
            alt="Hero Background" 
            className="w-full h-full object-cover object-center opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20"></div>
        </div>

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 md:px-12 text-white">
          <div className="max-w-3xl">
            <p className="opacity-0 animate-fade-up text-xs md:text-sm font-bold uppercase tracking-[0.3em] mb-6 text-accent drop-shadow-md" style={{animationDelay: '0.2s'}}>
                Season 2024 / Volume 01
            </p>
            <h1 className="opacity-0 animate-fade-up text-6xl md:text-8xl lg:text-9xl font-serif font-medium leading-none mb-8 drop-shadow-lg" style={{animationDelay: '0.4s'}}>
              Future <br/> <span className="italic text-gray-300">Classics</span>
            </h1>
            <p className="opacity-0 animate-fade-up text-lg md:text-xl font-light text-gray-200 max-w-lg mb-12 leading-relaxed drop-shadow-md" style={{animationDelay: '0.6s'}}>
              Designed for those who lead the pack. Experience the perfect synthesis of luxury craftsmanship and athletic innovation.
            </p>
            <button 
              onClick={() => document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' })}
              className="opacity-0 animate-fade-up group flex items-center gap-4 text-white uppercase tracking-[0.2em] text-sm font-semibold hover:text-accent transition-colors"
              style={{animationDelay: '0.8s'}}
            >
              Discover Collection <ArrowRight className="group-hover:translate-x-2 transition-transform" size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* Marquee Banner */}
      <div className="bg-accent overflow-hidden py-3">
        <div className="animate-marquee whitespace-nowrap flex gap-12 text-black font-bold text-xs uppercase tracking-[0.3em]">
            <span>Complimentary Shipping Worldwide</span>
            <span>•</span>
            <span>Authenticity Guaranteed</span>
            <span>•</span>
            <span>30-Day Returns</span>
            <span>•</span>
            <span>Secure Checkout</span>
            <span>•</span>
            <span>Premium Materials</span>
            <span>•</span>
            <span>Complimentary Shipping Worldwide</span>
            <span>•</span>
            <span>Authenticity Guaranteed</span>
            <span>•</span>
            <span>30-Day Returns</span>
            <span>•</span>
            <span>Secure Checkout</span>
            <span>•</span>
            <span>Premium Materials</span>
        </div>
      </div>

      {/* Filter & Products */}
      <section id="collection" className="pt-24 pb-16 max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-baseline mb-20 border-b border-gray-100 pb-6">
          <h2 className="text-4xl font-serif font-medium text-gray-900">Latest Arrivals</h2>
          
          <div className="flex space-x-8 mt-8 md:mt-0 overflow-x-auto pb-4 md:pb-0">
            {['all', 'running', 'casual', 'formal'].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat as any)}
                className={`text-sm uppercase tracking-[0.15em] transition-all relative pb-2 ${
                  filter === cat 
                    ? 'text-black font-medium after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-full after:h-px after:bg-black' 
                    : 'text-gray-400 hover:text-gray-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {filteredProducts.map((product) => (
            <div key={product.id} className="animate-scale-in">
                <ProductCard product={product} />
            </div>
          ))}
        </div>
        
        {filteredProducts.length === 0 && (
          <div className="text-center py-32">
            <p className="text-gray-400 font-serif italic text-2xl">No items match your selection.</p>
          </div>
        )}
      </section>

      {/* Editorial Feature */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
            <div className="order-2 md:order-1">
                <div className="aspect-[3/4] overflow-hidden group">
                    <img src="https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1200&auto=format&fit=crop" alt="Editorial" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
                </div>
            </div>
            <div className="order-1 md:order-2">
                <span className="text-xs font-bold uppercase tracking-[0.3em] text-gray-400 mb-6 block">The Philosophy</span>
                <h3 className="font-serif text-5xl md:text-6xl mb-8 leading-tight">Elevate Every <br/> <span className="italic text-gray-400">Moment</span></h3>
                <p className="text-gray-600 leading-relaxed mb-8 max-w-md">
                    We believe that footwear is the foundation of confidence. Our curation process involves rigorous testing for comfort, durability, and style. We don't just sell shoes; we equip you for your journey.
                </p>
                <div className="flex items-center gap-4">
                    <div className="flex text-accent">
                        {[1,2,3,4,5].map(i => <Star key={i} size={16} fill="currentColor" />)}
                    </div>
                    <span className="text-xs font-bold uppercase tracking-widest text-gray-400">Trusted by 10k+ Athletes</span>
                </div>
            </div>
        </div>
      </section>
    </div>
  );
};