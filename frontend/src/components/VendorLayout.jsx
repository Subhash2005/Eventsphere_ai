import React from 'react';
import { Link, useLocation, Outlet } from 'react-router-dom';
import { LayoutDashboard, KanbanSquare, Users, Package, CalendarDays, LogOut, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const VendorLayout = () => {
  const { logout, user } = useAuth();
  const location = useLocation();

  const MENU = [
    { name: 'Dashboard Overview', path: '/vendor/dashboard', icon: LayoutDashboard },
    { name: 'Kanban Planning Board', path: '/vendor/kanban', icon: KanbanSquare },
    { name: 'Bookings', path: '/vendor/bookings', icon: CalendarDays },
    { name: 'Customer CRM', path: '/vendor/crm', icon: Users },
    { name: 'Inventory', path: '/vendor/inventory', icon: Package },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className="w-72 bg-slate-900 text-slate-300 flex flex-col h-screen sticky top-0">
        <div className="p-6 flex items-center gap-2 text-white mb-6">
          <Sparkles className="w-6 h-6 text-brand-500" />
          <span className="text-xl font-display font-bold">EventSphere <span className="text-brand-500">Team</span></span>
        </div>
        
        <div className="px-6 pb-6 border-b border-slate-800 mb-6">
           <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Workspace</div>
           <div className="font-medium text-white">{user?.name || 'Event Management Team'}</div>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          {MENU.map(item => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link 
                key={item.path} 
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors font-medium ${
                  isActive ? 'bg-brand-500 text-white' : 'hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5" /> {item.name}
              </Link>
            )
          })}
        </nav>

        <div className="p-4 border-t border-slate-800">
          <button 
            onClick={logout}
            className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-slate-400 hover:bg-slate-800 hover:text-red-400 transition-colors font-medium"
          >
            <LogOut className="w-5 h-5" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
         <Outlet />
      </main>
    </div>
  );
};

export default VendorLayout;
