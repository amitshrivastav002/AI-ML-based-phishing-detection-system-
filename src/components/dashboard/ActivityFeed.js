import React from 'react';
import { motion } from 'framer-motion';
import Card from '../common/Card';

const ActivityFeed = () => {
  const activities = [
    { id: 1, action: 'Blocked phishing attempt', target: 'example-phish.com', time: '2 minutes ago', status: 'blocked', icon: '🚫' },
    { id: 2, action: 'Scanned email attachment', target: 'invoice_2025.pdf', time: '5 minutes ago', status: 'safe', icon: '✅' },
    { id: 3, action: 'Detected suspicious URL', target: 'fake-bank-login.net', time: '12 minutes ago', status: 'blocked', icon: '🚫' },
    { id: 4, action: 'AI model updated', target: 'Neural Network v2.4.1', time: '1 hour ago', status: 'success', icon: '🤖' },
    { id: 5, action: 'Analyzed domain reputation', target: 'secure-payment.com', time: '2 hours ago', status: 'safe', icon: '✅' },
    { id: 6, action: 'Blocked malicious script', target: 'malware-payload.js', time: '3 hours ago', status: 'blocked', icon: '🚫' },
  ];

  return (
    <Card>
      <h3 className="text-xl font-bold text-gray-800 mb-6">Recent Activity</h3>
      
      <div className="space-y-4">
        {activities.map((activity, index) => (
          <motion.div
            key={activity.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <div className="text-3xl">{activity.icon}</div>
            <div className="flex-1">
              <p className="font-semibold text-gray-800">{activity.action}</p>
              <p className="text-sm text-gray-600">{activity.target}</p>
            </div>
            <div className="text-right">
              <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                activity.status === 'blocked'
                  ? 'bg-red-100 text-red-700'
                  : activity.status === 'safe'
                  ? 'bg-green-100 text-green-700'
                  : 'bg-blue-100 text-blue-700'
              }`}>
                {activity.status.toUpperCase()}
              </span>
              <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </Card>
  );
};

export default ActivityFeed;
