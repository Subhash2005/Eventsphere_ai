import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { IndianRupee, TrendingUp, Calendar, Clock, ArrowUpRight, Lock, Phone, Mail, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const MOCK_LEADS = [
  { id: 1, title: "Ananya's Wedding", date: "Oct 16, 2026", budget: 150000, type: "Wedding", phone: "+91 98765 43210", email: "ananya@example.com" },
  { id: 2, title: "Tech Corp Summit", date: "Oct 17, 2026", budget: 85000, type: "Corporate", phone: "+91 91234 56789", email: "events@techcorp.com" },
  { id: 3, title: "Vikram's 21st", date: "Oct 18, 2026", budget: 45000, type: "Birthday", phone: "+91 99887 76655", email: "vikram@example.com" },
  { id: 4, title: "Diwali Gala", date: "Oct 19, 2026", budget: 120000, type: "Festival", phone: "+91 90000 11111", email: "diwali@community.com" },
];

const VendorDashboard = () => {
  const { user } = useAuth();
  const firstName = user?.name ? user.name.split(' ')[0] : 'Partner';

  const [unlockedLeads, setUnlockedLeads] = useState([]);
  const [unlockingId, setUnlockingId] = useState(null);

  const handleUnlock = (id) => {
    setUnlockingId(id);
    // Simulate Razorpay payment processing
    setTimeout(() => {
      setUnlockedLeads([...unlockedLeads, id]);
      setUnlockingId(null);
    }, 1500);
  };

  return (
    <div className="p-10 relative">
       <div className="absolute top-2 left-8 mt-2">
         <Link to="/" className="text-slate-500 hover:text-brand-600 font-medium">← Back to Home</Link>
       </div>
       <h1 className="text-3xl font-display font-bold text-slate-900 mb-2 mt-4">Team Dashboard</h1>
       <p className="text-slate-500 mb-8">Welcome back, {firstName}. Here is your business overview for today.</p>

       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {/* Stat Cards */}
           <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4 text-green-600">
                <IndianRupee className="w-6 h-6" />
              </div>
              <div className="text-slate-500 font-medium mb-1">Total Revenue</div>
              <div className="text-3xl font-bold text-slate-900">₹8.4M</div>
              <div className="text-green-500 text-sm font-medium flex items-center gap-1 mt-2">
                 <ArrowUpRight className="w-4 h-4" /> +12% this month
              </div>
           </motion.div>

           <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
              <div className="w-12 h-12 bg-brand-100 rounded-xl flex items-center justify-center mb-4 text-brand-600">
                <Calendar className="w-6 h-6" />
              </div>
              <div className="text-slate-500 font-medium mb-1">Upcoming Events</div>
              <div className="text-3xl font-bold text-slate-900">14</div>
              <div className="text-brand-500 text-sm font-medium flex items-center gap-1 mt-2">
                 Next event in 2 days
              </div>
           </motion.div>

           <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4 text-blue-600">
                <TrendingUp className="w-6 h-6" />
              </div>
              <div className="text-slate-500 font-medium mb-1">New Leads</div>
              <div className="text-3xl font-bold text-slate-900">4</div>
              <div className="text-blue-500 text-sm font-medium flex items-center gap-1 mt-2">
                 Ready to unlock
              </div>
           </motion.div>

           <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mb-4 text-orange-600">
                <Clock className="w-6 h-6" />
              </div>
              <div className="text-slate-500 font-medium mb-1">Tasks Pending</div>
              <div className="text-3xl font-bold text-slate-900">28</div>
              <div className="text-orange-500 text-sm font-medium flex items-center gap-1 mt-2">
                 Across 5 active boards
              </div>
           </motion.div>
       </div>

       <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200 p-8">
             <h3 className="text-xl font-bold font-display mb-6 flex items-center justify-between">
               New Customer Inquiries
               <span className="text-sm font-medium text-brand-600 bg-brand-50 px-3 py-1 rounded-full">Unlock to contact</span>
             </h3>
             <div className="space-y-4">
                {MOCK_LEADS.map(lead => {
                  const isUnlocked = unlockedLeads.includes(lead.id);
                  const isUnlocking = unlockingId === lead.id;

                  return (
                    <div key={lead.id} className={`p-5 rounded-2xl border transition-all ${isUnlocked ? 'border-brand-200 bg-brand-50/30' : 'border-slate-200 bg-white hover:border-slate-300'}`}>
                      <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
                        <div className="flex items-center gap-4">
                          <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold ${isUnlocked ? 'bg-brand-100 text-brand-600' : 'bg-slate-100 text-slate-500'}`}>
                            {lead.type.charAt(0)}
                          </div>
                          <div>
                            <div className="font-bold text-slate-900 text-lg">{lead.title}</div>
                            <div className="text-sm text-slate-500 flex items-center gap-3 mt-1">
                               <span><Calendar className="w-3.5 h-3.5 inline mr-1" /> {lead.date}</span>
                               <span><IndianRupee className="w-3.5 h-3.5 inline mr-1" /> Est: ₹{lead.budget.toLocaleString()}</span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="border-t md:border-t-0 md:border-l border-slate-100 pt-4 md:pt-0 md:pl-6 min-w-[200px]">
                          <AnimatePresence mode="wait">
                            {isUnlocked ? (
                              <motion.div 
                                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                                className="space-y-2"
                              >
                                <div className="text-xs font-bold text-green-600 flex items-center gap-1 mb-2"><CheckCircle2 className="w-3 h-3" /> Unlocked</div>
                                <div className="flex items-center gap-2 text-sm text-slate-700 font-medium">
                                  <Phone className="w-4 h-4 text-brand-500" /> {lead.phone}
                                </div>
                                <div className="flex items-center gap-2 text-sm text-slate-700 font-medium">
                                  <Mail className="w-4 h-4 text-brand-500" /> {lead.email}
                                </div>
                              </motion.div>
                            ) : (
                              <motion.div 
                                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                                className="flex flex-col items-center justify-center"
                              >
                                <div className="flex items-center gap-2 text-slate-400 mb-3 text-sm">
                                  <Lock className="w-4 h-4" /> Contact Hidden
                                </div>
                                <button 
                                  onClick={() => handleUnlock(lead.id)}
                                  disabled={isUnlocking}
                                  className="w-full bg-slate-900 hover:bg-slate-800 disabled:bg-slate-300 text-white font-medium py-2 px-4 rounded-lg transition-colors text-sm flex items-center justify-center gap-2"
                                >
                                  {isUnlocking ? (
                                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                  ) : (
                                    <>Pay ₹25 to Unlock</>
                                  )}
                                </button>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </div>
                    </div>
                  );
                })}
             </div>
          </div>
       </div>
    </div>
  );
};

export default VendorDashboard;
