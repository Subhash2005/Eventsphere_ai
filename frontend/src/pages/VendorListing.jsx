import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, MapPin, Search, Filter, ShieldCheck, IndianRupee, ChevronDown } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const CATEGORIES = ['All', 'Venue', 'Catering', 'Decoration', 'DJ & Sound', 'Photography', 'Invitation', 'Make-up Artist', 'Transportation', 'Entertainment'];
const PRICE_RANGES = [
  { label: 'All Prices', min: 0, max: 99999999 },
  { label: 'Under ₹20,000', min: 0, max: 20000 },
  { label: '₹20,000 - ₹50,000', min: 20000, max: 50000 },
  { label: '₹50,000 - ₹1,00,000', min: 50000, max: 100000 },
  { label: 'Over ₹1,00,000', min: 100000, max: 99999999 }
];

const VendorListing = () => {
  const navigate = useNavigate();
  const [vendors, setVendors] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showPriceDropdown, setShowPriceDropdown] = useState(false);
  const [activePriceRange, setActivePriceRange] = useState(PRICE_RANGES[0]);
  const [processingId, setProcessingId] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchShops();
  }, []);

  const fetchShops = async () => {
    try {
      const res = await fetch('https://eventsphere-ai.onrender.com/api/vendors/shops');
      if (res.ok) {
        const data = await res.json();
        // Format to match UI expectations
        const formattedVendors = data.map(shop => ({
          id: shop._id,
          name: shop.name,
          category: shop.category,
          rating: shop.rating || 5.0,
          reviews: shop.reviews || 0,
          priceStr: 'Click to view catalog',
          basePrice: 5000, // Hardcoded filter for now as items have varying prices
          location: shop.location,
          image: shop.image || '/images/venue.png',
          items: shop.items || []
        }));
        setVendors(formattedVendors);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleViewProfile = async (vendorId) => {
    setProcessingId(vendorId);
    try {
      const res = await fetch('https://eventsphere-ai.onrender.com/api/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: 25, currency: 'INR', receipt: `vendor_${vendorId}` })
      });
      const order = await res.json();
      
      const options = {
        key: 'rzp_test_YourTestKeyIdHere',
        amount: order.amount,
        currency: order.currency,
        name: "EventSphere AI",
        description: "Unlock Vendor Profile",
        image: "https://example.com/your_logo",
        order_id: order.id,
        handler: function (response) {
          navigate(`/vendor/${vendorId}`);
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
      alert("Could not initiate payment. Is the backend running?");
    } finally {
      setProcessingId(null);
    }
  };

  const filteredVendors = vendors.filter(v => {
    const matchCategory = activeCategory === 'All' || v.category === activeCategory;
    
    // Search logic: Match shop name, category, or ANY item name
    const q = searchQuery.toLowerCase();
    const matchShopName = v.name.toLowerCase().includes(q) || v.category.toLowerCase().includes(q);
    const matchItemName = v.items && v.items.some(item => item.name.toLowerCase().includes(q));
    const matchSearch = matchShopName || matchItemName;
    
    const matchPrice = v.basePrice >= activePriceRange.min && v.basePrice <= activePriceRange.max;
    return matchCategory && matchSearch && matchPrice;
  });

  return (
    <div className="min-h-screen pt-24 px-6 pb-24 max-w-7xl mx-auto relative">
      <div className="absolute top-8 left-8">
        <Link to="/customer/dashboard" className="text-slate-500 hover:text-brand-600 font-medium">← Back to Dashboard</Link>
      </div>
      <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-6">
        <div>
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Vendor <span className="text-brand-500">Marketplace</span>
          </h1>
          <p className="text-slate-600 text-lg max-w-2xl">
            Compare top-rated vendors, filter by your budget, and book the best professionals for your event.
          </p>
        </div>
        
        <div className="flex items-center gap-3 w-full md:w-auto relative z-20">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search vendors..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 outline-none shadow-sm"
            />
          </div>
          
          <div className="relative">
            <button 
              onClick={() => setShowPriceDropdown(!showPriceDropdown)}
              className="px-4 py-2.5 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors shadow-sm flex items-center gap-2 font-medium text-slate-700"
            >
              <IndianRupee className="w-4 h-4 text-slate-400" />
              {activePriceRange.label}
              <ChevronDown className="w-4 h-4 text-slate-400" />
            </button>

            <AnimatePresence>
              {showPriceDropdown && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
                  className="absolute right-0 top-full mt-2 w-56 bg-white border border-slate-100 rounded-xl shadow-xl overflow-hidden"
                >
                  {PRICE_RANGES.map((range, idx) => (
                    <button 
                      key={idx}
                      onClick={() => {
                        setActivePriceRange(range);
                        setShowPriceDropdown(false);
                      }}
                      className={`w-full text-left px-4 py-3 hover:bg-brand-50 transition-colors text-sm font-medium ${activePriceRange.label === range.label ? 'text-brand-600 bg-brand-50/50' : 'text-slate-600'}`}
                    >
                      {range.label}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="flex overflow-x-auto pb-4 mb-8 gap-3 no-scrollbar">
        {CATEGORIES.map(cat => (
          <button 
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`whitespace-nowrap px-5 py-2.5 rounded-full font-medium transition-all shadow-sm ${
              activeCategory === cat 
                ? 'bg-slate-900 text-white shadow-md' 
                : 'bg-white text-slate-600 border border-slate-200 hover:border-brand-300'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Vendor Grid */}
      {filteredVendors.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredVendors.map((vendor, i) => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              key={vendor.id} 
              className="glass rounded-3xl overflow-hidden hover:-translate-y-1 transition-transform group"
            >
              <div className="relative h-64 overflow-hidden bg-slate-200">
                <img src={vendor.image} alt={vendor.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-slate-900 shadow-lg flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" /> {vendor.rating} ({vendor.reviews})
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <div className="text-xs font-bold tracking-wider text-brand-600 uppercase mb-1">{vendor.category}</div>
                    <h3 className="text-xl font-bold font-display text-slate-900">{vendor.name}</h3>
                  </div>
                  <ShieldCheck className="w-5 h-5 text-brand-500 shrink-0" title="Verified Vendor" />
                </div>
                
                <div className="flex items-center gap-1 text-slate-500 text-sm mb-6">
                  <MapPin className="w-4 h-4" /> {vendor.location}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <div>
                    <div className="text-xs text-slate-500 font-medium">Pricing</div>
                    <div className="font-bold text-slate-900">{vendor.priceStr}</div>
                  </div>
                  <button 
                    onClick={() => handleViewProfile(vendor.id)}
                    disabled={processingId === vendor.id}
                    className="px-5 py-2 bg-slate-900 text-white rounded-xl text-sm font-medium hover:bg-slate-800 transition-colors flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {processingId === vendor.id ? (
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    ) : (
                      "View Profile"
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="py-20 text-center">
          <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Filter className="w-8 h-8 text-slate-400" />
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-2">No vendors found</h3>
          <p className="text-slate-500">Try adjusting your price range or category filters.</p>
          <button 
            onClick={() => { setActiveCategory('All'); setActivePriceRange(PRICE_RANGES[0]); setSearchQuery(''); }}
            className="mt-6 text-brand-600 font-medium hover:text-brand-700"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
};

export default VendorListing;
