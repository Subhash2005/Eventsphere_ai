import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Store, Plus, Package, MapPin, Tag, ShoppingCart, CheckCircle2, Clock } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const ShopDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [shop, setShop] = useState(null);
  const [items, setItems] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('catalog'); // 'catalog' or 'orders'

  // Shop Creation Form
  const [showShopForm, setShowShopForm] = useState(false);
  const [shopForm, setShopForm] = useState({ name: '', category: 'Venue', location: '' });

  // Item Creation Form
  const [showItemForm, setShowItemForm] = useState(false);
  const [itemForm, setItemForm] = useState({ name: '', description: '', price: '', unit: 'per item' });

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchShopData();
  }, [user]);

  const fetchShopData = async () => {
    try {
      const res = await fetch(`https://eventsphere-ai.onrender.com/api/vendors/shop/user/${user.id || user._id}`);
      if (res.ok) {
        const shopData = await res.json();
        setShop(shopData);
        fetchItems(shopData._id);
        fetchOrders(user.id || user._id);
      } else {
        setShop(null);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchItems = async (shopId) => {
    try {
      const res = await fetch(`https://eventsphere-ai.onrender.com/api/vendors/shop/${shopId}/items`);
      if (res.ok) setItems(await res.json());
    } catch (err) {
      console.error(err);
    }
  };

  const fetchOrders = async (vendorId) => {
    try {
      const res = await fetch(`https://eventsphere-ai.onrender.com/api/vendors/orders/vendor/${vendorId}`);
      if (res.ok) setOrders(await res.json());
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateShop = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('https://eventsphere-ai.onrender.com/api/vendors/shop', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ownerId: user.id || user._id, ...shopForm })
      });
      if (res.ok) {
        const data = await res.json();
        setShop(data.shop);
        setShowShopForm(false);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddItem = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('https://eventsphere-ai.onrender.com/api/vendors/item', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ shopId: shop._id, ...itemForm, price: Number(itemForm.price) })
      });
      if (res.ok) {
        const data = await res.json();
        setItems([...items, data.item]);
        setShowItemForm(false);
        setItemForm({ name: '', description: '', price: '', unit: 'per item' });
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-6">
          <Link to="/" className="text-sm font-medium text-slate-500 hover:text-brand-600 transition-colors">← Home</Link>
          <div className="flex items-center gap-2 border-l border-slate-200 pl-6">
            <Store className="w-6 h-6 text-emerald-500" />
            <h1 className="text-xl font-bold font-display">Vendor Shop</h1>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm font-medium text-slate-600">{user?.name}</span>
          <button onClick={() => { logout(); navigate('/login'); }} className="text-sm font-medium text-red-500">Logout</button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-6 mt-8">
        {!shop ? (
          <div className="glass p-10 rounded-3xl text-center max-w-2xl mx-auto border-t-4 border-emerald-500 bg-white shadow-xl">
            <Store className="w-16 h-16 text-emerald-500 mx-auto mb-6" />
            <h2 className="text-3xl font-display font-bold mb-4">Create Your Shop</h2>
            <p className="text-slate-600 mb-8">You need to set up your shop profile before you can list your items and services on the marketplace.</p>
            
            {showShopForm ? (
              <form onSubmit={handleCreateShop} className="space-y-4 text-left">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Shop Name</label>
                  <input required value={shopForm.name} onChange={e => setShopForm({...shopForm, name: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl" placeholder="e.g. Rahul Catering" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Category</label>
                  <select required value={shopForm.category} onChange={e => setShopForm({...shopForm, category: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl">
                    <option>Venue</option><option>Catering</option><option>Decoration</option><option>DJ & Sound</option><option>Photography</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Location</label>
                  <input required value={shopForm.location} onChange={e => setShopForm({...shopForm, location: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl" placeholder="e.g. City Center, Chennai" />
                </div>
                <div className="flex gap-4 pt-4">
                  <button type="button" onClick={() => setShowShopForm(false)} className="flex-1 py-3 text-slate-500 font-bold hover:bg-slate-100 rounded-xl">Cancel</button>
                  <button type="submit" className="flex-1 py-3 bg-emerald-500 text-white font-bold rounded-xl shadow-lg hover:bg-emerald-600">Create Shop</button>
                </div>
              </form>
            ) : (
              <button onClick={() => setShowShopForm(true)} className="px-8 py-3 bg-emerald-500 text-white font-bold rounded-xl shadow-lg hover:bg-emerald-600 flex items-center justify-center gap-2 mx-auto">
                <Plus className="w-5 h-5" /> Start Setup
              </button>
            )}
          </div>
        ) : (
          <div className="grid md:grid-cols-4 gap-8">
            {/* Shop Details Sidebar */}
            <div className="md:col-span-1 space-y-6">
              <div className="glass p-6 rounded-3xl bg-white border border-slate-100 shadow-sm">
                <img src={shop.image} alt={shop.name} className="w-full h-48 object-cover rounded-xl mb-6" />
                <h2 className="text-2xl font-bold font-display mb-2">{shop.name}</h2>
                <div className="flex items-center gap-2 text-emerald-600 font-medium mb-4 text-sm bg-emerald-50 px-3 py-1 rounded-full w-fit">
                  <Tag className="w-4 h-4" /> {shop.category}
                </div>
                <div className="flex items-center gap-2 text-slate-500 mb-6">
                  <MapPin className="w-4 h-4" /> {shop.location}
                </div>
                <div className="pt-6 border-t border-slate-100">
                  <div className="text-sm text-slate-500 mb-1">Shop ID (Database Ref)</div>
                  <code className="text-xs bg-slate-100 px-2 py-1 rounded text-slate-700 font-mono break-all">{shop._id}</code>
                </div>
              </div>

              {/* Navigation Tabs */}
              <div className="glass rounded-3xl bg-white border border-slate-100 shadow-sm overflow-hidden flex flex-col">
                <button 
                  onClick={() => setActiveTab('catalog')}
                  className={`flex items-center gap-3 p-4 transition-colors ${activeTab === 'catalog' ? 'bg-emerald-50 text-emerald-700 border-l-4 border-emerald-500 font-bold' : 'text-slate-600 hover:bg-slate-50 font-medium'}`}
                >
                  <Package className="w-5 h-5" /> My Catalog
                </button>
                <button 
                  onClick={() => setActiveTab('orders')}
                  className={`flex items-center gap-3 p-4 transition-colors ${activeTab === 'orders' ? 'bg-emerald-50 text-emerald-700 border-l-4 border-emerald-500 font-bold' : 'text-slate-600 hover:bg-slate-50 font-medium'}`}
                >
                  <ShoppingCart className="w-5 h-5" /> Incoming Orders
                  {orders.length > 0 && (
                    <span className="ml-auto bg-emerald-500 text-white text-xs px-2 py-0.5 rounded-full">{orders.length}</span>
                  )}
                </button>
              </div>
            </div>

            {/* Main Content Area */}
            <div className="md:col-span-3 space-y-6">
              
              {activeTab === 'catalog' && (
                <>
                  <div className="flex justify-between items-center">
                    <h2 className="text-2xl font-bold font-display flex items-center gap-2">
                      <Package className="w-6 h-6 text-slate-400" /> Your Listed Items
                    </h2>
                    <button onClick={() => setShowItemForm(true)} className="px-4 py-2 bg-emerald-500 text-white font-bold rounded-xl shadow-sm hover:bg-emerald-600 flex items-center gap-2 text-sm">
                      <Plus className="w-4 h-4" /> Add Item
                    </button>
                  </div>

                  {showItemForm && (
                    <form onSubmit={handleAddItem} className="glass p-6 rounded-3xl bg-white border border-slate-100 shadow-md space-y-4">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="md:col-span-2">
                          <label className="block text-sm font-bold text-slate-700 mb-1">Item Name</label>
                          <input required value={itemForm.name} onChange={e => setItemForm({...itemForm, name: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl" placeholder="e.g. Premium Buffet Plate" />
                        </div>
                        <div className="md:col-span-2">
                          <label className="block text-sm font-bold text-slate-700 mb-1">Description (Optional)</label>
                          <textarea value={itemForm.description} onChange={e => setItemForm({...itemForm, description: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl h-24" placeholder="Describe the service..." />
                        </div>
                        <div>
                          <label className="block text-sm font-bold text-slate-700 mb-1">Price (₹)</label>
                          <input required type="number" value={itemForm.price} onChange={e => setItemForm({...itemForm, price: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl" placeholder="e.g. 500" />
                        </div>
                        <div>
                          <label className="block text-sm font-bold text-slate-700 mb-1">Unit</label>
                          <select required value={itemForm.unit} onChange={e => setItemForm({...itemForm, unit: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl">
                            <option>per plate</option><option>per day</option><option>per event</option><option>per item</option><option>per hour</option>
                          </select>
                        </div>
                      </div>
                      <div className="flex gap-4 pt-4">
                        <button type="button" onClick={() => setShowItemForm(false)} className="flex-1 py-3 text-slate-500 font-bold hover:bg-slate-100 rounded-xl">Cancel</button>
                        <button type="submit" className="flex-1 py-3 bg-emerald-500 text-white font-bold rounded-xl shadow-lg hover:bg-emerald-600">Save Item</button>
                      </div>
                    </form>
                  )}

                  <div className="grid gap-4">
                    {items.length === 0 && !showItemForm ? (
                      <div className="p-8 border-2 border-dashed border-slate-200 rounded-3xl text-center text-slate-500">
                        No items listed yet. Click "Add Item" to start selling.
                      </div>
                    ) : (
                      items.map(item => (
                        <div key={item._id} className="glass p-6 rounded-2xl bg-white border border-slate-100 flex justify-between items-center group hover:shadow-md transition-shadow">
                          <div>
                            <h3 className="font-bold text-lg">{item.name}</h3>
                            {item.description && <p className="text-slate-500 text-sm mt-1">{item.description}</p>}
                          </div>
                          <div className="text-right">
                            <div className="font-bold text-xl text-slate-900">₹{item.price}</div>
                            <div className="text-xs text-slate-500">{item.unit}</div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </>
              )}

              {activeTab === 'orders' && (
                <>
                  <h2 className="text-2xl font-bold font-display flex items-center gap-2 mb-6">
                    <ShoppingCart className="w-6 h-6 text-slate-400" /> Incoming Orders
                  </h2>
                  <div className="grid gap-4">
                    {orders.length === 0 ? (
                      <div className="p-8 border-2 border-dashed border-slate-200 rounded-3xl text-center text-slate-500">
                        No orders received yet. Event Teams will order your items from the marketplace.
                      </div>
                    ) : (
                      orders.map(order => (
                        <div key={order._id} className="glass p-6 rounded-2xl bg-white border border-slate-100 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                                New Order
                              </span>
                              <span className="text-sm text-slate-500">{new Date(order.createdAt).toLocaleDateString()}</span>
                            </div>
                            <h3 className="font-bold text-lg">{order.itemId?.name || 'Unknown Item'}</h3>
                            <p className="text-sm text-slate-600 mt-1">
                              Ordered by <span className="font-bold">{order.teamId?.name || 'Event Team'}</span>
                            </p>
                            <p className="text-sm text-slate-500">{order.teamId?.email} • {order.teamId?.phone}</p>
                          </div>
                          <div className="flex items-center gap-6">
                            <div className="text-right">
                              <div className="text-xs text-slate-500">Amount</div>
                              <div className="font-bold text-xl text-slate-900">₹{order.totalPrice}</div>
                            </div>
                            <div className="bg-slate-50 px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2">
                              {order.status === 'Pending' ? (
                                <><Clock className="w-4 h-4 text-orange-500"/> Pending</>
                              ) : (
                                <><CheckCircle2 className="w-4 h-4 text-emerald-500"/> Confirmed</>
                              )}
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </>
              )}

            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default ShopDashboard;
