import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
    const [isOpen, setIsOpen] = useState(false);
    
    return (
        <div className="border-b border-gray-200">
            <button 
                onClick={() => setIsOpen(!isOpen)}
                className="w-full py-6 flex items-center justify-between text-left focus:outline-none group"
            >
                <span className={`font-serif text-xl transition-colors ${isOpen ? 'text-black' : 'text-gray-600 group-hover:text-black'}`}>
                    {question}
                </span>
                <span className="ml-6 flex-shrink-0 text-gray-400 group-hover:text-black transition-colors">
                    {isOpen ? <Minus size={20} /> : <Plus size={20} />}
                </span>
            </button>
            <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100 pb-6' : 'max-h-0 opacity-0'}`}>
                <p className="text-gray-600 leading-relaxed max-w-2xl">
                    {answer}
                </p>
            </div>
        </div>
    );
};

export const FAQ: React.FC = () => {
  return (
    <div className="bg-white min-h-screen pt-32 pb-20">
      <div className="max-w-3xl mx-auto px-6 md:px-12">
        <h1 className="text-5xl font-serif mb-6 text-center">Frequently Asked Questions</h1>
        <p className="text-gray-500 text-center mb-16">Everything you need to know about LuxeStep.</p>
        
        <div className="space-y-2">
            <FAQItem 
                question="Are your products authentic?" 
                answer="Absolutely. We guarantee 100% authenticity on every item we sell. We source directly from brands and verified partner boutiques worldwide. Each pair undergoes a multi-point inspection process."
            />
            <FAQItem 
                question="Do you ship internationally?" 
                answer="Yes, we ship to over 100 countries. International shipping times and costs vary by location and are calculated at checkout. Please note that customs duties may apply depending on your country's regulations."
            />
            <FAQItem 
                question="How do I track my order?" 
                answer="Once your order has been dispatched, you will receive a confirmation email containing your tracking number and a link to track the package in real-time."
            />
            <FAQItem 
                question="What payment methods do you accept?" 
                answer="We accept all major credit cards (Visa, MasterCard, American Express), PayPal, and Apple Pay. All transactions are processed via a secure gateway."
            />
            <FAQItem 
                question="Can I cancel or modify my order?" 
                answer="We process orders quickly to ensure fast delivery. If you need to make changes, please contact us within 1 hour of placing your order. Once the order has been processed by our warehouse, we cannot modify it."
            />
        </div>
      </div>
    </div>
  );
};