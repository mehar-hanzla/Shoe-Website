import React from 'react';

export const Shipping: React.FC = () => {
  return (
    <div className="bg-white min-h-screen pt-32 pb-20">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <h1 className="text-5xl font-serif mb-12">Shipping & Returns</h1>
        
        <div className="space-y-12">
            <section>
                <h2 className="text-2xl font-serif font-medium mb-4">Global Shipping</h2>
                <div className="prose prose-lg text-gray-600">
                    <p className="mb-4">
                        We offer complimentary express shipping on all orders over $200. For orders under $200, a flat rate of $15 applies.
                    </p>
                    <ul className="list-disc pl-5 space-y-2">
                        <li><strong>North America:</strong> 2-4 business days</li>
                        <li><strong>Europe:</strong> 3-5 business days</li>
                        <li><strong>Asia Pacific:</strong> 4-7 business days</li>
                    </ul>
                </div>
            </section>

            <section>
                <h2 className="text-2xl font-serif font-medium mb-4">Packaging</h2>
                <p className="text-gray-600 leading-relaxed">
                    Every pair of LuxeStep shoes arrives in our signature matte black reinforced box, complete with individual dust bags for each shoe and a certificate of authenticity.
                </p>
            </section>

            <section>
                <h2 className="text-2xl font-serif font-medium mb-4">Returns & Exchanges</h2>
                <div className="prose prose-lg text-gray-600">
                    <p className="mb-4">
                        We accept returns of unworn merchandise with original tags and packaging within 30 days of delivery.
                    </p>
                    <p>
                        To initiate a return, please visit your account dashboard or contact our concierge team at support@luxestep.com. Once your return is received and inspected, we will send you an email to notify you that we have received your returned item.
                    </p>
                </div>
            </section>
        </div>
      </div>
    </div>
  );
};