import React from 'react';
import { Link } from 'react-router-dom';

const TermsConditions = () => {
  return (
    <div className="min-h-screen pt-24 px-6 pb-24 max-w-4xl mx-auto">
      <div className="mb-8">
        <Link to="/" className="text-brand-600 hover:text-brand-700 font-medium">← Back to Home</Link>
      </div>
      <h1 className="text-4xl font-display font-bold mb-8">Terms & Conditions</h1>
      
      <div className="glass p-8 rounded-3xl space-y-6 text-slate-700 prose max-w-none">
        <p><strong>Last Updated: {new Date().toLocaleDateString()}</strong></p>
        <p>Welcome to EventSphere AI. By accessing or using our platform, you agree to be bound by these Terms & Conditions.</p>
        
        <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">1. Use of the Service</h2>
        <p>You must provide accurate and complete registration information. You are responsible for the security of your passwords and for any use of your account.</p>

        <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">2. Payment and Fees</h2>
        <p>Certain features, such as unlocking vendor contact information, require a one-time fee. All payments are processed securely via our payment partner, Razorpay. By making a payment, you agree to the pricing terms presented at checkout.</p>

        <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">3. User Conduct</h2>
        <p>You agree not to use the platform to harass, abuse, or harm other users, including event vendors and service providers listed on the platform.</p>
        
        <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">4. Limitation of Liability</h2>
        <p>EventSphere AI acts as a marketplace connecting customers and event vendors. We are not responsible for the quality, safety, or legality of the services provided by third-party vendors.</p>

        <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">5. Contact Information</h2>
        <p>If you have questions about these Terms, please contact us at subhash1422005s@gmail.com.</p>
      </div>
    </div>
  );
};

export default TermsConditions;
