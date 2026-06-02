import React from 'react';
import { Link } from 'react-router-dom';

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen pt-24 px-6 pb-24 max-w-4xl mx-auto">
      <div className="mb-8">
        <Link to="/" className="text-brand-600 hover:text-brand-700 font-medium">← Back to Home</Link>
      </div>
      <h1 className="text-4xl font-display font-bold mb-8">Privacy Policy</h1>
      
      <div className="glass p-8 rounded-3xl space-y-6 text-slate-700 prose max-w-none">
        <p><strong>Last Updated: {new Date().toLocaleDateString()}</strong></p>
        <p>EventSphere AI ("we", "our", or "us") is committed to protecting your privacy. This Privacy Policy explains how your personal information is collected, used, and disclosed by EventSphere AI.</p>
        
        <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">1. Information We Collect</h2>
        <p>We collect information you provide directly to us when you register for an account, such as your name, email address, phone number, and payment information when you make purchases through our platform.</p>

        <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">2. How We Use Your Information</h2>
        <p>We use the information we collect to operate, maintain, and provide the features and functionality of the Service, as well as to process transactions and send related information including confirmations and receipts.</p>

        <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">3. Security</h2>
        <p>We use strict security measures to protect your information. All payment data is processed securely through Razorpay, our third-party payment gateway, and we do not store your credit card details on our servers.</p>
        
        <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">4. Contact Us</h2>
        <p>If you have any questions about this Privacy Policy, please contact us at subhash1422005s@gmail.com.</p>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
