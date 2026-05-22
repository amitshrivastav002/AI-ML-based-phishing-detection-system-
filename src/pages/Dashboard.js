import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Card from '../components/common/Card';
import StatCard from '../components/dashboard/StatCard';
import ThreatGraph from '../components/dashboard/ThreatGraph';
import RealtimeMonitor from '../components/dashboard/RealtimeMonitor';
import ActivityFeed from '../components/dashboard/ActivityFeed';
import { getDashboardStats, getRealtimeThreats } from '../services/mockAI';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [threats, setThreats] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading dashboard data
    setTimeout(() => {
      setStats(getDashboardStats());
      setLoading(false);
    }, 1000);

    // Simulate real-time threat updates
    const interval = setInterval(() => {
      setThreats(getRealtimeThreats());
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 font-semibold">Loading Dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-6 py-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Security Dashboard</h1>
        <p className="text-gray-600">Real-time monitoring and threat detection powered by AI</p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Threats Blocked"
          value={stats.threatsBlocked}
          change={stats.threatsChange}
          icon="🛡️"
          color="blue"
        />
        <StatCard
          title="Scans Today"
          value={stats.scansToday}
          change={stats.scansChange}
          icon="🔍"
          color="sky"
        />
        <StatCard
          title="Detection Rate"
          value={stats.detectionRate + '%'}
          change={stats.rateChange}
          icon="📊"
          color="green"
        />
        <StatCard
          title="Response Time"
          value={stats.responseTime}
          change={stats.timeChange}
          icon="⚡"
          color="purple"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-6 mb-8">
        {/* Threat Graph */}
        <div className="lg:col-span-2">
          <ThreatGraph />
        </div>

        {/* Real-time Monitor */}
        <div>
          <RealtimeMonitor threats={threats} />
        </div>
      </div>

      {/* Activity Feed */}
      <ActivityFeed />
    </div>
  );
};

export default Dashboard;
