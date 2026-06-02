import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

import LandingPage from './pages/LandingPage';
import Login from './pages/Login';

// Customer Pages
import CustomerDashboard from './pages/CustomerDashboard';
import BudgetPlanner from './pages/BudgetPlanner';
import EventCreation from './pages/EventCreation';
import VendorListing from './pages/VendorListing';
import VendorDetail from './pages/VendorDetail';

// Legal & Compliance Pages
import ContactUs from './pages/ContactUs';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsConditions from './pages/TermsConditions';
import RefundPolicy from './pages/RefundPolicy';

// Vendor Pages
import VendorLayout from './components/VendorLayout';
import VendorDashboard from './pages/VendorDashboard';
import VendorKanban from './pages/VendorKanban';
import VendorBookings from './pages/VendorBookings';
import VendorCRM from './pages/VendorCRM';
import VendorInventory from './pages/VendorInventory';

// Individual Vendor Pages
import ShopDashboard from './pages/ShopDashboard';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/contact" element={<ContactUs />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<TermsConditions />} />
            <Route path="/refund" element={<RefundPolicy />} />

            {/* Customer Workspace */}
            <Route path="/customer/dashboard" element={<ProtectedRoute allowedRole="customer"><CustomerDashboard /></ProtectedRoute>} />
            <Route path="/customer/planner" element={<ProtectedRoute allowedRole="customer"><BudgetPlanner /></ProtectedRoute>} />
            <Route path="/customer/create" element={<ProtectedRoute allowedRole="customer"><EventCreation /></ProtectedRoute>} />
            <Route path="/customer/vendors" element={<ProtectedRoute allowedRole="customer"><VendorListing /></ProtectedRoute>} />
            <Route path="/customer/vendor/:id" element={<ProtectedRoute allowedRole="customer"><VendorDetail /></ProtectedRoute>} />

            {/* Event Managing Team Workspace */}
            <Route path="/vendor" element={<ProtectedRoute allowedRole="team"><VendorLayout /></ProtectedRoute>}>
               <Route path="dashboard" element={<VendorDashboard />} />
               <Route path="kanban" element={<VendorKanban />} />
               <Route path="bookings" element={<VendorBookings />} />
               <Route path="crm" element={<VendorCRM />} />
               <Route path="inventory" element={<VendorInventory />} />
            </Route>

            {/* Individual Vendor Workspace */}
            <Route path="/shop/dashboard" element={<ProtectedRoute allowedRole="vendor"><ShopDashboard /></ProtectedRoute>} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
