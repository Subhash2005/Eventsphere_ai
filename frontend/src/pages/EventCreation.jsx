import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Calendar, MapPin, Users, IndianRupee, Info, CheckCircle2, ChevronRight, X, Phone, Mail, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';

import { useAuth } from '../context/AuthContext';

const EVENT_TYPES = ["Wedding", "Birthday", "Corporate", "Engagement", "Farewell", "Festival"];

const EventCreation = () => {
  const { user } = useAuth();
  const firstName = user?.name ? user.name.split(' ')[0] : 'Rahul';
  
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '', type: '', location: '', date: '', guests: '', budget: ''
  });

  const [aiCombos, setAiCombos] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [infoModal, setInfoModal] = useState(null);
  const [unlockedCombos, setUnlockedCombos] = useState([]);
  const [processingId, setProcessingId] = useState(null);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleGenerate = async () => {
    if (!formData.name || !formData.type || !formData.budget) {
      alert("Please fill in Event Name, Type, and Budget to get accurate recommendations!");
      return;
    }
    setIsGenerating(true);
    setStep(2); // Move to loading state

    try {
      const response = await fetch('https://eventsphere-ai.onrender.com/api/generate-packages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      if (!response.ok) throw new Error('Failed to fetch from backend');
      
      const data = await response.json();
      setAiCombos(data);
    } catch (error) {
      console.error("AI Generation Error:", error);
      alert("Sorry, there was an error generating AI packages. Please make sure the backend server is running.");
      setStep(1);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleProceed = async (combo) => {
    const id = combo.id;
    setProcessingId(id);
    try {
      const res = await fetch('https://eventsphere-ai.onrender.com/api/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: 25, currency: 'INR', receipt: `receipt_${id}` })
      });
      const order = await res.json();
      
      const options = {
        key: 'rzp_test_YourTestKeyIdHere', 
        amount: order.amount,
        currency: order.currency,
        name: "EventSphere AI",
        description: "Unlock Vendor Contact Information",
        image: "https://example.com/your_logo",
        order_id: order.id,
        handler: async function (response) {
          // Payment Successful, Create Booking in DB
          try {
            await fetch('https://eventsphere-ai.onrender.com/api/bookings', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                customerId: user._id,
                eventName: formData.name,
                eventType: formData.type,
                budget: formData.budget,
                comboName: combo.name,
                date: formData.date || 'TBD',
                location: formData.location || 'TBD'
              })
            });
            setUnlockedCombos([...unlockedCombos, id]);
          } catch (err) {
            console.error('Failed to save booking', err);
            alert('Payment succeeded but failed to save booking to database.');
          }
        },
        prefill: {
          name: firstName,
          email: `${firstName.toLowerCase()}@example.com`,
          contact: "9999999999"
        },
        theme: {
          color: "#3399cc"
        }
      };

      const rzp1 = new window.Razorpay(options);
      rzp1.on('payment.failed', function (response){
        alert("Payment Failed. Please try again.");
      });
      rzp1.open();

    } catch (error) {
      console.error("Payment initiation failed:", error);
      alert("Could not initiate payment. Is the backend running?");
    } finally {
      setProcessingId(null);
    }
  };

  return (
    <div className="min-h-screen pt-24 px-6 pb-24 flex flex-col items-center relative">
      <div className="absolute top-8 left-8">
        <Link to="/customer/dashboard" className="text-slate-500 hover:text-brand-600 font-medium">← Back to Dashboard</Link>
      </div>

      {/* Info Modal */}
      <AnimatePresence>
        {infoModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setInfoModal(null)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
              className="relative bg-white w-full max-w-lg rounded-3xl p-8 shadow-2xl z-10 max-h-[80vh] flex flex-col"
            >
              <button onClick={() => setInfoModal(null)} className="absolute top-6 right-6 text-slate-400 hover:text-slate-900 bg-slate-100 rounded-full p-1"><X className="w-5 h-5"/></button>
              <h3 className={`text-2xl font-bold font-display mb-1 text-${infoModal.color}-600`}>{infoModal.name}</h3>
              <p className="text-slate-500 font-medium mb-6">{infoModal.provider}</p>
              
              <div className="overflow-y-auto pr-2 no-scrollbar">
                <div className="bg-slate-50 p-4 rounded-xl mb-6 flex items-center gap-3">
                  <Info className="w-5 h-5 text-brand-500 shrink-0" />
                  <p className="text-sm text-slate-700">This team handles everything listed below from start to finish. You only pay them directly for their services.</p>
                </div>
                <h4 className="font-bold text-slate-900 mb-4">What's Included (10 Items)</h4>
                <ul className="space-y-4">
                  {infoModal.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className={`w-5 h-5 text-${infoModal.color}-500 shrink-0`} /> 
                      <span className="text-slate-700 font-medium">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-5xl w-full"
      >
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-brand-100 text-brand-600 mb-6">
            <Sparkles className="w-8 h-8" />
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Create Your <span className="text-brand-500">Event</span>
          </h1>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">
            Tell our AI about your event, and we'll instantly generate personalized vendor packages tailored to your budget and needs.
          </p>
        </div>

        {step === 1 ? (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="glass p-8 rounded-3xl max-w-2xl mx-auto"
          >
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Event Name</label>
                <input 
                  type="text" name="name" onChange={handleChange}
                  className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-500"
                  placeholder={`e.g. ${firstName}'s 25th Birthday Bash`}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-3">Event Type</label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {EVENT_TYPES.map(type => (
                    <div 
                      key={type}
                      onClick={() => setFormData({...formData, type})}
                      className={`cursor-pointer px-4 py-3 rounded-xl border text-center font-medium transition-all ${
                        formData.type === type 
                          ? 'bg-brand-500 text-white border-brand-500 shadow-md' 
                          : 'bg-white text-slate-600 border-slate-200 hover:border-brand-300'
                      }`}
                    >
                      {type}
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Location</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <MapPin className="h-5 w-5 text-slate-400" />
                      </div>
                      <input 
                        type="text" name="location" onChange={handleChange}
                        className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-500"
                        placeholder="City or Area"
                      />
                    </div>
                 </div>
                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Date</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Calendar className="h-5 w-5 text-slate-400" />
                      </div>
                      <input 
                        type="date" name="date" onChange={handleChange}
                        className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-500"
                      />
                    </div>
                 </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Number of Guests</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Users className="h-5 w-5 text-slate-400" />
                      </div>
                      <input 
                        type="number" name="guests" onChange={handleChange}
                        className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-500"
                        placeholder="e.g. 500"
                      />
                    </div>
                 </div>
                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Budget Range</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <IndianRupee className="h-5 w-5 text-slate-400" />
                      </div>
                      <input 
                        type="number" name="budget" onChange={handleChange}
                        className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-500"
                        placeholder="e.g. 100000"
                      />
                    </div>
                 </div>
              </div>

              <button 
                onClick={handleGenerate}
                className="w-full mt-6 bg-slate-900 hover:bg-slate-800 text-white font-medium py-4 rounded-xl transition-all shadow-xl flex items-center justify-center gap-2 transform hover:-translate-y-0.5"
              >
                <Sparkles className="w-5 h-5 text-brand-400" />
                Get AI Recommendations
              </button>
            </div>
          </motion.div>
        ) : isGenerating ? (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="w-full flex flex-col items-center justify-center py-20"
          >
            <div className="w-16 h-16 border-4 border-brand-200 border-t-brand-500 rounded-full animate-spin mb-6"></div>
            <h2 className="text-2xl font-bold font-display text-slate-900 mb-2">Analyzing your request...</h2>
            <p className="text-slate-500">Hugging Face AI is dynamically generating custom event combos.</p>
          </motion.div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full"
          >
            <div className="mb-8 flex items-center justify-between">
               <h2 className="text-2xl font-display font-bold">AI Recommended Combos</h2>
               <button onClick={() => setStep(1)} className="text-slate-500 hover:text-brand-500 font-medium">Edit Details</button>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
               {aiCombos.length === 0 && <p className="text-slate-500">No combos generated.</p>}
               {aiCombos.map((combo) => {
                 const isUnlocked = unlockedCombos.includes(combo.id);
                 const isProcessing = processingId === combo.id;
                 const estimatedCost = combo.estimatedCost;

                 const colorMap = {
                   blue: { text: 'text-blue-600', border: 'border-t-blue-500', btn: 'bg-blue-50 hover:bg-blue-100 text-blue-700' },
                   brand: { text: 'text-brand-600', border: 'border-t-brand-500', btn: 'bg-brand-500 hover:bg-brand-600 text-white shadow-brand-500/30' },
                   purple: { text: 'text-purple-600', border: 'border-t-purple-500', btn: 'bg-purple-50 hover:bg-purple-100 text-purple-700' }
                 };
                 const theme = colorMap[combo.color] || colorMap['brand'];

                 return (
                   <div key={combo.id} className={`glass p-6 rounded-3xl border-t-4 ${theme.border} relative flex flex-col transition-transform ${combo.isRecommended ? 'shadow-2xl md:-translate-y-4 hover:-translate-y-6' : 'hover:-translate-y-2'}`}>
                     {combo.isRecommended && (
                       <div className="absolute top-0 right-6 -translate-y-1/2 bg-gradient-to-r from-brand-500 to-accent-500 text-white px-3 py-1 rounded-full text-xs font-bold tracking-wide">
                          AI RECOMMENDED
                       </div>
                     )}
                     
                     <div className="flex justify-between items-start mb-4">
                       <div>
                         <h3 className={`text-xl font-bold font-display ${theme.text}`}>{combo.name}</h3>
                         <div className="text-sm text-slate-500 font-medium mt-1">{combo.provider}</div>
                       </div>
                       <button onClick={() => setInfoModal(combo)} className="p-2 hover:bg-slate-100 rounded-full transition-colors shrink-0" title="View features">
                         <Info className="w-5 h-5 text-slate-400" />
                       </button>
                     </div>

                     <div className="mb-6">
                        <div className="text-xs text-slate-400 font-bold tracking-wider uppercase mb-1">Est. Total Cost</div>
                        <div className="text-3xl font-bold text-slate-900">₹{estimatedCost}</div>
                     </div>

                     <ul className="space-y-4 mb-8 flex-1">
                        {combo.features.slice(0, 4).map((feat, i) => (
                           <li key={i} className="flex items-start gap-3"><CheckCircle2 className={`w-5 h-5 shrink-0 ${theme.text}`} /> <span className="text-slate-600">{feat}</span></li>
                        ))}
                        <li className="text-sm font-bold text-slate-400 ml-8 cursor-pointer hover:text-slate-600" onClick={() => setInfoModal(combo)}>+ 6 more included</li>
                     </ul>

                     <div className="mt-auto border-t border-slate-100 pt-6">
                       <AnimatePresence mode="wait">
                         {isUnlocked ? (
                           <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-2 bg-green-50 rounded-xl p-4 border border-green-100">
                             <div className="text-xs font-bold text-green-600 mb-2 flex items-center gap-1"><CheckCircle2 className="w-4 h-4"/> Contact Unlocked</div>
                             <div className="text-sm font-medium text-slate-800 flex items-center gap-2"><Phone className="w-4 h-4 text-green-600" /> {combo.contact.phone}</div>
                             <div className="text-sm font-medium text-slate-800 flex items-center gap-2"><Mail className="w-4 h-4 text-green-600" /> {combo.contact.email}</div>
                           </motion.div>
                         ) : (
                           <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                             <div className="flex items-center gap-2 text-slate-400 mb-3 text-sm justify-center font-medium">
                               <Lock className="w-4 h-4" /> Team Contact Hidden
                             </div>
                             <button 
                               onClick={() => handleProceed(combo)}
                               disabled={isProcessing}
                               className={`w-full py-3 rounded-xl transition-all font-bold flex items-center justify-center gap-2 ${combo.isRecommended ? theme.btn + ' shadow-lg' : theme.btn}`}
                             >
                               {isProcessing ? (
                                 <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                               ) : (
                                 <>Proceed <span className="opacity-70 font-normal">| Pay ₹25</span></>
                               )}
                             </button>
                           </motion.div>
                         )}
                       </AnimatePresence>
                     </div>
                   </div>
                 );
               })}
            </div>

            <div className="mt-12 text-center">
              <p className="text-slate-500 mb-4">Prefer to build your own package?</p>
              <Link to="/customer/vendors" className="inline-flex items-center gap-2 text-brand-600 font-medium hover:text-brand-700">
                Browse Individual Vendors in Marketplace <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default EventCreation;
