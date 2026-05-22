import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Card from '../common/Card';

const RealtimeMonitor = ({ threats }) => {
  return (
    <Card className="h-full">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-800">Real-Time Monitor</h3>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-sm text-green-600 font-semibold">LIVE</span>
        </div>
      </div>

      <div className="space-y-3 max-h-96 overflow-y-auto">
        <AnimatePresence>
          {threats.map((threat) => (
            <motion.div
              key={threat.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className={`p-4 rounded-lg border-l-4 ${
                threat.level === 'critical'
                  ? 'bg-red-50 border-red-500'
                  : threat.level === 'high'
                  ? 'bg-orange-50 border-orange-500'
                  : 'bg-yellow-50 border-yellow-500'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="text-lg">{threat.icon}</span>
                    <span className="font-semibold text-gray-800 text-sm">{threat.type}</span>
                  </div>
                  <p className="text-xs text-gray-600 mb-2">{threat.description}</p>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs text-gray-500">{threat.time}</span>
                    <span className={`text-xs px-2 py-1 rounded font-semibold ${
                      threat.level === 'critical'
                        ? 'bg-red-200 text-red-800'
                        : threat.level === 'high'
                        ? 'bg-orange-200 text-orange-800'
                        : 'bg-yellow-200 text-yellow-800'
                    }`}>
                      {threat.level.toUpperCase()}
                    </span>
                  </div>
                </div>
                <div className="ml-4">
                  <div className="w-16 h-16 relative">
                    <svg className="transform -rotate-90 w-16 h-16">
                      <circle
                        cx="32"
                        cy="32"
                        r="28"
                        stroke="#e5e7eb"
                        strokeWidth="4"
                        fill="none"
                      />
                      <motion.circle
                        cx="32"
                        cy="32"
                        r="28"
                        stroke={threat.level === 'critical' ? '#ef4444' : threat.level === 'high' ? '#f97316' : '#eab308'}
                        strokeWidth="4"
                        fill="none"
                        strokeDasharray={`${2 * Math.PI * 28}`}
                        initial={{ strokeDashoffset: 2 * Math.PI * 28 }}
                        animate={{ strokeDashoffset: 2 * Math.PI * 28 * (1 - threat.confidence / 100) }}
                        transition={{ duration: 1 }}
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-xs font-bold text-gray-700">{threat.confidence}%</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-3">
        <div className="text-center p-3 bg-red-50 rounded-lg">
          <div className="text-2xl font-bold text-red-600">12</div>
          <div className="text-xs text-gray-600">Critical</div>
        </div>
        <div className="text-center p-3 bg-orange-50 rounded-lg">
          <div className="text-2xl font-bold text-orange-600">28</div>
          <div className="text-xs text-gray-600">High</div>
        </div>
        <div className="text-center p-3 bg-yellow-50 rounded-lg">
          <div className="text-2xl font-bold text-yellow-600">45</div>
          <div className="text-xs text-gray-600">Medium</div>
        </div>
      </div>
    </Card>
  );
};

export default RealtimeMonitor;
