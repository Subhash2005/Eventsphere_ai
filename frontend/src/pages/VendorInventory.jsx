import React, { useState, useEffect } from 'react';
import { Package, Plus, Search, Filter, AlertTriangle, Box, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const VendorInventory = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [inventory, setInventory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [orderingItemId, setOrderingItemId] = useState(null);

  useEffect(() => {
    fetchInventory();
  }, []);

  const fetchInventory = async () => {
    try {
      // Fetch all shops to get shop names and their items
      const res = await fetch('https://eventsphere-ai.onrender.com/api/vendors/shops');
      if (res.ok) {
        const shops = await res.json();
        let allItems = [];
        
        shops.forEach(shop => {
          if (shop.items && shop.items.length > 0) {
            shop.items.forEach(item => {
              allItems.push({
                ...item,
                shopId: shop._id,
                shopName: shop.name,
                shopOwner: shop.owner,
                shopCategory: shop.category || 'General',
                total: Math.floor(Math.random() * 500) + 10,
                inUse: Math.floor(Math.random() * 10),
                status: 'In Stock'
              });
            });
          }
        });
        setInventory(allItems);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleOrderItem = async (item) => {
    if (!user || user.role !== 'team') {
      alert('Only Event Teams can place orders from inventory.');
      return;
    }
    setOrderingItemId(item._id);
    try {
      const res = await fetch('https://eventsphere-ai.onrender.com/api/vendors/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          shopId: item.shopId,
          vendorId: item.shopOwner,
          teamId: user._id || user.id,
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

  const categories = ['All', ...new Set(inventory.map(item => item.shopCategory))];

  const filteredInventory = inventory.filter(item => {
    const q = search.toLowerCase();
    const matchSearch = item.name.toLowerCase().includes(q) || item.shopName.toLowerCase().includes(q);
    const matchCategory = activeCategory === 'All' || item.shopCategory === activeCategory;
    return matchSearch && matchCategory;
  });

  return (
    <div className="p-10 h-[calc(100vh-2rem)] flex flex-col">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-display font-bold text-slate-900 mb-2">Inventory Management</h1>
          <p className="text-slate-500">Track and order items from vendors for your events.</p>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm flex items-center gap-4">
          <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
            <Package className="w-6 h-6" />
          </div>
          <div>
            <div className="text-slate-500 font-medium">Total Items Listed</div>
            <div className="text-2xl font-bold text-slate-900">{inventory.length}</div>
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm flex items-center gap-4">
          <div className="w-14 h-14 bg-orange-50 rounded-xl flex items-center justify-center text-orange-600">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <div className="text-slate-500 font-medium">Low Stock Alerts</div>
            <div className="text-2xl font-bold text-slate-900">0</div>
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm flex items-center gap-4">
          <div className="w-14 h-14 bg-brand-50 rounded-xl flex items-center justify-center text-brand-600">
            <Box className="w-6 h-6" />
          </div>
          <div>
            <div className="text-slate-500 font-medium">Currently Deployed</div>
            <div className="text-2xl font-bold text-slate-900">Live</div>
          </div>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-3xl p-6 flex-1 flex flex-col shadow-sm min-h-[400px]">
        <div className="flex flex-col md:flex-row justify-between md:items-center mb-6 gap-4">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search by Item Name or Shop Name..." 
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-brand-500 transition-colors"
            />
          </div>
          <div className="flex overflow-x-auto gap-2 no-scrollbar pb-2 md:pb-0">
             {categories.map(cat => (
               <button 
                 key={cat}
                 onClick={() => setActiveCategory(cat)}
                 className={`whitespace-nowrap px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                   activeCategory === cat 
                     ? 'bg-slate-900 text-white' 
                     : 'bg-slate-50 text-slate-600 border border-slate-200 hover:border-slate-300'
                 }`}
               >
                 {cat}
               </button>
             ))}
          </div>
        </div>

        <div className="overflow-y-auto flex-1">
          {loading ? (
            <div className="text-center py-10 text-slate-500">Loading inventory...</div>
          ) : filteredInventory.length === 0 ? (
            <div className="text-center py-10 text-slate-500">No items found matching your search.</div>
          ) : (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-sm text-slate-500 sticky top-0 bg-white">
                  <th className="pb-3 font-medium px-4">Item Name</th>
                  <th className="pb-3 font-medium px-4">Shop Name</th>
                  <th className="pb-3 font-medium px-4 text-center">Total Stock</th>
                  <th className="pb-3 font-medium px-4 text-center">Available</th>
                  <th className="pb-3 font-medium px-4">Price</th>
                  <th className="pb-3 font-medium px-4">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredInventory.map((item, i) => {
                  const available = item.total - item.inUse;
                  
                  return (
                    <motion.tr 
                      initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                      key={item._id} 
                      className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
                    >
                      <td className="py-4 px-4">
                        <div className="font-bold text-slate-900">{item.name}</div>
                        <div className="text-xs text-slate-500">{item.description || 'No description'}</div>
                      </td>
                      <td className="py-4 px-4 text-sm font-bold text-brand-600">
                        {item.shopName}
                        {user && (user.id === item.shopOwner || user._id === item.shopOwner) && (
                           <span className="ml-2 text-[10px] bg-brand-100 text-brand-700 px-1.5 py-0.5 rounded-full uppercase tracking-wider">Your Vendor</span>
                        )}
                      </td>
                      <td className="py-4 px-4 text-center font-bold text-slate-900">{item.total}</td>
                      <td className="py-4 px-4 text-center font-bold text-slate-900">{available}</td>
                      <td className="py-4 px-4 font-bold text-slate-900">
                        ₹{item.price} <span className="font-normal text-xs text-slate-500">/{item.unit}</span>
                      </td>
                      <td className="py-4 px-4">
                        <button 
                          onClick={() => handleOrderItem(item)}
                          disabled={orderingItemId === item._id || (user?.role !== 'team')}
                          className="px-4 py-2 bg-emerald-500 text-white rounded-xl text-sm font-bold hover:bg-emerald-600 transition-colors disabled:opacity-50"
                        >
                          {orderingItemId === item._id ? 'Ordering...' : 'Order Item'}
                        </button>
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default VendorInventory;
