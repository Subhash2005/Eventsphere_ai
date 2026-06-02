import React, { useState, useEffect } from 'react';
import { Calendar, Filter, Clock, CheckCircle2, MoreVertical, IndianRupee } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

const VendorBookings = () => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const res = await fetch(`https://eventsphere-ai.onrender.com/api/bookings`);
      if (res.ok) {
        const data = await res.json();
        setBookings(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const totalAmount = bookings.reduce((sum, b) => sum + (b.budget || 0), 0);
  const completedCount = bookings.filter(b => b.status === 'Completed').length;

  return (
    <div className="p-10">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-display font-bold text-slate-900 mb-2">Bookings & Calendar</h1>
          <p className="text-slate-500">Manage your upcoming events and schedule.</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-white border border-slate-200 px-4 py-2.5 rounded-xl font-medium text-slate-700 flex items-center gap-2 hover:bg-slate-50">
            <Filter className="w-4 h-4" /> Filter
          </button>
          <button className="bg-brand-500 hover:bg-brand-600 text-white px-5 py-2.5 rounded-xl font-medium flex items-center gap-2 transition-colors">
            <Calendar className="w-4 h-4" /> Sync Calendar
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {loading ? (
            <p className="text-slate-500">Loading bookings...</p>
          ) : bookings.length === 0 ? (
            <p className="text-slate-500 bg-white p-6 rounded-2xl border border-slate-200">No bookings yet. When a customer books an AI combo, it will appear here.</p>
          ) : (
            bookings.map((booking, i) => {
              const dateObj = new Date(booking.date !== 'TBD' ? booking.date : Date.now());
              const month = dateObj.toLocaleString('default', { month: 'short' });
              const day = dateObj.getDate();

              return (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                  key={booking._id} 
                  className="bg-white border border-slate-200 rounded-2xl p-6 flex items-center justify-between hover:border-brand-300 transition-colors shadow-sm"
                >
                  <div className="flex items-center gap-5">
                    <div className={`w-14 h-14 rounded-xl flex flex-col items-center justify-center font-bold shadow-inner ${
                      booking.status === 'Confirmed' ? 'bg-green-50 text-green-700' : 'bg-brand-50 text-brand-700'
                    }`}>
                      <span className="text-xs font-normal opacity-70">{month}</span>
                      <span className="text-xl leading-none mt-1">{day}</span>
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">{booking.eventName}</h3>
                      <div className="flex items-center gap-4 mt-2">
                        <span className="text-sm font-medium text-slate-500 flex items-center gap-1">
                          <IndianRupee className="w-4 h-4" /> {booking.budget.toLocaleString()}
                        </span>
                        <span className="text-sm font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded">{booking.eventType}</span>
                        <span className="text-sm font-medium text-brand-600 bg-brand-50 px-2 py-0.5 rounded">{booking.comboName}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    {booking.status === 'Confirmed' ? (
                      <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> Confirmed
                      </span>
                    ) : (
                      <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-xs font-bold flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {booking.status}
                      </span>
                    )}
                    <button className="text-slate-400 hover:text-slate-900 p-2"><MoreVertical className="w-5 h-5" /></button>
                  </div>
                </motion.div>
              );
            })
          )}
        </div>

        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
            <h3 className="font-bold text-slate-900 mb-4">Quick Stats</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
                <span className="text-slate-600 font-medium">Total Bookings</span>
                <span className="font-bold text-slate-900">{bookings.length}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
                <span className="text-slate-600 font-medium">Total Value</span>
                <span className="font-bold text-brand-600">₹{totalAmount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
                <span className="text-slate-600 font-medium">Completed Events</span>
                <span className="font-bold text-green-600">{completedCount}</span>
              </div>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-brand-500 to-accent-500 rounded-3xl p-6 text-white shadow-lg">
            <h3 className="font-bold mb-2">Need more leads?</h3>
            <p className="text-sm text-brand-100 mb-4">Promote your business in the customer marketplace to get 3x more bookings.</p>
            <button className="w-full bg-white text-brand-600 font-bold py-2.5 rounded-xl hover:bg-brand-50 transition-colors">Start Promotion</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VendorBookings;
