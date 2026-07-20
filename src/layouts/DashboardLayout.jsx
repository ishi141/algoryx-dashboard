import React from 'react';
import Sidebar from '../components/Sidebar/Sidebar';
import Navbar from '../components/Navbar/Navbar';

const DashboardLayout = ({ children, activeTab, setActiveTab, onOpenAuth }) => {
  return (
    <div className="flex min-h-screen bg-[#0d0e12]">
      {/* Sidebar with state controls */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onOpenAuth={onOpenAuth} 
      />

      <div className="flex-1 flex flex-col min-w-0">
        <Navbar />
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;