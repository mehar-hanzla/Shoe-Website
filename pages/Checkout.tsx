import React, { useState, useEffect } from 'react';
import { useCart } from '../contexts/CartContext';
import { useNavigate } from 'react-router-dom';
import { SHIPPING_COST, TAX_RATE } from '../constants';
import { CheckoutDetails } from '../types';
import { useAuth } from '../contexts/AuthContext';
import { useOrders } from '../contexts/OrderContext';
import { useNotification } from '../contexts/NotificationContext';
import { useEmail } from '../contexts/EmailContext';
import { Check, Lock, CreditCard } from 'lucide-react';

// Card Icons
const VisaIcon = () => (
  <svg viewBox="0 0 48 48" className="h-8 w-auto">
    <path fill="#1A1F71" d="M22.5 28.5H19l1.8-11.5h3.6l-1.9 11.5zm8.7-11.2c-.3-.1-1-.2-1.7-.2-1.9 0-3.3 1-3.3 2.4 0 1.1 1 1.7 1.7 2 .7.4 1 .6 1 .9 0 .5-.6.7-1.1.7-.8 0-1.2-.1-1.8-.4l-.3-.1-.3 1.9c.5.2 1.4.4 2.3.4 2.2 0 3.6-1.1 3.6-2.8 0-.9-.5-1.7-1.7-2.2-.6-.3-.9-.5-.9-.8 0-.3.3-.6 1-.6.6 0 1 .1 1.5.3l.2.1.2-1.7zm3.8 0l-1.4 7.6h-2.5l2.4-11h-2.7c-1.1 0-1.7.5-2 .9l-.1.4-6.3 15.1h3.7l.7-2h4.6l.4 2h3.2l-1.9-8.5.3-1.6c.1.4.3 1.1.6 2.1z" />
  </svg>
);

const MasterCardIcon = () => (
  <svg viewBox="0 0 48 48" className="h-8 w-auto">
    <rect width="48" height="48" rx="4" fill="#1d1d1b" fillOpacity="0" />
    <path fill="#ff5f00" d="M22,24c0-4.6,2.1-8.7,5.4-11.5c-2.9-2.6-6.8-4.2-11.1-4.2C7.3,8.3,0,15.3,0,24s7.3,15.7,16.3,15.7 c4.3,0,8.1-1.6,11.1-4.2C24.1,32.7,22,28.6,22,24z" />
    <path fill="#eb001b" d="M31.7,39.7c9,0,16.3-7,16.3-15.7S40.7,8.3,31.7,8.3c-4.3,0-8.1,1.6-11.1,4.2c3.3,2.8,5.4,6.9,5.4,11.5 s-2.1,8.7-5.4,11.5C23.6,38.1,27.4,39.7,31.7,39.7z" />
    <path fill="#f79e1b" d="M26,12.5c3.3,2.8,5.4,6.9,5.4,11.5s-2.1,8.7-5.4,11.5c-3.3-2.8-5.4-6.9-5.4-11.5S22.7,15.3,26,12.5z" />
  </svg>
);

// Form Input Component
const InputField = ({ label, name, value, onChange, type = "text", placeholder = "", width = "col-span-2", maxLength, icon }: any) => (
  <div className={width}>
      <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">{label}</label>
      <div className="relative">
        <input 
            required 
            type={type} 
            name={name} 
            placeholder={placeholder}
            value={value} 
            onChange={onChange} 
            maxLength={maxLength}
            className="w-full border-b border-gray-300 py-3 text-lg font-serif focus:outline-none focus:border-black transition-colors bg-transparent placeholder-gray-200" 
        />
        {icon && <div className="absolute right-0 bottom-3">{icon}</div>}
      </div>
  </div>
);

