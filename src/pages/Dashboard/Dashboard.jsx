import React from "react";
import Hero from "../../components/dashboard/Hero";
import StatsGrid from "../../components/dashboard/StatsGrid";
import AnalyticsChart from "../../components/dashboard/analytics/AnalyticsChart";
import RecentActivity from "../../components/dashboard/RecentActivity";

const Dashboard = () => {
  return (
    // Responsive padding: p-4 on mobile, p-6 on larger screens
    <div className="p-4 sm:p-6 space-y-6 bg-[#0d0e12] min-h-screen">
      
      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Stats Grid */}
      <StatsGrid />

      {/* 3. Charts & Activity Grid */}
      {/* Grid: 1 col on mobile, 3 cols on large screens */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        
        {/* Chart takes 2 columns on large screens */}
        <div className="lg:col-span-2">
          <AnalyticsChart />
        </div>
        
        {/* Activity takes 1 column on large screens */}
        <div className="lg:col-span-1">
          <RecentActivity />
        </div>
        
      </div>
    </div>
  );
};

export default Dashboard;