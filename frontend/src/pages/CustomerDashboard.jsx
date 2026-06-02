import React from 'react';
import { motion } from 'framer-motion';
import { Search, MapPin, Calendar, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const CustomerDashboard = () => {
  const { user } = useAuth();
  const firstName = user?.name ? user.name.split(' ')[0] : 'Customer';

  return (
    <div className="min-h-screen pt-24 px-6 pb-24 max-w-7xl mx-auto flex flex-col items-center relative">
      <div className="absolute top-28 left-8">
        <Link to="/" className="text-slate-500 hover:text-brand-600 font-medium">← Back to Home</Link>
      </div>
       <motion.div 
         initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
         className="text-center mb-12"
       >
         <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">Welcome back, <span className="text-brand-500">{firstName}</span></h1>
         <p className="text-slate-600 text-lg">What kind of event are you planning today?</p>
       </motion.div>

       {/* AI Search Bar moved from old landing page */}
       <motion.div 
         initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
         className="w-full max-w-4xl bg-white rounded-2xl p-4 shadow-xl flex flex-col md:flex-row gap-4 mb-16 border border-slate-100"
       >
         <div className="flex-1 flex items-center bg-slate-50 rounded-xl px-4 py-3 border border-slate-200">
           <Search className="w-5 h-5 text-slate-400 mr-3" />
           <input type="text" placeholder="Event Type" className="w-full bg-transparent border-none outline-none text-slate-700" />
         </div>
         <div className="flex-1 flex items-center bg-slate-50 rounded-xl px-4 py-3 border border-slate-200">
           <MapPin className="w-5 h-5 text-slate-400 mr-3" />
           <input type="text" placeholder="Location" className="w-full bg-transparent border-none outline-none text-slate-700" />
         </div>
         <div className="flex-1 flex items-center bg-slate-50 rounded-xl px-4 py-3 border border-slate-200">
           <Calendar className="w-5 h-5 text-slate-400 mr-3" />
           <input type="text" placeholder="Date" className="w-full bg-transparent border-none outline-none text-slate-700" />
         </div>
         <Link to="/customer/create" className="bg-brand-500 hover:bg-brand-600 text-white px-8 py-3 rounded-xl font-medium transition-colors flex items-center justify-center gap-2">
           Start <ArrowRight className="w-4 h-4" />
         </Link>
       </motion.div>

       <div className="grid md:grid-cols-3 gap-8 w-full max-w-5xl">
          <Link to="/customer/planner" className="bg-white p-8 rounded-3xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all border border-slate-100 flex flex-col items-center text-center group">
             <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-500 transition-colors">
               <span className="text-3xl">📊</span>
             </div>
             <h3 className="text-xl font-bold font-display mb-2">AI Budget Planner</h3>
             <p className="text-slate-500">Distribute your budget smartly</p>
          </Link>
          <Link to="/customer/create" className="bg-white p-8 rounded-3xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all border border-slate-100 flex flex-col items-center text-center group">
             <div className="w-16 h-16 bg-brand-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-brand-500 transition-colors">
               <span className="text-3xl">✨</span>
             </div>
             <h3 className="text-xl font-bold font-display mb-2">Event Recommendations</h3>
             <p className="text-slate-500">Get AI-tailored packages</p>
          </Link>
          <Link to="/customer/vendors" className="bg-white p-8 rounded-3xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all border border-slate-100 flex flex-col items-center text-center group">
             <div className="w-16 h-16 bg-purple-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-purple-500 transition-colors">
               <span className="text-3xl">🏪</span>
             </div>
             <h3 className="text-xl font-bold font-display mb-2">Vendor Marketplace</h3>
             <p className="text-slate-500">Browse and book top vendors</p>
          </Link>
       </div>
    </div>
  );
};

export default CustomerDashboard;
