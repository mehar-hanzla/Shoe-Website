import React from 'react';
import { useCart } from '../contexts/CartContext';
import { Minus, Plus, X, ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { SHIPPING_COST, TAX_RATE } from '../constants';

export const Cart: React.FC = () => {
  const { items, updateQuantity, removeFromCart, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const tax = cartTotal * TAX_RATE;
  const finalTotal = cartTotal + tax + (cartTotal > 0 ? SHIPPING_COST : 0);

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center bg-white px-4">
        <h2 className="text-4xl font-serif mb-6 text-gray-900 animate-fade-up">Your bag is empty</h2>
        <p className="text-gray-500 mb-10 text-lg font-light animate-fade-up" style={{animationDelay: '0.1s'}}>The finest steps are yet to be taken.</p>
        <Link to="/" className="animate-fade-up border border-black text-black px-10 py-4 uppercase tracking-[0.2em] text-xs font-bold hover:bg-black hover:text-white transition-colors" style={{animationDelay: '0.2s'}}>
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen py-20">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <h1 className="text-5xl font-serif font-medium mb-16 text-gray-900 animate-fade-up">Shopping Bag</h1>

        <div className="lg:grid lg:grid-cols-12 lg:gap-x-20">
          <div className="lg:col-span-8">
            <div className="hidden md:grid grid-cols-12 gap-4 border-b border-gray-100 pb-4 text-xs font-bold uppercase tracking-widest text-gray-400">
                <div className="col-span-6">Product</div>
                <div className="col-span-2 text-center">Price</div>
                <div className="col-span-2 text-center">Quantity</div>
                <div className="col-span-2 text-right">Total</div>
            </div>
            
            <ul className="divide-y divide-gray-100">
              {items.map((item) => (
                <li key={item.id} className="py-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center animate-fade-up">
                  <div className="col-span-6 flex gap-6">
                      <div className="w-24 h-32 bg-gray-50 overflow-hidden shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex flex-col justify-center">
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">{item.brand}</p>
                        <h3 className="text-xl font-serif text-gray-900 mb-2">{item.name}</h3>
                        <button onClick={() => removeFromCart(item.id)} className="text-xs text-red-400 hover:text-red-600 underline text-left w-fit mt-1">Remove</button>
                      </div>
                  </div>

                  <div className="col-span-2 text-center md:text-sm text-gray-500">
                     ${item.price.toFixed(2)}
                  </div>

                  <div className="col-span-2 flex justify-center">
                    <div className="flex items-center border border-gray-200">
                        <button 
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-3 hover:bg-gray-50 transition-colors"
                        >
                            <Minus size={12} />
                        </button>
                        <span className="px-3 py-1 text-sm font-medium w-8 text-center">{item.quantity}</span>
                        <button 
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-3 hover:bg-gray-50 transition-colors"
                        >
                            <Plus size={12} />
                        </button>
                    </div>
                  </div>

                  <div className="col-span-2 text-right font-medium text-gray-900">
                    ${(item.price * item.quantity).toFixed(2)}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Order Summary */}
          <section className="lg:col-span-4 mt-16 lg:mt-0 animate-fade-up" style={{animationDelay: '0.2s'}}>
            <div className="bg-gray-50 p-10">
                <h2 className="text-2xl font-serif font-medium mb-8">Summary</h2>

                <dl className="space-y-6 text-sm text-gray-600">
                <div className="flex items-center justify-between">
                    <dt>Subtotal</dt>
                    <dd className="font-medium text-gray-900">${cartTotal.toFixed(2)}</dd>
                </div>
                <div className="flex items-center justify-between">
                    <dt>Shipping</dt>
                    <dd className="font-medium text-gray-900">${SHIPPING_COST.toFixed(2)}</dd>
                </div>
                <div className="flex items-center justify-between pb-6 border-b border-gray-200">
                    <dt>Tax</dt>
                    <dd className="font-medium text-gray-900">${tax.toFixed(2)}</dd>
                </div>
                <div className="flex items-center justify-between text-lg font-serif font-medium text-gray-900 pt-2">
                    <dt>Total</dt>
                    <dd>${finalTotal.toFixed(2)}</dd>
                </div>
                </dl>

                <div className="mt-10 space-y-4">
                <button
                    onClick={() => navigate('/checkout')}
                    className="w-full bg-black text-white py-5 px-4 flex items-center justify-center text-xs font-bold uppercase tracking-[0.2em] hover:bg-accent transition-colors"
                >
                    Proceed to Checkout <ArrowRight className="ml-2" size={16} />
                </button>
                <button
                    onClick={clearCart}
                    className="w-full bg-transparent text-gray-400 py-3 text-xs uppercase tracking-widest hover:text-red-500 transition-colors"
                >
                    Clear Bag
                </button>
                </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};