import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Card from '../components/common/Card';
import AIProcessing from '../components/visualizations/AIProcessing';
import MLModelVisual from '../components/visualizations/MLModelVisual';
import ConfidenceScore from '../components/visualizations/ConfidenceScore';
import { getAnalyticsData } from '../services/mockAI';

const Analytics = () => {
  const [data, setData] = useState(null);
  const [timeRange, setTimeRange] = useState('week');

  useEffect(() => {
    const analyticsData = getAnalyticsData(timeRange);
    setData(analyticsData);
  }, [timeRange]);

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-6 py-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-4xl font-bold text-gray-800 mb-2">AI Analytics</h1>
        <p className="text-gray-600">Deep insights into ML model performance and threat patterns</p>
      </motion.div>

      {/* Time Range Selector */}
      <div className="flex justify-end mb-6">
        <div className="flex space-x-2 bg-white rounded-lg p-1 shadow-md">
          {['day', 'week', 'month', 'year'].map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                timeRange === range
                  ? 'bg-gradient-to-r from-blue-600 to-sky-500 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {range.charAt(0).toUpperCase() + range.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        {[
          { label: 'Total Scans', value: data.totalScans, icon: '🔍', color: 'blue' },
          { label: 'Threats Found', value: data.threatsFound, icon: '⚠️', color: 'red' },
          { label: 'False Positives', value: data.falsePositives, icon: '⚡', color: 'yellow' },
          { label: 'Model Accuracy', value: data.accuracy + '%', icon: '🎯', color: 'green' },
        ].map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card hover gradient>
              <div className="text-4xl mb-3">{item.icon}</div>
              <div className="text-3xl font-bold gradient-text mb-1">{item.value.toLocaleString()}</div>
              <div className="text-gray-600 font-medium">{item.label}</div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Main Analytics Grid */}
      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        <AIProcessing />
        <MLModelVisual />
      </div>

      {/* Confidence Score Breakdown */}
      <ConfidenceScore data={data} />

      {/* Threat Categories */}
      <div className="grid md:grid-cols-2 gap-6 mt-8">
        <Card>
          <h3 className="text-xl font-bold text-gray-800 mb-6">Threat Categories</h3>
          <div className="space-y-4">
            {data.threatCategories.map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <span className="text-xl">{category.icon}</span>
                    <span className="font-medium text-gray-800">{category.name}</span>
                  </div>
                  <span className="font-bold text-gray-700">{category.count}</span>
                </div>
                <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${category.percentage}%` }}
                    transition={{ duration: 1, delay: index * 0.1 }}
                    className={`h-full bg-gradient-to-r ${category.color} rounded-full`}
                  />
                </div>
                <div className="text-right text-sm text-gray-600 mt-1">{category.percentage}%</div>
              </motion.div>
            ))}
          </div>
        </Card>

        <Card>
          <h3 className="text-xl font-bold text-gray-800 mb-6">Detection Methods</h3>
          <div className="space-y-4">
            {data.detectionMethods.map((method, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="p-4 bg-gradient-to-r from-blue-50 to-sky-50 rounded-lg"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-gray-800">{method.name}</span>
                  <span className="text-2xl font-bold text-blue-600">{method.rate}%</span>
                </div>
                <p className="text-sm text-gray-600 mb-3">{method.description}</p>
                <div className="h-2 bg-blue-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${method.rate}%` }}
                    transition={{ duration: 1, delay: index * 0.15 }}
                    className="h-full bg-gradient-to-r from-blue-600 to-sky-400 rounded-full"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </Card>
      </div>

      {/* Performance Metrics */}
      <Card className="mt-8">
        <h3 className="text-xl font-bold text-gray-800 mb-6">Model Performance Metrics</h3>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { label: 'Precision', value: 98.7, description: 'Accuracy of positive predictions' },
            { label: 'Recall', value: 96.4, description: 'Ability to find all threats' },
            { label: 'F1 Score', value: 97.5, description: 'Harmonic mean of precision & recall' },
          ].map((metric, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="text-center p-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg"
            >
              <div className="text-4xl font-bold gradient-text mb-2">{metric.value}%</div>
              <div className="font-semibold text-gray-800 mb-1">{metric.label}</div>
              <p className="text-sm text-gray-600">{metric.description}</p>
            </motion.div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default Analytics;
