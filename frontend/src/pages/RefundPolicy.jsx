import React from 'react';
import { Link } from 'react-router-dom';

const RefundPolicy = () => {
  return (
    <div className="min-h-screen pt-24 px-6 pb-24 max-w-4xl mx-auto">
      <div className="mb-8">
        <Link to="/" className="text-brand-600 hover:text-brand-700 font-medium">← Back to Home</Link>
      </div>
      <h1 className="text-4xl font-display font-bold mb-8">Cancellation & Refund Policy</h1>
      
      <div className="glass p-8 rounded-3xl space-y-6 text-slate-700 prose max-w-none">
        <p><strong>Last Updated: {new Date().toLocaleDateString()}</strong></p>
        
        <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">1. Digital Unlock Fees</h2>
        <p>The ₹25 fee paid to unlock a vendor's contact information or profile is an instant digital service. Due to the immediate delivery of this information, this fee is strictly <strong>non-refundable</strong>.</p>

        <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">2. Vendor Bookings & Services</h2>
        <p>EventSphere AI acts strictly as a marketplace to connect you with third-party vendors. We do not directly handle the massive booking deposits or final payments for the vendors' services.</p>
        <p>Any cancellation of actual event services (such as catering, decoration, or venue rentals) is subject to the individual cancellation and refund policy of that specific vendor. EventSphere AI is not liable for refunds related to the actual event execution.</p>

        <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">3. Fraudulent Transactions</h2>
        <p>If you believe a transaction on your account was made fraudulently or in error by our system, please contact us within 7 days at subhash1422005s@gmail.com for an investigation.</p>
      </div>
    </div>
  );
};

export default RefundPolicy;
