import React from 'react';

export const PrivacyPolicy: React.FC = () => {
  return (
    <div className="bg-white min-h-screen pt-32 pb-20">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <h1 className="text-5xl font-serif mb-12">Privacy Policy</h1>
        
        <div className="prose prose-lg text-gray-600 prose-headings:font-serif prose-headings:text-black">
          <p className="lead text-xl text-gray-900 mb-8">
            At LuxeStep, we value your privacy as much as your style. This policy outlines how we handle your personal information.
          </p>
          
          <h3>1. Information We Collect</h3>
          <p>
            We collect information you provide directly to us, such as when you create an account, make a purchase, or sign up for our newsletter. This may include your name, email address, shipping address, and payment information.
          </p>

          <h3>2. How We Use Your Information</h3>
          <p>
            We use the information we collect to:
          </p>
          <ul>
            <li>Process your transactions and manage your orders.</li>
            <li>Send you transactional emails, including order confirmations and shipping updates.</li>
            <li>Communicate with you about new collections, offers, and events (only if you opt-in).</li>
            <li>Improve our website and customer service.</li>
          </ul>

          <h3>3. Data Security</h3>
          <p>
            We implement industry-standard security measures to protect your personal information. Your payment details are encrypted and processed by secure payment gateways; we do not store your full credit card information on our servers.
          </p>

          <h3>4. Cookies</h3>
          <p>
            We use cookies to enhance your browsing experience, analyze site traffic, and understand where our visitors are coming from. You can control cookie settings through your browser.
          </p>

          <h3>5. Contact Us</h3>
          <p>
            If you have any questions about this Privacy Policy, please contact us at privacy@luxestep.com.
          </p>
          
          <div className="mt-12 pt-8 border-t border-gray-100 text-sm text-gray-400">
            Last Updated: October 2024
          </div>
        </div>
      </div>
    </div>
  );
};