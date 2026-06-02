import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const ContactUs = () => {
  return (
    <div className="min-h-screen pt-24 px-6 pb-24 max-w-4xl mx-auto">
      <div className="mb-8">
        <Link to="/" className="text-brand-600 hover:text-brand-700 font-medium">← Back to Home</Link>
      </div>
      <h1 className="text-4xl font-display font-bold mb-8">Contact Us</h1>
      
      <div className="glass p-8 rounded-3xl space-y-8">
        <p className="text-lg text-slate-600">
          We are here to help! If you have any questions, concerns, or need assistance with EventSphere AI, please reach out to us using the contact details below.
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-brand-100 text-brand-600 rounded-full flex items-center justify-center shrink-0">
              <Phone className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold mb-1">Phone</h3>
              <p className="text-slate-600">+91 7695903778</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-brand-100 text-brand-600 rounded-full flex items-center justify-center shrink-0">
              <Mail className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold mb-1">Email</h3>
              <p className="text-slate-600">subhash1422005s@gmail.com</p>
            </div>
          </div>
          
          <div className="flex items-start gap-4 md:col-span-2">
            <div className="w-12 h-12 bg-brand-100 text-brand-600 rounded-full flex items-center justify-center shrink-0">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold mb-1">Operating Address</h3>
              <p className="text-slate-600">EventSphere Headquarters<br/>Chennai, Tamil Nadu, India</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
