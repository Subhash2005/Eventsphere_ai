import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, CheckCircle2, User, Briefcase, Zap, Shield, BarChart3, Users, Building, MousePointerClick, HeartHandshake } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const LandingPage = () => {
  const { user, logout, login } = useAuth();
  const navigate = useNavigate();

  const handleQuickLogin = (role) => {
    login(role);
    if (role === 'customer') {
      navigate('/customer/dashboard');
    } else {
      navigate('/vendor/dashboard');
    }
  };

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden bg-slate-50">
      {/* Navbar */}
      <nav className="glass fixed w-full z-50 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-brand-500" />
          <span className="text-xl font-display font-bold">EventSphere <span className="text-brand-500">AI</span></span>
        </div>
        <div className="hidden md:flex gap-8 font-medium text-slate-600">
          <a href="#features" className="hover:text-brand-500 transition-colors">Features</a>
          <a href="#who-uses" className="hover:text-brand-500 transition-colors">Who Uses It</a>
          <a href="#how-to" className="hover:text-brand-500 transition-colors">How to Use</a>
        </div>
        <div className="flex gap-4">
          {user ? (
            <div className="flex items-center gap-4">
               <span className="text-sm font-medium text-slate-600 hidden sm:inline-block">Logged in as {user.name}</span>
               <button onClick={logout} className="px-4 py-2 font-medium text-slate-500 hover:text-red-500 transition-colors">Logout</button>
               <Link 
                 to={user.role === 'customer' ? '/customer/dashboard' : '/vendor/dashboard'} 
                 className="px-5 py-2 bg-brand-500 text-white rounded-full font-medium hover:bg-brand-600 transition-all shadow-lg hover:shadow-xl"
               >
                 Go to Dashboard
               </Link>
            </div>
          ) : (
            <Link to="/login" className="px-6 py-2.5 bg-slate-900 text-white rounded-full font-medium hover:bg-slate-800 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
              Sign In
            </Link>
          )}
        </div>
      </nav>

      <main className="flex-1 mt-20">
        {/* Hero Section */}
        <section className="relative pt-24 pb-32">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-brand-300/30 blur-[100px] -z-10" />
          <div className="absolute top-[20%] right-[-10%] w-[30%] h-[50%] rounded-full bg-accent-300/20 blur-[120px] -z-10" />
          
          <div className="max-w-7xl mx-auto px-6 flex flex-col items-center text-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-50 border border-brand-100 text-brand-700 mb-8 font-medium text-sm"
            >
              <Sparkles className="w-4 h-4" />
              <span>The Premier AI-Powered Event Management OS</span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl md:text-7xl font-display font-bold leading-tight mb-6 max-w-4xl"
            >
              Two Workspaces.<br />
              <span className="text-gradient">One Unified Platform.</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-slate-600 mb-12 max-w-2xl"
            >
              Whether you are planning a grand wedding, or you are an event manager looking to streamline operations, EventSphere AI has a dedicated workspace just for you.
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }} className="flex flex-col sm:flex-row gap-4">
               <Link to="/login" className="bg-brand-500 hover:bg-brand-600 text-white px-10 py-4 rounded-xl font-medium transition-colors flex items-center justify-center gap-2 shadow-lg shadow-brand-500/30 text-lg">
                 Get Started
               </Link>
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 bg-white relative">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
               <h2 className="text-4xl font-display font-bold mb-4">Powerful Features</h2>
               <p className="text-slate-600 text-lg">Everything you need, built into one platform.</p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-12">
               {/* Customer Features */}
               <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="glass p-10 rounded-3xl border-t-4 border-brand-500">
                 <div className="flex items-center gap-4 mb-8">
                   <div className="w-16 h-16 bg-brand-50 rounded-2xl flex items-center justify-center">
                      <User className="w-8 h-8 text-brand-500" />
                   </div>
                   <h3 className="text-3xl font-bold font-display">For Customers</h3>
                 </div>
                 <ul className="space-y-6">
                    <li className="flex items-start gap-3 text-lg"><Zap className="w-6 h-6 text-brand-500 shrink-0 mt-0.5" /> <div><span className="font-bold text-slate-800">AI Budget Planner:</span> Automatically distributes your funds based on market rates.</div></li>
                    <li className="flex items-start gap-3 text-lg"><Sparkles className="w-6 h-6 text-brand-500 shrink-0 mt-0.5" /> <div><span className="font-bold text-slate-800">Smart Recommendations:</span> AI suggests perfect packages (Standard, Premium, Luxury).</div></li>
                    <li className="flex items-start gap-3 text-lg"><Shield className="w-6 h-6 text-brand-500 shrink-0 mt-0.5" /> <div><span className="font-bold text-slate-800">Verified Marketplace:</span> Browse and compare top-rated venues, decorators, and caterers.</div></li>
                 </ul>
               </motion.div>

               {/* Vendor Features */}
               <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="glass p-10 rounded-3xl border-t-4 border-slate-900">
                 <div className="flex items-center gap-4 mb-8">
                   <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center">
                      <Briefcase className="w-8 h-8 text-slate-700" />
                   </div>
                   <h3 className="text-3xl font-bold font-display">For Event Teams</h3>
                 </div>
                 <ul className="space-y-6">
                    <li className="flex items-start gap-3 text-lg"><BarChart3 className="w-6 h-6 text-slate-900 shrink-0 mt-0.5" /> <div><span className="font-bold text-slate-800">Kanban Planning Board:</span> Track all active events from planning to execution visually.</div></li>
                    <li className="flex items-start gap-3 text-lg"><Users className="w-6 h-6 text-slate-900 shrink-0 mt-0.5" /> <div><span className="font-bold text-slate-800">Customer CRM:</span> Manage leads, bookings, and automate invoicing seamlessly.</div></li>
                    <li className="flex items-start gap-3 text-lg"><Zap className="w-6 h-6 text-slate-900 shrink-0 mt-0.5" /> <div><span className="font-bold text-slate-800">AI Predictions:</span> Predict staff and inventory requirements before the event starts.</div></li>
                 </ul>
               </motion.div>
            </div>
          </div>
        </section>

        {/* Who Uses It Section */}
        <section id="who-uses" className="py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
               <h2 className="text-4xl font-display font-bold mb-4">Who is EventSphere AI for?</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
               <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200 flex flex-col items-center text-center">
                  <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mb-6">
                    <HeartHandshake className="w-8 h-8 text-pink-600" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">Couples & Families</h3>
                  <p className="text-slate-600">Planning weddings, birthdays, baby showers, or family reunions without the stress.</p>
               </div>
               <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200 flex flex-col items-center text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                    <Building className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">Corporates</h3>
                  <p className="text-slate-600">Organizing summits, farewells, offsites, and holiday galas with strict budgets.</p>
               </div>
               <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200 flex flex-col items-center text-center">
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                    <Briefcase className="w-8 h-8 text-purple-600" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">Event Vendors</h3>
                  <p className="text-slate-600">Caterers, decorators, DJs, and venue owners looking to grow their business.</p>
               </div>
            </div>
          </div>
        </section>

        {/* How to Use Section */}
        <section id="how-to" className="py-24 bg-slate-900 text-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
               <h2 className="text-4xl font-display font-bold mb-4">How it Works</h2>
               <p className="text-slate-400 text-lg">A simple process for a seamless experience.</p>
            </div>
            
            <div className="grid md:grid-cols-4 gap-8 relative">
               {/* Connecting Line */}
               <div className="hidden md:block absolute top-8 left-12 right-12 h-0.5 bg-slate-700 -z-0"></div>

               <div className="relative z-10 flex flex-col items-center text-center">
                  <div className="w-16 h-16 bg-brand-500 rounded-full flex items-center justify-center text-2xl font-bold mb-6 border-4 border-slate-900">1</div>
                  <h3 className="text-xl font-bold mb-2">Sign In</h3>
                  <p className="text-slate-400">Choose your workspace based on your role.</p>
               </div>
               <div className="relative z-10 flex flex-col items-center text-center">
                  <div className="w-16 h-16 bg-brand-500 rounded-full flex items-center justify-center text-2xl font-bold mb-6 border-4 border-slate-900">2</div>
                  <h3 className="text-xl font-bold mb-2">Input Details</h3>
                  <p className="text-slate-400">Provide your budget, guest count, and event date.</p>
               </div>
               <div className="relative z-10 flex flex-col items-center text-center">
                  <div className="w-16 h-16 bg-brand-500 rounded-full flex items-center justify-center text-2xl font-bold mb-6 border-4 border-slate-900">3</div>
                  <h3 className="text-xl font-bold mb-2">Get AI Magic</h3>
                  <p className="text-slate-400">Review AI-generated packages and budget splits.</p>
               </div>
               <div className="relative z-10 flex flex-col items-center text-center">
                  <div className="w-16 h-16 bg-brand-500 rounded-full flex items-center justify-center text-2xl font-bold mb-6 border-4 border-slate-900">4</div>
                  <h3 className="text-xl font-bold mb-2">Execute</h3>
                  <p className="text-slate-400">Book vendors and manage everything from the dashboard.</p>
               </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-800">
         <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-8">
            <div className="col-span-2">
               <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="w-6 h-6 text-brand-500" />
                  <span className="text-xl font-display font-bold text-white">EventSphere <span className="text-brand-500">AI</span></span>
               </div>
               <p className="mb-6 max-w-sm">The all-in-one Event Operating System designed to make planning, booking, and executing events seamless and stress-free.</p>
            </div>
            <div>
               <h4 className="text-white font-bold mb-4">Platform</h4>
               <ul className="space-y-2">
                  <li><Link to="/login" className="hover:text-brand-500 transition-colors">Customer Login</Link></li>
                  <li><Link to="/login" className="hover:text-brand-500 transition-colors">Vendor Login</Link></li>
                  <li><a href="#features" className="hover:text-brand-500 transition-colors">Features</a></li>
                  <li><a href="#how-to" className="hover:text-brand-500 transition-colors">How it Works</a></li>
               </ul>
            </div>
            <div>
               <h4 className="text-white font-bold mb-4">Legal</h4>
               <ul className="space-y-2">
                  <li><Link to="/contact" className="hover:text-brand-500 transition-colors">Contact Us</Link></li>
                  <li><Link to="/privacy" className="hover:text-brand-500 transition-colors">Privacy Policy</Link></li>
                  <li><Link to="/terms" className="hover:text-brand-500 transition-colors">Terms of Service</Link></li>
                  <li><Link to="/refund" className="hover:text-brand-500 transition-colors">Refund Policy</Link></li>
               </ul>
            </div>
         </div>
         <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-slate-800 text-sm text-center">
            &copy; {new Date().getFullYear()} EventSphere AI. All rights reserved.
         </div>
      </footer>
    </div>
  );
};

export default LandingPage;
