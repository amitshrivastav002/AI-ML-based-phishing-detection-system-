import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Card from '../common/Card';
import { scanEmail } from '../../services/phishingDetector';

const EmailAnalyzer = ({ setScanResults, isScanning, setIsScanning }) => {
  const [emailContent, setEmailContent] = useState('');
  const [sender, setSender] = useState('');

  const handleScan = () => {
    if (!emailContent || !sender) return;
    
    setIsScanning(true);
    setScanResults(null);
    
    setTimeout(() => {
      const results = scanEmail(sender, emailContent);
      setScanResults(results);
      setIsScanning(false);
    }, 3500);
  };

  const loadExample = () => {
    setSender('support@paypal-security.net');
    setEmailContent(`Dear Customer,

Your PayPal account has been limited due to suspicious activity. 

To restore full access, please verify your identity immediately by clicking the link below:

https://paypal-verify-account.com/restore

Failure to verify within 24 hours will result in permanent account suspension.

Thank you,
PayPal Security Team`);
  };

  return (
    <Card>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Email Phishing Analyzer</h2>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Sender Email Address
          </label>
          <input
            type="email"
            value={sender}
            onChange={(e) => setSender(e.target.value)}
            placeholder="sender@example.com"
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
            disabled={isScanning}
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Email Content
          </label>
          <textarea
            value={emailContent}
            onChange={(e) => setEmailContent(e.target.value)}
            placeholder="Paste email content here..."
            rows={10}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors resize-none"
            disabled={isScanning}
          />
        </div>

        <div className="flex space-x-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleScan}
            disabled={isScanning || !emailContent || !sender}
            className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isScanning ? (
              <div className="flex items-center justify-center space-x-2">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Analyzing...</span>
              </div>
            ) : (
              'Analyze Email'
            )}
          </motion.button>
          
          <button
            onClick={loadExample}
            disabled={isScanning}
            className="btn-secondary disabled:opacity-50"
          >
            Load Example
          </button>
        </div>

        {/* AI Processing Animation */}
        {isScanning && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="p-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200"
          >
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-purple-500 rounded-full animate-pulse"></div>
                <span className="font-semibold text-purple-700">Deep Learning Analysis</span>
              </div>
              
              {[
                { label: 'Sender Domain Verification', progress: 95 },
                { label: 'Content Sentiment Analysis', progress: 88 },
                { label: 'Link Safety Assessment', progress: 92 },
                { label: 'Urgency Pattern Detection', progress: 85 },
              ].map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.3 }}
                  className="space-y-2"
                >
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-700">{step.label}</span>
                    <span className="font-semibold text-purple-600">{step.progress}%</span>
                  </div>
                  <div className="h-2 bg-purple-100 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${step.progress}%` }}
                      transition={{ duration: 0.8, delay: index * 0.3 }}
                      className="h-full bg-gradient-to-r from-purple-600 to-pink-500 rounded-full"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </Card>
  );
};

export default EmailAnalyzer;
