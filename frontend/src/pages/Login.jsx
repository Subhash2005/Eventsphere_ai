import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { User, Briefcase, ArrowRight, Sparkles, ChevronLeft, Building, Mail, Lock, Phone, Store } from 'lucide-react';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState(null); // 'customer', 'team', or 'vendor'
  const [isLogin, setIsLogin] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    businessName: '',
    category: 'Venue'
  });

  const handleInputChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);

    const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';
    const payload = isLogin ? {
      email: formData.email,
      password: formData.password
    } : {
      name: selectedRole === 'customer' ? formData.name : formData.businessName,
      email: formData.email,
      password: formData.password,
      role: selectedRole
    };

    try {
      const res = await fetch(`https://eventsphere-ai.onrender.com${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();

      if (!res.ok) throw new Error(data.error || 'Authentication failed');

      // Update AuthContext state
      login(data.user);

      // Navigate based on role
      if (data.user.role === 'customer') navigate('/customer/dashboard');
      else if (data.user.role === 'team') navigate('/vendor/dashboard'); // Keeping team dashboard on /vendor/dashboard for now
      else navigate('/shop/dashboard'); // New vendor dashboard

    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setLoading(false);
    }
  };

  const renderRoleSelection = () => (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
      className="w-full max-w-6xl grid md:grid-cols-3 gap-8"
    >
      {/* Customer Login Card */}
      <div onClick={() => setSelectedRole('customer')} className="glass p-8 rounded-3xl flex flex-col items-center text-center cursor-pointer hover:-translate-y-2 transition-transform shadow-xl border-t-4 border-brand-500 group bg-white">
        <div className="w-16 h-16 bg-brand-50 rounded-full flex items-center justify-center mb-6 group-hover:bg-brand-500 transition-colors">
          <User className="w-8 h-8 text-brand-500 group-hover:text-white transition-colors" />
        </div>
        <h2 className="text-2xl font-display font-bold mb-4">Customer</h2>
        <p className="text-slate-600 mb-8 flex-1 text-sm">Plan an event, book vendors, and get AI recommendations.</p>
        <div className="text-brand-600 font-bold flex items-center gap-2 group-hover:gap-4 transition-all text-sm">
          Continue as Customer <ArrowRight className="w-4 h-4" />
        </div>
      </div>

      {/* Event Team Card */}
      <div onClick={() => setSelectedRole('team')} className="glass p-8 rounded-3xl flex flex-col items-center text-center cursor-pointer hover:-translate-y-2 transition-transform shadow-xl border-t-4 border-slate-900 group bg-white">
        <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-6 group-hover:bg-slate-900 transition-colors">
          <Briefcase className="w-8 h-8 text-slate-700 group-hover:text-white transition-colors" />
        </div>
        <h2 className="text-2xl font-display font-bold mb-4">Event Team</h2>
        <p className="text-slate-600 mb-8 flex-1 text-sm">Event Managers: Track bookings, kanban planning, CRM.</p>
        <div className="text-slate-900 font-bold flex items-center gap-2 group-hover:gap-4 transition-all text-sm">
          Continue as Team <ArrowRight className="w-4 h-4" />
        </div>
      </div>

      {/* Individual Vendor Card */}
      <div onClick={() => setSelectedRole('vendor')} className="glass p-8 rounded-3xl flex flex-col items-center text-center cursor-pointer hover:-translate-y-2 transition-transform shadow-xl border-t-4 border-emerald-500 group bg-white">
        <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mb-6 group-hover:bg-emerald-500 transition-colors">
          <Store className="w-8 h-8 text-emerald-500 group-hover:text-white transition-colors" />
        </div>
        <h2 className="text-2xl font-display font-bold mb-4">Vendor Shop</h2>
        <p className="text-slate-600 mb-8 flex-1 text-sm">Service Providers: Add your shop, list items, and set prices.</p>
        <div className="text-emerald-600 font-bold flex items-center gap-2 group-hover:gap-4 transition-all text-sm">
          Continue as Vendor <ArrowRight className="w-4 h-4" />
        </div>
      </div>
    </motion.div>
  );

  const renderAuthForm = () => (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md bg-white p-8 rounded-3xl shadow-xl border border-slate-100">
      <button onClick={() => setSelectedRole(null)} className="mb-6 flex items-center gap-1 text-sm font-medium text-slate-500 hover:text-brand-600 transition-colors">
        <ChevronLeft className="w-4 h-4" /> Back to roles
      </button>

      <div className="text-center mb-8">
         <h2 className="text-2xl font-bold font-display">{isLogin ? 'Welcome Back' : 'Create an Account'}</h2>
      </div>

      {errorMsg && (
        <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-xl text-sm font-medium">{errorMsg}</div>
      )}

      <form onSubmit={handleAuthSubmit} className="space-y-4">
         {!isLogin && (selectedRole === 'team' || selectedRole === 'vendor') && (
           <div>
             <label className="block text-sm font-bold text-slate-700 mb-1">Business Name</label>
             <div className="relative">
               <Building className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
               <input required name="businessName" value={formData.businessName} onChange={handleInputChange} type="text" className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-brand-500" placeholder="Business Name" />
             </div>
           </div>
         )}

         {!isLogin && selectedRole === 'customer' && (
           <div>
             <label className="block text-sm font-bold text-slate-700 mb-1">Full Name</label>
             <div className="relative">
               <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
               <input required name="name" value={formData.name} onChange={handleInputChange} type="text" className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-brand-500" placeholder="Full Name" />
             </div>
           </div>
         )}

         <div>
           <label className="block text-sm font-bold text-slate-700 mb-1">Email Address</label>
           <div className="relative">
             <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
             <input required name="email" value={formData.email} onChange={handleInputChange} type="email" className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-brand-500" placeholder="you@example.com" />
           </div>
         </div>

         <div>
           <label className="block text-sm font-bold text-slate-700 mb-1">Password</label>
           <div className="relative">
             <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
             <input required name="password" value={formData.password} onChange={handleInputChange} type="password" className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-brand-500" placeholder="••••••••" />
           </div>
         </div>

         <button type="submit" disabled={loading} className={`w-full py-3 mt-4 rounded-xl font-bold text-white transition-all shadow-lg ${selectedRole === 'customer' ? 'bg-brand-500 hover:bg-brand-600' : 'bg-slate-900 hover:bg-slate-800'}`}>
           {loading ? 'Processing...' : (isLogin ? 'Sign In' : 'Create Account')}
         </button>
      </form>

      <div className="mt-6 text-center text-sm text-slate-500 font-medium">
         {isLogin ? "Don't have an account? " : "Already have an account? "}
         <button onClick={() => setIsLogin(!isLogin)} className="font-bold text-brand-600">
           {isLogin ? 'Sign up' : 'Log in'}
         </button>
      </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 relative">
      <Link to="/" className="absolute top-8 left-8 inline-flex items-center gap-2 text-slate-500 hover:text-brand-600 font-medium z-10">
        <ChevronLeft className="w-4 h-4" /> Back to Home
      </Link>
      
      {!selectedRole && (
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-4">
            <Sparkles className="w-8 h-8 text-brand-500" />
            <span className="text-3xl font-display font-bold">EventSphere <span className="text-brand-500">AI</span></span>
          </div>
          <h1 className="text-slate-600 text-lg">Choose your workspace to continue</h1>
        </div>
      )}

      <AnimatePresence mode="wait">
        {selectedRole ? renderAuthForm() : renderRoleSelection()}
      </AnimatePresence>
    </div>
  );
};

export default Login;
