import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Card from '../common/Card';
import ThreatIndicator from './ThreatIndicator';

const ScanResults = ({ results, isScanning }) => {
  if (!results && !isScanning) {
    return (
      <Card className="h-full flex items-center justify-center text-center p-8">
        <div>
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">Ready to Scan</h3>
          <p className="text-gray-600">Enter a URL or email to begin AI-powered threat analysis</p>
        </div>
      </Card>
    );
  }

  if (isScanning) {
    return (
      <Card className="h-full">
        <div className="flex flex-col items-center justify-center h-full space-y-6">
          <div className="relative w-32 h-32">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 border-4 border-blue-200 border-t-blue-600 rounded-full"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
              className="absolute inset-4 border-4 border-sky-200 border-t-sky-600 rounded-full"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-3xl">🤖</span>
            </div>
          </div>
          <div className="text-center">
            <h3 className="text-xl font-bold text-gray-800 mb-2">AI Analysis Running</h3>
            <p className="text-gray-600">Processing with neural networks...</p>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Card className={`${results.isSafe ? 'border-2 border-green-500' : 'border-2 border-red-500'}`}>
          <div className="text-center mb-6">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 10 }}
              className="text-7xl mb-4"
            >
              {results.isSafe ? '✅' : '⚠️'}
            </motion.div>
            <h3 className={`text-2xl font-bold mb-2 ${results.isSafe ? 'text-green-700' : 'text-red-700'}`}>
              {results.isSafe ? 'Safe & Secure' : 'Threat Detected'}
            </h3>
            <p className="text-gray-600">{results.message}</p>
          </div>

          <ThreatIndicator score={results.threatScore} />

          <div className="mt-6 space-y-3">
            <h4 className="font-semibold text-gray-800">Detection Details:</h4>
            {results.details.map((detail, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg"
              >
                <span className="text-xl">{detail.icon}</span>
                <div className="flex-1">
                  <p className="font-medium text-gray-800">{detail.title}</p>
                  <p className="text-sm text-gray-600">{detail.description}</p>
                </div>
                <span className={`px-2 py-1 rounded text-xs font-semibold ${
                  detail.status === 'safe'
                    ? 'bg-green-100 text-green-700'
                    : detail.status === 'warning'
                    ? 'bg-yellow-100 text-yellow-700'
                    : 'bg-red-100 text-red-700'
                }`}>
                  {detail.status.toUpperCase()}
                </span>
              </motion.div>
            ))}
          </div>

          <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <h4 className="font-semibold text-blue-800 mb-2">AI Confidence Score</h4>
            <div className="flex items-center justify-between">
              <span className="text-sm text-blue-700">Analysis Certainty</span>
              <span className="text-2xl font-bold text-blue-600">{results.confidence}%</span>
            </div>
            <div className="mt-2 h-2 bg-blue-100 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${results.confidence}%` }}
                transition={{ duration: 1, delay: 0.5 }}
                className="h-full bg-gradient-to-r from-blue-600 to-sky-400 rounded-full"
              />
            </div>
          </div>

          {!results.isSafe && (
            <div className="mt-6 p-4 bg-red-50 rounded-lg border border-red-200">
              <h4 className="font-semibold text-red-800 mb-2">⚠️ Recommended Actions</h4>
              <ul className="space-y-1 text-sm text-red-700">
                <li>• Do not click any links or download attachments</li>
                <li>• Report this as phishing to your email provider</li>
                <li>• Delete the message immediately</li>
                <li>• Never share personal or financial information</li>
              </ul>
            </div>
          )}
        </Card>
      </motion.div>
    </AnimatePresence>
  );
};

export default ScanResults;
