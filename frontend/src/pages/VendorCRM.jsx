import React, { useState } from 'react';
import { Mail, Phone, MessageSquare, Search, Filter, MoreVertical, Star, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

const CRM_LEADS = [
  { id: 1, name: 'Rahul Sharma', event: 'Wedding', date: 'Oct 15, 2026', status: 'Active Negotiation', phone: '+91 98765 43210', email: 'rahul@example.com', budget: 150000, value: 'High' },
  { id: 2, name: 'Priya Patel', event: 'Corporate Summit', date: 'Nov 02, 2026', status: 'Quote Sent', phone: '+91 91234 56789', email: 'priya.p@techcorp.com', budget: 85000, value: 'Medium' },
  { id: 3, name: 'Vikram Singh', event: '21st Birthday', date: 'Oct 18, 2026', status: 'Booked', phone: '+91 99887 76655', email: 'vikram@example.com', budget: 45000, value: 'Medium' },
  { id: 4, name: 'Anita Desai', event: 'Anniversary', date: 'Dec 12, 2026', status: 'Initial Contact', phone: '+91 90000 11111', email: 'anita.d@gmail.com', budget: 250000, value: 'High' },
  { id: 5, name: 'Rohan Gupta', event: 'Engagement', date: 'Jan 05, 2027', status: 'Lost', phone: '+91 98888 22222', email: 'rohan.g@example.com', budget: 30000, value: 'Low' },
];

const VendorCRM = () => {
  const [search, setSearch] = useState('');
  const [showBulkModal, setShowBulkModal] = useState(false);
  const [sendingStatus, setSendingStatus] = useState(null); // 'sending', 'done', null

  const handleBulkCampaign = () => {
    setShowBulkModal(true);
    setSendingStatus('sending');
    setTimeout(() => {
      setSendingStatus('done');
    }, 2500); // Simulate API call
  };

  return (
    <div className="p-10 h-[calc(100vh-2rem)] flex flex-col relative">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-display font-bold text-slate-900 mb-2">Customer CRM</h1>
          <p className="text-slate-500">Manage leads, send quotes, and communicate with clients.</p>
        </div>
        <button 
          onClick={handleBulkCampaign}
          className="bg-brand-500 hover:bg-brand-600 text-white px-5 py-2.5 rounded-xl font-medium flex items-center gap-2 transition-colors shadow-lg shadow-brand-500/20"
        >
          <Mail className="w-4 h-4" /> Bulk Email Campaign
        </button>
      </div>

      {showBulkModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-3xl p-8 max-w-sm w-full text-center shadow-2xl"
          >
            {sendingStatus === 'sending' ? (
              <>
                <div className="w-16 h-16 border-4 border-brand-100 border-t-brand-500 rounded-full animate-spin mx-auto mb-6"></div>
                <h3 className="text-xl font-bold font-display mb-2">Sending Campaign...</h3>
                <p className="text-slate-500 text-sm">Dispatching customized emails to all your CRM leads based on their event types and status.</p>
              </>
            ) : (
              <>
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold font-display mb-2 text-green-600">Campaign Sent Successfully!</h3>
                <p className="text-slate-500 text-sm mb-6">Successfully dispatched emails to {CRM_LEADS.length} active leads. You'll be notified of any responses.</p>
                <button onClick={() => setShowBulkModal(false)} className="w-full bg-slate-900 text-white font-bold py-3 rounded-xl hover:bg-slate-800 transition-colors">
                  Close
                </button>
              </>
            )}
          </motion.div>
        </div>
      )}

      <div className="bg-white border border-slate-200 rounded-3xl p-6 flex-1 flex flex-col shadow-sm">
        <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search clients by name, email or event..." 
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-brand-500 transition-colors"
            />
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl font-medium text-slate-700 flex items-center gap-2 hover:bg-slate-100">
              <Filter className="w-4 h-4" /> Status
            </button>
            <button className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl font-medium text-slate-700 flex items-center gap-2 hover:bg-slate-100">
              <Star className="w-4 h-4 text-slate-400" /> Lead Value
            </button>
          </div>
        </div>

        <div className="overflow-x-auto flex-1">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-sm text-slate-500">
                <th className="pb-3 font-medium px-4">Client Name</th>
                <th className="pb-3 font-medium px-4">Event Details</th>
                <th className="pb-3 font-medium px-4">Contact Info</th>
                <th className="pb-3 font-medium px-4">Status</th>
                <th className="pb-3 font-medium px-4">Budget</th>
                <th className="pb-3 font-medium px-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {CRM_LEADS.filter(l => l.name.toLowerCase().includes(search.toLowerCase()) || l.event.toLowerCase().includes(search.toLowerCase())).map((lead, i) => (
                <motion.tr 
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                  key={lead.id} 
                  className="border-b border-slate-100 hover:bg-slate-50 transition-colors group"
                >
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-brand-100 text-brand-600 font-bold flex items-center justify-center">
                        {lead.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-bold text-slate-900">{lead.name}</div>
                        <div className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                          {lead.value === 'High' && <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />}
                          {lead.value} Value
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="font-medium text-slate-800">{lead.event}</div>
                    <div className="text-sm text-slate-500">{lead.date}</div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2 text-sm text-slate-600 mb-1"><Phone className="w-3.5 h-3.5 text-slate-400" /> {lead.phone}</div>
                    <div className="flex items-center gap-2 text-sm text-slate-600"><Mail className="w-3.5 h-3.5 text-slate-400" /> {lead.email}</div>
                  </td>
                  <td className="py-4 px-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-bold inline-flex items-center gap-1
                      ${lead.status === 'Booked' ? 'bg-green-100 text-green-700' : 
                        lead.status === 'Quote Sent' ? 'bg-blue-100 text-blue-700' :
                        lead.status === 'Lost' ? 'bg-red-100 text-red-700' : 'bg-orange-100 text-orange-700'}`}
                    >
                      {lead.status === 'Booked' && <CheckCircle2 className="w-3 h-3" />}
                      {lead.status}
                    </span>
                  </td>
                  <td className="py-4 px-4 font-bold text-slate-900">
                    ₹{lead.budget.toLocaleString()}
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 bg-brand-50 text-brand-600 rounded-lg hover:bg-brand-100" title="Message">
                        <MessageSquare className="w-4 h-4" />
                      </button>
                      <button className="px-3 py-2 bg-slate-900 text-white rounded-lg text-xs font-bold hover:bg-slate-800">
                        Send Quote
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default VendorCRM;
