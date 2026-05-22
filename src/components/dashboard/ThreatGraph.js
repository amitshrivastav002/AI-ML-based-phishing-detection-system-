import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Card from '../common/Card';

const ThreatGraph = () => {
  const [activeTab, setActiveTab] = useState('week');
  const [data, setData] = useState([]);

  useEffect(() => {
    // Generate mock data
    const generateData = () => {
      const days = activeTab === 'week' ? 7 : activeTab === 'month' ? 30 : 24;
      return Array.from({ length: days }, (_, i) => ({
        label: activeTab === 'day' ? `${i}:00` : `Day ${i + 1}`,
        threats: Math.floor(Math.random() * 100) + 20,
        blocked: Math.floor(Math.random() * 100) + 50,
      }));
    };
    setData(generateData());
  }, [activeTab]);

  const maxValue = Math.max(...data.map(d => Math.max(d.threats, d.blocked)));

  return (
    <Card className="h-full">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-800">Threat Detection Analytics</h3>
        <div className="flex space-x-2">
          {['day', 'week', 'month'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                activeTab === tab
                  ? 'bg-gradient-to-r from-blue-600 to-sky-500 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center space-x-6 mb-6">
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-red-500 rounded"></div>
          <span className="text-sm text-gray-600">Threats Detected</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-green-500 rounded"></div>
          <span className="text-sm text-gray-600">Threats Blocked</span>
        </div>
      </div>

      <div className="relative h-64">
        <div className="absolute inset-0 flex items-end justify-between space-x-1">
          {data.map((item, index) => (
            <div key={index} className="flex-1 flex flex-col items-center space-y-1">
              <div className="w-full flex items-end justify-center space-x-1 h-full">
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${(item.threats / maxValue) * 100}%` }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className="flex-1 bg-gradient-to-t from-red-500 to-red-400 rounded-t relative group"
                >
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    {item.threats} threats
                  </div>
                </motion.div>
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${(item.blocked / maxValue) * 100}%` }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className="flex-1 bg-gradient-to-t from-green-500 to-green-400 rounded-t relative group"
                >
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    {item.blocked} blocked
                  </div>
                </motion.div>
              </div>
              {index % Math.ceil(data.length / 8) === 0 && (
                <span className="text-xs text-gray-500 mt-2">{item.label}</span>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
          <span className="text-sm font-semibold text-blue-700">AI Analysis Active</span>
        </div>
        <p className="text-xs text-blue-600 mt-1">Neural network processing threat patterns in real-time</p>
      </div>
    </Card>
  );
};

export default ThreatGraph;
