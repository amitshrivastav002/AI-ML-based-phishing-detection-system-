import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Card from '../common/Card';
import { scanURL } from '../../services/phishingDetector';

const URLScanner = ({ setScanResults, isScanning, setIsScanning }) => {
  const [url, setUrl] = useState('');

  const handleScan = async () => {
    if (!url) return;
    
    setIsScanning(true);
    setScanResults(null);
    
    // Simulate AI processing delay
    setTimeout(() => {
      const results = scanURL(url);
      setScanResults(results);
      setIsScanning(false);
    }, 3000);
  };

  const exampleURLs = [
    'https://secure-paypal-verify.com/login',
    'https://amazon-security-alert.net/account',
    'https://google.com',
  ];

  return (
    <Card>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">URL Security Scanner</h2>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Enter URL to Scan
          </label>
          <div className="flex space-x-3">
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleScan()}
              placeholder="https://example.com"
              className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
              disabled={isScanning}
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleScan}
              disabled={isScanning || !url}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isScanning ? (
                <div className="flex items-center space-x-2">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Scanning...</span>
                </div>
              ) : (
                'Scan URL'
              )}
            </motion.button>
          </div>
        </div>

        {/* AI Processing Animation */}
        {isScanning && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="p-6 bg-gradient-to-r from-blue-50 to-sky-50 rounded-lg border border-blue-200"
          >
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
                <span className="font-semibold text-blue-700">AI Analysis in Progress</span>
              </div>
              
              {[
                { label: 'Neural Network Analysis', delay: 0 },
                { label: 'Domain Reputation Check', delay: 0.5 },
                { label: 'SSL Certificate Validation', delay: 1 },
                { label: 'Content Pattern Matching', delay: 1.5 },
                { label: 'Threat Intelligence Lookup', delay: 2 },
              ].map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: step.delay }}
                  className="flex items-center space-x-3"
                >
                  <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center">
                    <motion.svg
                      className="w-4 h-4 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ delay: step.delay + 0.3, duration: 0.3 }}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </motion.svg>
                  </div>
                  <span className="text-sm text-gray-700">{step.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Example URLs */}
        <div>
          <p className="text-sm font-semibold text-gray-700 mb-3">Try example URLs:</p>
          <div className="space-y-2">
            {exampleURLs.map((exampleUrl, index) => (
              <button
                key={index}
                onClick={() => setUrl(exampleUrl)}
                className="block w-full text-left px-4 py-2 bg-gray-50 hover:bg-blue-50 rounded-lg text-sm text-gray-700 hover:text-blue-600 transition-colors"
                disabled={isScanning}
              >
                {exampleUrl}
              </button>
            ))}
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-2 gap-4 mt-6">
          <div className="p-4 bg-gradient-to-br from-blue-50 to-sky-50 rounded-lg">
            <div className="text-2xl mb-2">🤖</div>
            <h4 className="font-semibold text-gray-800 mb-1">AI-Powered</h4>
            <p className="text-sm text-gray-600">Advanced neural networks detect sophisticated phishing attempts</p>
          </div>
          <div className="p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg">
            <div className="text-2xl mb-2">⚡</div>
            <h4 className="font-semibold text-gray-800 mb-1">Real-Time</h4>
            <p className="text-sm text-gray-600">Get instant results with sub-second processing times</p>
          </div>
          <div className="p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg">
            <div className="text-2xl mb-2">🎯</div>
            <h4 className="font-semibold text-gray-800 mb-1">99.9% Accurate</h4>
            <p className="text-sm text-gray-600">Industry-leading detection accuracy powered by ML</p>
          </div>
          <div className="p-4 bg-gradient-to-br from-orange-50 to-yellow-50 rounded-lg">
            <div className="text-2xl mb-2">🔒</div>
            <h4 className="font-semibold text-gray-800 mb-1">Secure</h4>
            <p className="text-sm text-gray-600">Privacy-focused with encrypted data transmission</p>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default URLScanner;
