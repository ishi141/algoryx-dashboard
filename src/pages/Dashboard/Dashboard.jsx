import React from "react";
import Hero from "../../components/dashboard/Hero";
import StatsGrid from "../../components/dashboard/StatsGrid";
import AnalyticsChart from "../../components/dashboard/analytics/AnalyticsChart";
import RecentActivity from "../../components/dashboard/RecentActivity";

const Dashboard = () => {
  return (
    <div className="p-6 space-y-6 bg-[#0d0e12] min-h-screen">
      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Stats Grid */}
      <StatsGrid />

      {/* 3. Charts & Activity Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <AnalyticsChart />
        </div>
        <div className="lg:col-span-1">
          <RecentActivity />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;