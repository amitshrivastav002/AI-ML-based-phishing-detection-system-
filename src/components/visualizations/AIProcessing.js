import React from 'react';
import { motion } from 'framer-motion';
import Card from '../common/Card';

const AIProcessing = () => {
  const layers = [
    { name: 'Input Layer', neurons: 128, active: true },
    { name: 'Hidden Layer 1', neurons: 256, active: true },
    { name: 'Hidden Layer 2', neurons: 512, active: true },
    { name: 'Hidden Layer 3', neurons: 256, active: true },
    { name: 'Output Layer', neurons: 2, active: true },
  ];

  return (
    <Card>
      <h3 className="text-xl font-bold text-gray-800 mb-6">Neural Network Architecture</h3>
      
      <div className="relative h-96 bg-gradient-to-br from-blue-50 to-sky-50 rounded-lg p-6 overflow-hidden">
        {/* Animated Background Grid */}
        <div className="absolute inset-0 opacity-20">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0.3 }}
              animate={{ opacity: [0.3, 0.7, 0.3] }}
              transition={{ duration: 2, delay: i * 0.1, repeat: Infinity }}
              className="absolute w-1 h-1 bg-blue-500 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
            />
          ))}
        </div>

        <div className="relative flex justify-between items-center h-full">
          {layers.map((layer, layerIndex) => (
            <div key={layerIndex} className="flex flex-col items-center space-y-2">
              <div className="text-xs font-semibold text-gray-600 mb-2 text-center">
                {layer.name}
              </div>
              <div className="flex flex-col space-y-1">
                {[...Array(Math.min(layer.neurons, 8))].map((_, neuronIndex) => (
                  <motion.div
                    key={neuronIndex}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: layerIndex * 0.2 + neuronIndex * 0.05 }}
                    className="relative"
                  >
                    <motion.div
                      animate={{
                        boxShadow: [
                          '0 0 0px rgba(59, 130, 246, 0.5)',
                          '0 0 20px rgba(59, 130, 246, 0.8)',
                          '0 0 0px rgba(59, 130, 246, 0.5)',
                        ],
                      }}
                      transition={{ duration: 2, delay: neuronIndex * 0.1, repeat: Infinity }}
                      className="w-3 h-3 bg-gradient-to-r from-blue-600 to-sky-400 rounded-full"
                    />
                  </motion.div>
                ))}
                {layer.neurons > 8 && (
                  <div className="text-xs text-gray-500 text-center">+{layer.neurons - 8}</div>
                )}
              </div>
              <div className="text-xs text-gray-500 mt-2">{layer.neurons} neurons</div>
            </div>
          ))}
        </div>

        {/* Connection Lines Animation */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          {layers.slice(0, -1).map((_, index) => (
            <motion.line
              key={index}
              x1={`${(index * 100) / (layers.length - 1) + 10}%`}
              y1="50%"
              x2={`${((index + 1) * 100) / (layers.length - 1) - 10}%`}
              y2="50%"
              stroke="rgba(59, 130, 246, 0.3)"
              strokeWidth="1"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1, delay: index * 0.2 }}
            />
          ))}
        </svg>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4">
        <div className="p-3 bg-green-50 rounded-lg">
          <div className="text-2xl font-bold text-green-600">2.3M</div>
          <div className="text-sm text-gray-600">Parameters</div>
        </div>
        <div className="p-3 bg-purple-50 rounded-lg">
          <div className="text-2xl font-bold text-purple-600">42ms</div>
          <div className="text-sm text-gray-600">Inference Time</div>
        </div>
      </div>
    </Card>
  );
};

export default AIProcessing;
