import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

import DashboardLayout from './layouts/DashboardLayout';
import Dashboard from './pages/Dashboard/Dashboard';
import Projects from './pages/Projects/Projects';
import Metrics from "./pages/Analytics/Analytics";
import Notifications from './pages/Notifications/Notifications';
import Profile from './pages/Profile/Profile';
import Users from './pages/Users/Users';
import Orders from './pages/Orders/Orders';
import Reports from './pages/Reports/Reports';
import Settings from './pages/Settings/Settings';
import AuthModal from './components/common/AuthModal';

function App() {
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  const renderCurrentPage = () => {
    switch (activeTab) {
      case 'Dashboard': return <Dashboard />;
      case 'Projects': return <Projects />;
      case 'Analytics': return <Metrics />;
      case 'Notifications': return <Notifications />;
      case 'Profile': return <Profile />;
      case 'Users': return <Users />;
      case 'Orders': return <Orders />;
      case 'Reports': return <Reports />;
      case 'Settings': return <Settings />;
      default: return <Dashboard />;
    }
  };

  return (
    <>
      <DashboardLayout 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        onOpenAuth={() => setIsAuthOpen(true)}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            {renderCurrentPage()}
          </motion.div>
        </AnimatePresence>
      </DashboardLayout>

      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
    </>
  );
}

export default App;