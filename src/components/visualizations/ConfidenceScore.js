import React from 'react';
import { motion } from 'framer-motion';
import Card from '../common/Card';

const ConfidenceScore = ({ data }) => {
  const scoreRanges = [
    { range: '90-100%', count: 4523, color: 'from-green-600 to-emerald-500', percentage: 65 },
    { range: '80-90%', count: 1842, color: 'from-blue-600 to-sky-500', percentage: 26 },
    { range: '70-80%', count: 456, color: 'from-yellow-600 to-orange-500', percentage: 7 },
    { range: 'Below 70%', count: 142, color: 'from-red-600 to-pink-500', percentage: 2 },
  ];

  return (
    <Card>
      <h3 className="text-xl font-bold text-gray-800 mb-6">AI Confidence Distribution</h3>
      
      <div className="grid md:grid-cols-2 gap-8">
        {/* Bar Chart */}
        <div className="space-y-4">
          {scoreRanges.map((range, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold text-gray-700">{range.range}</span>
                <span className="text-sm text-gray-600">{range.count.toLocaleString()} scans</span>
              </div>
              <div className="relative h-8 bg-gray-200 rounded-lg overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${range.percentage}%` }}
                  transition={{ duration: 1, delay: index * 0.2 }}
                  className={`h-full bg-gradient-to-r ${range.color} rounded-lg flex items-center justify-end pr-3`}
                >
                  <span className="text-white text-xs font-bold">{range.percentage}%</span>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Summary */}
        <div className="space-y-4">
          <div className="p-6 bg-gradient-to-br from-blue-50 to-sky-50 rounded-lg border border-blue-200">
            <div className="text-center mb-4">
              <div className="text-5xl font-bold gradient-text mb-2">96.8%</div>
              <div className="text-gray-600 font-medium">Average Confidence</div>
            </div>
            <div className="h-2 bg-blue-100 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '96.8%' }}
                transition={{ duration: 1.5 }}
                className="h-full bg-gradient-to-r from-blue-600 to-sky-400 rounded-full"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-green-50 rounded-lg text-center">
              <div className="text-2xl font-bold text-green-600">91%</div>
              <div className="text-xs text-gray-600 mt-1">High Confidence</div>
            </div>
            <div className="p-4 bg-purple-50 rounded-lg text-center">
              <div className="text-2xl font-bold text-purple-600">7,963</div>
              <div className="text-xs text-gray-600 mt-1">Total Predictions</div>
            </div>
          </div>

          <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-semibold text-purple-700">Model Reliability</span>
            </div>
            <p className="text-xs text-purple-600">
              Our ensemble approach ensures consistent high-confidence predictions across diverse threat types.
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default ConfidenceScore;
