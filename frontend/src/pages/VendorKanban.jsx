import React from 'react';
import { motion } from 'framer-motion';
import { Plus, MoreHorizontal, Calendar as CalendarIcon, Users } from 'lucide-react';

const STAGES = ['Planning', 'Procurement', 'Setup', 'Event Day', 'Completed'];

const INITIAL_TASKS = [
  { id: 1, title: "Rahul's Wedding", stage: 'Planning', date: 'Oct 15', guests: 500, type: 'Wedding', color: 'bg-brand-100 text-brand-700' },
  { id: 2, title: "Tech Corp Summit", stage: 'Procurement', date: 'Oct 18', guests: 200, type: 'Corporate', color: 'bg-blue-100 text-blue-700' },
  { id: 3, title: "Diwali Gala", stage: 'Setup', date: 'Oct 12', guests: 1000, type: 'Festival', color: 'bg-orange-100 text-orange-700' },
  { id: 4, title: "Ananya's 21st", stage: 'Event Day', date: 'Oct 10', guests: 150, type: 'Birthday', color: 'bg-purple-100 text-purple-700' },
  { id: 5, title: "Farewell Party", stage: 'Planning', date: 'Oct 22', guests: 80, type: 'Custom', color: 'bg-pink-100 text-pink-700' },
];

const VendorKanban = () => {
  return (
    <div className="p-10 h-[calc(100vh-2rem)] flex flex-col">
       <div className="flex justify-between items-end mb-8 shrink-0">
          <div>
            <h1 className="text-3xl font-display font-bold text-slate-900 mb-2">Planning Board</h1>
            <p className="text-slate-500">Track all your event stages and tasks in real-time.</p>
          </div>
          <button className="bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded-xl font-medium flex items-center gap-2 transition-colors">
            <Plus className="w-4 h-4" /> New Event Project
          </button>
       </div>

       <div className="flex-1 overflow-x-auto overflow-y-hidden pb-4">
          <div className="flex gap-6 min-w-max h-full">
             {STAGES.map((stage, i) => (
                <div key={stage} className="w-[320px] bg-slate-100/70 rounded-2xl flex flex-col p-4 border border-slate-200/60 max-h-full">
                   <div className="flex justify-between items-center mb-4 px-2 shrink-0">
                      <h3 className="font-bold text-slate-700">{stage}</h3>
                      <button className="text-slate-400 hover:text-slate-600"><MoreHorizontal className="w-5 h-5" /></button>
                   </div>
                   
                   <div className="flex-1 overflow-y-auto space-y-4 no-scrollbar pr-2">
                      {INITIAL_TASKS.filter(t => t.stage === stage).map(task => (
                         <motion.div 
                           key={task.id}
                           initial={{ opacity: 0, y: 10 }}
                           animate={{ opacity: 1, y: 0 }}
                           className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 cursor-grab hover:shadow-md transition-all hover:border-brand-300 group relative"
                         >
                            <div className="flex justify-between items-start mb-3">
                               <div className={`text-xs font-bold px-2 py-1 rounded-md ${task.color}`}>
                                 {task.type}
                               </div>
                            </div>
                            <h4 className="font-bold text-slate-900 mb-4 group-hover:text-brand-600 transition-colors">{task.title}</h4>
                            <div className="flex items-center gap-4 text-xs font-medium text-slate-500 border-t border-slate-100 pt-3 mt-1">
                               <div className="flex items-center gap-1.5"><CalendarIcon className="w-4 h-4 text-slate-400" /> {task.date}</div>
                               <div className="flex items-center gap-1.5"><Users className="w-4 h-4 text-slate-400" /> {task.guests} guests</div>
                            </div>
                         </motion.div>
                      ))}
                   </div>
                   
                   <button className="mt-4 shrink-0 w-full py-3 flex items-center justify-center gap-1 text-slate-500 hover:bg-slate-200/80 rounded-xl font-medium transition-colors">
                     <Plus className="w-4 h-4" /> Add Task
                   </button>
                </div>
             ))}
          </div>
       </div>
    </div>
  );
};

export default VendorKanban;