export const Checkout: React.FC = () => {
  const { items, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const { addOrder } = useOrders();
  const { showNotification } = useNotification();
  const { sendEmail } = useEmail();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const [step, setStep] = useState(1); // 1: Info, 2: Payment, 3: Success
  const [cardBrand, setCardBrand] = useState<'visa' | 'mastercard' | 'unknown'>('unknown');

  const [formData, setFormData] = useState<CheckoutDetails>({
    fullName: user?.name || '',
    email: user?.email || '',
    address: '',
    city: '',
    zip: '',
    cardNumber: '',
    expiry: '',
    cvv: ''
  });

  const tax = cartTotal * TAX_RATE;
  const finalTotal = cartTotal + tax + SHIPPING_COST;

  // Handle Input Changes with Special Logic for Card
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    
    if (name === 'cardNumber') {
      // Remove spaces for processing
      const rawValue = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
      
      // Detect Brand
      if (rawValue.startsWith('4')) setCardBrand('visa');
      else if (/^5[1-5]/.test(rawValue)) setCardBrand('mastercard');
      else setCardBrand('unknown');

      // Add spaces every 4 digits
      const formatted = rawValue.match(/.{1,4}/g)?.join(' ') || rawValue;
      
      setFormData({ ...formData, [name]: formatted });
    } else if (name === 'expiry') {
        // Expiry formatting MM/YY
        let val = value.replace(/\D/g, '');
        if (val.length >= 2) {
            val = val.slice(0, 2) + '/' + val.slice(2, 4);
        }
        setFormData({ ...formData, [name]: val });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const generateReceiptEmail = (orderId: string) => {
    const date = new Date().toLocaleDateString();
    
    return `
      <div style="font-family: serif; color: #000; padding: 20px;">
        <h1 style="font-size: 24px; margin-bottom: 20px;">Receipt for Order #${orderId}</h1>
        <p style="font-family: sans-serif; font-size: 14px; color: #666; margin-bottom: 20px;">
          Dear ${formData.fullName},<br/><br/>
          Thank you for your purchase from LuxeStep. We are preparing your order for shipment.
        </p>
        
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px; font-family: sans-serif; font-size: 14px;">
          <tr style="border-bottom: 1px solid #eee; text-align: left;">
            <th style="padding: 10px 0;">Item</th>
            <th style="padding: 10px 0;">Qty</th>
            <th style="padding: 10px 0; text-align: right;">Price</th>
          </tr>
          ${items.map(item => `
            <tr style="border-bottom: 1px solid #eee;">
              <td style="padding: 10px 0;">${item.name} (${item.brand})</td>
              <td style="padding: 10px 0;">${item.quantity}</td>
              <td style="padding: 10px 0; text-align: right;">$${(item.price * item.quantity).toFixed(2)}</td>
            </tr>
          `).join('')}
        </table>

        <div style="text-align: right; font-family: sans-serif; font-size: 14px;">
          <p>Subtotal: $${cartTotal.toFixed(2)}</p>
          <p>Shipping: $${SHIPPING_COST.toFixed(2)}</p>
          <p>Tax: $${tax.toFixed(2)}</p>
          <p style="font-weight: bold; font-size: 16px;">Total: $${finalTotal.toFixed(2)}</p>
        </div>

        <p style="font-family: sans-serif; font-size: 12px; color: #999; margin-top: 30px; text-align: center;">
          Shipping to: ${formData.address}, ${formData.city} ${formData.zip}
        </p>
      </div>
    `;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
      window.scrollTo(0,0);
      return;
    }

    setIsProcessing(true);
    
    // Simulate Gateway Processing
    setTimeout(() => {
      const orderId = Math.random().toString(36).substr(2, 9).toUpperCase();

      // 1. Save to "Database" (Order Context)
      addOrder(items, finalTotal, formData.address);
      
      // 2. Send "Email" to Internal Inbox
      sendEmail(
        formData.email, 
        `Order Confirmation #${orderId}`, 
        generateReceiptEmail(orderId)
      );

      // 3. Show System Notification
      showNotification('email', 'Order Confirmation Sent', `Receipt sent to app Inbox.`);
      showNotification('success', 'Payment Successful', `Transaction ID: ${orderId}`);

      setIsProcessing(false);
      clearCart();
      setStep(3);
      window.scrollTo(0,0);
    }, 2500);
  };

  if (items.length === 0 && step !== 3) {
    navigate('/');
    return null;
  }

  if (step === 3) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <div className="max-w-xl w-full text-center">
          <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-8 animate-in zoom-in duration-500">
            <Check className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-5xl font-serif font-medium text-gray-900 mb-6">Order Confirmed</h2>
          <p className="text-gray-500 mb-12 text-lg leading-relaxed">
            Thank you for your purchase, {formData.fullName}. <br/>
            We have sent a receipt to your <b>LuxeStep Inbox</b>.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
             <button onClick={() => navigate('/account')} className="bg-white border border-black text-black py-4 px-12 uppercase tracking-[0.2em] font-bold text-xs hover:bg-black hover:text-white transition-colors">View Order & Receipt</button>
             <button onClick={() => navigate('/')} className="bg-black text-white py-4 px-12 uppercase tracking-[0.2em] font-bold text-xs hover:bg-gray-900 transition-colors">Return Home</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen py-20">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="lg:grid lg:grid-cols-2 lg:gap-x-24">
          
          {/* Form Section */}
          <div className="mb-16 lg:mb-0">
            <div className="flex items-center gap-4 mb-12 text-sm uppercase tracking-widest font-bold">
                <span className={step === 1 ? 'text-black' : 'text-gray-300'}>01. Shipping</span>
                <span className="text-gray-300">/</span>
                <span className={step === 2 ? 'text-black' : 'text-gray-300'}>02. Payment</span>
            </div>
            
            <h2 className="text-4xl font-serif font-medium text-gray-900 mb-12">
                {step === 1 ? 'Shipping Details' : 'Payment Method'}
            </h2>
            
            <form onSubmit={handleSubmit}>
              {step === 1 ? (
                <div className="grid grid-cols-2 gap-x-8 gap-y-10 animate-fade-up">
                  <InputField label="Full Name" name="fullName" value={formData.fullName} onChange={handleChange} />
                  <InputField label="Email Address" name="email" type="email" value={formData.email} onChange={handleChange} />
                  <InputField label="Address" name="address" value={formData.address} onChange={handleChange} />
                  <InputField label="City" name="city" width="col-span-1" value={formData.city} onChange={handleChange} />
                  <InputField label="Zip Code" name="zip" width="col-span-1" value={formData.zip} onChange={handleChange} />
                </div>
              ) : (
                <div className="animate-fade-up">
                  
                  {/* Secure Payment Badge */}
                  <div className="bg-gray-50 border border-gray-100 rounded-lg p-4 mb-8 flex items-center gap-3">
                    <Lock size={16} className="text-green-600" />
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-500">Secure SSL Encrypted Transaction</span>
                  </div>

                  <div className="flex gap-4 mb-8">
                     <div className={`border rounded px-4 py-2 transition-all ${cardBrand === 'visa' ? 'border-black bg-gray-50 shadow-sm' : 'border-gray-200 opacity-50'}`}>
                       <VisaIcon />
                     </div>
                     <div className={`border rounded px-4 py-2 transition-all ${cardBrand === 'mastercard' ? 'border-black bg-gray-50 shadow-sm' : 'border-gray-200 opacity-50'}`}>
                       <MasterCardIcon />
                     </div>
                  </div>

                  <div className="grid grid-cols-2 gap-x-8 gap-y-10">
                    <InputField 
                        label="Card Number" 
                        name="cardNumber" 
                        placeholder="0000 0000 0000 0000" 
                        value={formData.cardNumber} 
                        onChange={handleChange} 
                        maxLength={19}
                        icon={<CreditCard size={20} className="text-gray-300" />}
                    />
                    <InputField label="Expiry Date" name="expiry" placeholder="MM/YY" width="col-span-1" value={formData.expiry} onChange={handleChange} maxLength={5} />
                    <InputField label="CVV" name="cvv" placeholder="123" width="col-span-1" type="password" value={formData.cvv} onChange={handleChange} maxLength={3} />
                  </div>
                </div>
              )}

              <div className="mt-16 flex items-center justify-between">
                {step === 2 && (
                  <button type="button" onClick={() => setStep(1)} className="text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-black">
                    Back
                  </button>
                )}
                <button
                  type="submit"
                  disabled={isProcessing}
                  className={`ml-auto bg-black text-white py-4 px-10 text-xs font-bold uppercase tracking-[0.2em] hover:bg-gray-800 transition-colors ${isProcessing ? 'opacity-70 cursor-not-allowed' : ''}`}
                >
                  {isProcessing ? 'Processing Payment...' : step === 1 ? 'Continue' : `Pay $${finalTotal.toFixed(2)}`}
                </button>
              </div>
            </form>
          </div>

          {/* Order Summary Sidebar */}
          <div className="bg-gray-50 p-10 h-fit sticky top-32 animate-fade-up" style={{animationDelay: '0.2s'}}>
            <h3 className="font-serif text-2xl mb-8">Order Summary</h3>
            <ul className="divide-y divide-gray-200 mb-8">
                {items.map((item) => (
                <li key={item.id} className="flex py-6">
                    <img src={item.image} alt={item.name} className="h-20 w-16 object-cover bg-white" />
                    <div className="ml-6 flex-1">
                        <h4 className="font-serif text-lg">{item.name}</h4>
                        <p className="text-xs uppercase tracking-wider text-gray-500 mt-1">{item.brand}</p>
                        <p className="text-sm mt-2 text-gray-900">Qty {item.quantity}</p>
                    </div>
                    <p className="font-medium text-gray-900">${(item.price * item.quantity).toFixed(2)}</p>
                </li>
                ))}
            </ul>
            <div className="space-y-4 text-sm text-gray-600 border-t border-gray-200 pt-6">
                <div className="flex justify-between"><span>Subtotal</span><span>${cartTotal.toFixed(2)}</span></div>
                <div className="flex justify-between"><span>Shipping</span><span>${SHIPPING_COST.toFixed(2)}</span></div>
                <div className="flex justify-between"><span>Taxes</span><span>${tax.toFixed(2)}</span></div>
                <div className="flex justify-between text-black font-serif text-xl pt-4 border-t border-gray-200 mt-4">
                    <span>Total</span><span>${finalTotal.toFixed(2)}</span>
                </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};