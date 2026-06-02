import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend } from 'recharts';
import { Calculator, Sparkles, IndianRupee } from 'lucide-react';

const COLORS = ['#14b8a6', '#db2777', '#f59e0b', '#3b82f6', '#8b5cf6'];

const BudgetPlanner = () => {
  const [budget, setBudget] = useState(100000);
  const [data, setData] = useState([
    { name: 'Venue', value: 40000 },
    { name: 'Catering', value: 30000 },
    { name: 'Decoration', value: 10000 },
    { name: 'Photography', value: 10000 },
    { name: 'Miscellaneous', value: 10000 },
  ]);

  const [isCalculating, setIsCalculating] = useState(false);

  const handleCalculate = async () => {
    const total = parseFloat(budget);
    if (isNaN(total) || total <= 0) return;
    
    setIsCalculating(true);
    
    try {
      const response = await fetch('https://eventsphere-ai.onrender.com/api/generate-budget', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ budget: total })
      });
      
      if (!response.ok) throw new Error('Failed to fetch from backend');
      
      const newData = await response.json();
      setData(newData);
    } catch (error) {
      console.error("AI Budget Generation Error:", error);
      alert("Sorry, there was an error generating the AI budget. Please make sure the backend server is running.");
    } finally {
      setIsCalculating(false);
    }
  };

  return (
    <div className="min-h-screen pt-24 px-6 pb-12 flex flex-col items-center relative">
      <div className="absolute top-8 left-8">
        <a href="/customer/dashboard" className="text-slate-500 hover:text-brand-600 font-medium">← Back to Dashboard</a>
      </div>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-5xl w-full"
      >
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-brand-100 text-brand-600 mb-6">
            <Calculator className="w-8 h-8" />
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
            AI <span className="text-brand-500">Budget Planner</span>
          </h1>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">
            Tell us your total budget, and our AI will automatically distribute it across essential event categories based on current market rates.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Input Section */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="glass p-8 rounded-3xl"
          >
            <h3 className="text-xl font-bold font-display mb-6 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-accent-500" /> Let's Plan
            </h3>
            
            <label className="block text-sm font-medium text-slate-700 mb-2">Total Budget (₹)</label>
            <div className="relative mb-6">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <IndianRupee className="h-5 w-5 text-slate-400" />
              </div>
              <input 
                type="number" 
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-lg font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-500 transition-shadow"
                placeholder="100000"
              />
            </div>
            
            <button 
              onClick={handleCalculate}
              disabled={isCalculating}
              className="w-full bg-slate-900 hover:bg-slate-800 text-white font-medium py-3 rounded-xl transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
            >
              {isCalculating ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Generating AI Budget...
                </>
              ) : (
                'Generate AI Plan'
              )}
            </button>
            
            <div className="mt-8 space-y-4">
               {data.map((item, index) => (
                 <div key={item.name} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-100">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }}></div>
                      <span className="font-medium text-slate-700">{item.name}</span>
                    </div>
                    <span className="font-bold text-slate-900">₹{item.value.toLocaleString()}</span>
                 </div>
               ))}
            </div>
          </motion.div>

          {/* Chart Section */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="glass p-8 rounded-3xl flex flex-col items-center justify-center min-h-[400px]"
          >
            <h3 className="text-xl font-bold font-display mb-4 w-full text-center">Budget Breakdown</h3>
            <div className="w-full h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {data.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <RechartsTooltip formatter={(value) => `₹${value.toLocaleString()}`} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default BudgetPlanner;
