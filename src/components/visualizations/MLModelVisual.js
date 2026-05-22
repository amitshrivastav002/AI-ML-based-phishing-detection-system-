import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Card from '../common/Card';

const MLModelVisual = () => {
  const [trainingProgress, setTrainingProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTrainingProgress((prev) => (prev >= 100 ? 0 : prev + 1));
    }, 50);
    return () => clearInterval(interval);
  }, []);

  const models = [
    { name: 'Deep Neural Network', accuracy: 99.2, status: 'active', color: 'blue' },
    { name: 'Random Forest', accuracy: 97.8, status: 'active', color: 'green' },
    { name: 'Gradient Boosting', accuracy: 98.5, status: 'active', color: 'purple' },
    { name: 'SVM Classifier', accuracy: 96.3, status: 'standby', color: 'orange' },
  ];

  return (
    <Card>
      <h3 className="text-xl font-bold text-gray-800 mb-6">ML Model Ensemble</h3>

      <div className="space-y-4 mb-6">
        {models.map((model, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="relative p-4 bg-gradient-to-r from-gray-50 to-white rounded-lg border-2 border-gray-200 hover:border-blue-300 transition-colors"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className={`w-3 h-3 rounded-full ${
                  model.status === 'active' ? 'bg-green-500 animate-pulse' : 'bg-gray-400'
                }`}></div>
                <span className="font-semibold text-gray-800">{model.name}</span>
              </div>
              <span className="text-sm px-3 py-1 bg-blue-100 text-blue-700 rounded-full font-semibold">
                {model.accuracy}%
              </span>
            </div>
            
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${model.accuracy}%` }}
                transition={{ duration: 1, delay: index * 0.2 }}
                className={`h-full bg-gradient-to-r from-${model.color}-600 to-${model.color}-400 rounded-full`}
              />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="p-4 bg-gradient-to-r from-blue-50 to-sky-50 rounded-lg border border-blue-200">
        <div className="flex items-center justify-between mb-3">
          <span className="font-semibold text-blue-800">Continuous Training</span>
          <span className="text-sm text-blue-600">{trainingProgress}%</span>
        </div>
        <div className="h-3 bg-blue-100 rounded-full overflow-hidden">
          <motion.div
            style={{ width: `${trainingProgress}%` }}
            className="h-full bg-gradient-to-r from-blue-600 to-sky-400 rounded-full"
          />
        </div>
        <p className="text-xs text-blue-600 mt-2">Models auto-update with new threat data</p>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-3">
        <div className="text-center p-3 bg-green-50 rounded-lg">
          <div className="text-xl font-bold text-green-600">4</div>
          <div className="text-xs text-gray-600">Active Models</div>
        </div>
        <div className="text-center p-3 bg-purple-50 rounded-lg">
          <div className="text-xl font-bold text-purple-600">1.2M</div>
          <div className="text-xs text-gray-600">Training Samples</div>
        </div>
        <div className="text-center p-3 bg-orange-50 rounded-lg">
          <div className="text-xl font-bold text-orange-600">24/7</div>
          <div className="text-xs text-gray-600">Learning</div>
        </div>
      </div>
    </Card>
  );
};

export default MLModelVisual;
