import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Properties } from './pages/Properties';
import { PropertyDetails } from './pages/PropertyDetails';
import { Dashboard } from './pages/Dashboard';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { About } from './pages/About';
import { Careers } from './pages/Careers';
import { Blog } from './pages/Blog';
import { Press } from './pages/Press';
import { Featured } from './pages/Featured';
import { NewListings } from './pages/NewListings';
import { Privacy } from './pages/Privacy';
import { Terms } from './pages/Terms';
import { Cookies } from './pages/Cookies';
import { Services } from './pages/Services';
import { Contact } from './pages/Contact';
import { FAQ } from './pages/FAQ';
import { useStore } from './store/useStore';
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import { Unauthorized } from './pages/Unauthorized';

// Admin Pages
import { AdminLayout } from './components/admin/AdminLayout';
import { DashboardOverview } from './pages/admin/DashboardOverview';
import { PropertyList } from './pages/admin/PropertyList';
import { PropertyForm } from './pages/admin/PropertyForm';
import { Leads } from './pages/admin/Leads';
import { Finance } from './pages/admin/Finance';
import { Settings } from './pages/admin/Settings';
import { Admin } from './pages/Admin'; // Fallback / Users management logic still here for now

const App: React.FC = () => {
  // Initialize theme on load
  React.useEffect(() => {
    if (useStore.getState().theme === 'dark') {
      document.documentElement.classList.add('dark');
    }
  }, []);

  return (
    <Router>
      <Routes>
        {/* Auth routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/unauthorized" element={<Unauthorized />} />

        {/* Main app routes wrapped in Layout */}
        <Route path="/" element={<Layout><Home /></Layout>} />
        <Route path="/properties" element={<Layout><Properties /></Layout>} />
        <Route path="/properties/:id" element={<Layout><PropertyDetails /></Layout>} />
        
        {/* User Dashboard */}
        <Route element={<ProtectedRoute />}>
           <Route path="/dashboard" element={<Layout><Dashboard /></Layout>} />
        </Route>

        {/* Admin Portal - Nested Routes with AdminLayout */}
        <Route element={<ProtectedRoute allowedRoles={['super_admin', 'admin', 'manager', 'agent']} />}>
           <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<DashboardOverview />} />
              <Route path="properties" element={<PropertyList />} />
              <Route path="properties/new" element={<PropertyForm />} />
              <Route path="users" element={<Admin />} /> {/* Keeping original Admin component for Users logic temporarily or refactor completely */}
              <Route path="leads" element={<Leads />} />
              <Route path="finance" element={<Finance />} />
              <Route path="settings" element={<Settings />} />
              <Route path="*" element={<Navigate to="/admin" replace />} />
           </Route>
        </Route>
        
        {/* Pages */}
        <Route path="/about" element={<Layout><About /></Layout>} />
        <Route path="/services" element={<Layout><Services /></Layout>} />
        <Route path="/contact" element={<Layout><Contact /></Layout>} />
        <Route path="/careers" element={<Layout><Careers /></Layout>} />
        <Route path="/blog" element={<Layout><Blog /></Layout>} />
        <Route path="/press" element={<Layout><Press /></Layout>} />
        <Route path="/faq" element={<Layout><FAQ /></Layout>} />
        <Route path="/featured" element={<Layout><Featured /></Layout>} />
        <Route path="/new-listings" element={<Layout><NewListings /></Layout>} />
        
        {/* Legal */}
        <Route path="/privacy" element={<Layout><Privacy /></Layout>} />
        <Route path="/terms" element={<Layout><Terms /></Layout>} />
        <Route path="/cookies" element={<Layout><Cookies /></Layout>} />
        
        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
};

export default App;