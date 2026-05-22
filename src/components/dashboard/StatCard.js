import React from 'react';
import { motion } from 'framer-motion';
import Card from '../common/Card';

const StatCard = ({ title, value, change, icon, color }) => {
  const isPositive = change > 0;
  const colorClasses = {
    blue: 'from-blue-600 to-sky-500',
    sky: 'from-sky-600 to-cyan-500',
    green: 'from-green-600 to-emerald-500',
    purple: 'from-purple-600 to-pink-500',
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      <Card hover className="relative overflow-hidden">
        <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${colorClasses[color]} opacity-10 rounded-full -mr-16 -mt-16`}></div>
        
        <div className="relative">
          <div className="flex items-center justify-between mb-4">
            <span className="text-4xl">{icon}</span>
            <div className={`flex items-center space-x-1 text-sm font-semibold ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
              <span>{isPositive ? '↑' : '↓'}</span>
              <span>{Math.abs(change)}%</span>
            </div>
          </div>
          
          <h3 className="text-gray-600 text-sm font-medium mb-1">{title}</h3>
          <p className="text-3xl font-bold text-gray-800">{value.toLocaleString()}</p>
          
          <div className="mt-4 h-1 bg-gray-200 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '70%' }}
              transition={{ duration: 1, delay: 0.5 }}
              className={`h-full bg-gradient-to-r ${colorClasses[color]} rounded-full`}
            />
          </div>
        </div>
      </Card>
    </motion.div>
  );
};

export default StatCard;
