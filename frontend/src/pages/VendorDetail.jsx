import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, MapPin, CheckCircle2, Lock, Unlock, Phone, Mail, MessageCircle, ChevronLeft, Package } from 'lucide-react';

import { useAuth } from '../context/AuthContext';

const VendorDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [vendor, setVendor] = useState(null);
  const [items, setItems] = useState([]);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [loading, setLoading] = useState(true);
  const [orderingItemId, setOrderingItemId] = useState(null);

  useEffect(() => {
    fetchVendorDetails();
  }, [id]);

  const handleOrderItem = async (item) => {
    if (!user) {
      alert('Please login as an Event Team to order.');
      return;
    }
    setOrderingItemId(item._id);
    try {
      const res = await fetch('https://eventsphere-ai.onrender.com/api/vendors/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          shopId: vendor._id,
          vendorId: vendor.owner,
          teamId: user._id,
          itemId: item._id,
          quantity: 1,
          totalPrice: item.price
        })
      });
      if (res.ok) {
        alert(`Successfully ordered ${item.name}! The vendor has been notified.`);
      } else {
        alert('Failed to place order.');
      }
    } catch (err) {
      console.error(err);
      alert('Error placing order.');
    } finally {
      setOrderingItemId(null);
    }
  };

  const fetchVendorDetails = async () => {
    try {
      const [shopRes, itemsRes] = await Promise.all([
        fetch(`https://eventsphere-ai.onrender.com/api/vendors/shop/public/${id}`),
        fetch(`https://eventsphere-ai.onrender.com/api/vendors/shop/${id}/items`)
      ]);
      
      if (shopRes.ok) setVendor(await shopRes.json());
      if (itemsRes.ok) setItems(await itemsRes.json());
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleUnlock = async () => {
    try {
      const res = await fetch('https://eventsphere-ai.onrender.com/api/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: 25, currency: 'INR', receipt: `unlock_${id}` })
      });
      const order = await res.json();
      
      const options = {
        key: 'rzp_test_YourTestKeyIdHere', // Live key here later
        amount: order.amount,
        currency: order.currency,
        name: "EventSphere AI",
        description: "Unlock Vendor Contact Information",
        image: "https://example.com/your_logo",
        order_id: order.id,
        handler: function (response) {
          setIsUnlocked(true);
        },
        theme: { color: "#14b8a6" }
      };

      const rzp1 = new window.Razorpay(options);
      rzp1.on('payment.failed', function (response){
        alert("Payment Failed. Please try again.");
      });
      rzp1.open();
    } catch (error) {
      console.error("Payment initiation failed:", error);
      alert("Could not initiate payment.");
    }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  if (!vendor) return <div className="min-h-screen flex items-center justify-center">Vendor not found.</div>;

  return (
    <div className="min-h-screen pt-24 px-6 pb-24 max-w-6xl mx-auto">
      <Link to="/customer/vendors" className="inline-flex items-center gap-2 text-slate-500 hover:text-brand-600 font-medium mb-6 transition-colors">
        <ChevronLeft className="w-4 h-4" /> Back to Marketplace
      </Link>
      
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
           <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="rounded-3xl overflow-hidden h-[400px]">
             <img src={vendor.image} alt={vendor.name} className="w-full h-full object-cover" />
           </motion.div>

           <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
             <div className="text-sm font-bold tracking-wider text-brand-600 uppercase mb-2">{vendor.category}</div>
             <h1 className="text-4xl font-display font-bold text-slate-900 mb-4">{vendor.name}</h1>
             
             <div className="flex flex-wrap items-center gap-6 text-slate-600 font-medium mb-6">
                <div className="flex items-center gap-1">
                  <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" /> 
                  <span className="text-slate-900 font-bold">{vendor.rating || 5.0}</span> ({vendor.reviews || 0} reviews)
                </div>
                <div className="flex items-center gap-1">
                  <MapPin className="w-5 h-5 text-slate-400" /> {vendor.location}
                </div>
             </div>

               <h3 className="text-2xl font-display font-bold mb-4 flex items-center gap-2">
                 <Package className="w-6 h-6 text-brand-500" /> Catalog & Pricing
               </h3>
               
               <div className="space-y-4 mb-8">
                  {items.length === 0 ? (
                    <p className="text-slate-500">No items listed yet.</p>
                  ) : (
                    items.map(item => (
                      <div key={item._id} className="glass p-5 rounded-2xl border border-slate-100 flex justify-between items-center shadow-sm">
                         <div>
                           <h4 className="font-bold text-lg">{item.name}</h4>
                           {item.description && <p className="text-sm text-slate-500">{item.description}</p>}
                         </div>
                         <div className="text-right flex flex-col items-end gap-2">
                           <div>
                             <div className="font-bold text-xl text-brand-600">₹{item.price}</div>
                             <div className="text-xs text-slate-500">{item.unit}</div>
                           </div>
                           {user?.role === 'team' && (
                             <button 
                               onClick={() => handleOrderItem(item)}
                               disabled={orderingItemId === item._id}
                               className="px-4 py-1.5 bg-slate-900 text-white text-sm font-medium rounded-lg hover:bg-slate-800 transition-colors disabled:opacity-70"
                             >
                               {orderingItemId === item._id ? 'Ordering...' : 'Order Item'}
                             </button>
                           )}
                         </div>
                      </div>
                    ))
                  )}
               </div>

             <h3 className="text-2xl font-display font-bold mb-4">Highlights</h3>
             <ul className="grid sm:grid-cols-2 gap-4">
               {['Premium Quality', 'Verified Vendor', 'Secure Payments'].map(h => (
                 <li key={h} className="flex items-center gap-2 text-slate-700">
                   <CheckCircle2 className="w-5 h-5 text-brand-500" /> {h}
                 </li>
               ))}
             </ul>
           </motion.div>
        </div>

        {/* Sidebar / Unlock System */}
        <div className="lg:col-span-1">
           <motion.div 
             initial={{ opacity: 0, x: 20 }} 
             animate={{ opacity: 1, x: 0 }} 
             transition={{ delay: 0.2 }}
             className="glass p-8 rounded-3xl sticky top-24 shadow-2xl border border-slate-200/50"
           >
              <h3 className="text-xl font-bold font-display mb-6">Contact Vendor</h3>

              <AnimatePresence mode="wait">
                {!isUnlocked ? (
                  <motion.div 
                    key="locked"
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    className="space-y-6"
                  >
                    <div className="bg-brand-50 border border-brand-100 rounded-2xl p-6 text-center">
                       <Lock className="w-10 h-10 text-brand-500 mx-auto mb-3" />
                       <h4 className="font-bold text-slate-900 mb-2">Details Locked</h4>
                       <p className="text-sm text-slate-600 mb-4">Pay a small platform fee to unlock direct contact details and chat with the vendor.</p>
                       <div className="text-3xl font-display font-bold text-brand-600 mb-4">₹25</div>
                       
                       <button 
                         onClick={handleUnlock}
                         className="w-full bg-slate-900 hover:bg-slate-800 text-white font-medium py-3 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 transform hover:-translate-y-0.5"
                       >
                         Pay & Unlock <Unlock className="w-4 h-4" />
                       </button>
                    </div>
                    <p className="text-xs text-center text-slate-500">Secure payments via Razorpay.</p>
                  </motion.div>
                ) : (
                  <motion.div 
                    key="unlocked"
                    initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                    className="space-y-4"
                  >
                    <div className="bg-green-50 text-green-700 p-4 rounded-xl flex items-center gap-3 border border-green-200 mb-6">
                      <Unlock className="w-6 h-6" />
                      <div>
                        <div className="font-bold">Successfully Unlocked!</div>
                        <div className="text-xs">You can now contact the vendor.</div>
                      </div>
                    </div>

                    <a href="tel:+919876543210" className="flex items-center gap-4 p-4 rounded-xl border border-slate-200 hover:border-brand-500 hover:bg-brand-50 transition-colors group">
                       <div className="w-10 h-10 rounded-full bg-slate-100 group-hover:bg-brand-100 flex items-center justify-center text-slate-600 group-hover:text-brand-600 transition-colors">
                         <Phone className="w-5 h-5" />
                       </div>
                       <div>
                         <div className="text-xs font-bold text-slate-500">PHONE NUMBER</div>
                         <div className="font-bold text-slate-900">Requested from DB</div>
                       </div>
                    </a>

                    <a href="#" className="flex items-center gap-4 p-4 rounded-xl border border-slate-200 hover:border-green-500 hover:bg-green-50 transition-colors group">
                       <div className="w-10 h-10 rounded-full bg-slate-100 group-hover:bg-green-100 flex items-center justify-center text-slate-600 group-hover:text-green-600 transition-colors">
                         <MessageCircle className="w-5 h-5" />
                       </div>
                       <div>
                         <div className="text-xs font-bold text-slate-500">WHATSAPP</div>
                         <div className="font-bold text-slate-900">Chat Instantly</div>
                       </div>
                    </a>

                    <a href="mailto:contact@vendor.com" className="flex items-center gap-4 p-4 rounded-xl border border-slate-200 hover:border-blue-500 hover:bg-blue-50 transition-colors group">
                       <div className="w-10 h-10 rounded-full bg-slate-100 group-hover:bg-blue-100 flex items-center justify-center text-slate-600 group-hover:text-blue-600 transition-colors">
                         <Mail className="w-5 h-5" />
                       </div>
                       <div>
                         <div className="text-xs font-bold text-slate-500">EMAIL</div>
                         <div className="font-bold text-slate-900">contact@vendor.com</div>
                       </div>
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>
           </motion.div>
        </div>
      </div>
    </div>
  );
};

export default VendorDetail;
