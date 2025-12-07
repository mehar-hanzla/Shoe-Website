import React from 'react';

export const Terms: React.FC = () => {
  return (
    <div className="bg-white min-h-screen pt-32 pb-20">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <h1 className="text-5xl font-serif mb-12">Terms of Service</h1>
        
        <div className="prose prose-lg text-gray-600 prose-headings:font-serif prose-headings:text-black">
          <p className="lead text-xl text-gray-900 mb-8">
            Welcome to LuxeStep. By accessing our store, you agree to these terms.
          </p>
          
          <h3>1. General Conditions</h3>
          <p>
            We reserve the right to refuse service to anyone for any reason at any time. You understand that your content (excluding credit card information) may be transferred unencrypted and involve transmissions over various networks.
          </p>

          <h3>2. Products and Services</h3>
          <p>
            Certain products may be available exclusively online through the website. These products may have limited quantities and are subject to return or exchange only according to our Return Policy. We have made every effort to display as accurately as possible the colors and images of our products.
          </p>

          <h3>3. Pricing</h3>
          <p>
            Prices for our products are subject to change without notice. We reserve the right at any time to modify or discontinue the Service (or any part or content thereof) without notice at any time.
          </p>

          <h3>4. Accuracy of Billing</h3>
          <p>
            We reserve the right to refuse any order you place with us. We may, in our sole discretion, limit or cancel quantities purchased per person, per household or per order.
          </p>
        </div>
      </div>
    </div>
  );
};