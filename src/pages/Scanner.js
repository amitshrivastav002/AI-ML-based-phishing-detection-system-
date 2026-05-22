import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Card from '../components/common/Card';
import URLScanner from '../components/detection/URLScanner';
import EmailAnalyzer from '../components/detection/EmailAnalyzer';
import ScanResults from '../components/detection/ScanResults';

const Scanner = () => {
  const [activeTab, setActiveTab] = useState('url');
  const [scanResults, setScanResults] = useState(null);
  const [isScanning, setIsScanning] = useState(false);

  return (
    <div className="container mx-auto px-6 py-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Threat Scanner</h1>
        <p className="text-gray-600">Analyze URLs and emails for phishing threats using AI</p>
      </motion.div>

      {/* Tab Navigation */}
      <div className="flex space-x-4 mb-8">
        <button
          onClick={() => setActiveTab('url')}
          className={`px-6 py-3 rounded-lg font-semibold transition-all ${
            activeTab === 'url'
              ? 'bg-gradient-to-r from-blue-600 to-sky-500 text-white shadow-lg'
              : 'bg-white text-gray-600 hover:bg-gray-50'
          }`}
        >
          🔗 URL Scanner
        </button>
        <button
          onClick={() => setActiveTab('email')}
          className={`px-6 py-3 rounded-lg font-semibold transition-all ${
            activeTab === 'email'
              ? 'bg-gradient-to-r from-blue-600 to-sky-500 text-white shadow-lg'
              : 'bg-white text-gray-600 hover:bg-gray-50'
          }`}
        >
          📧 Email Analyzer
        </button>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          {activeTab === 'url' ? (
            <URLScanner
              setScanResults={setScanResults}
              isScanning={isScanning}
              setIsScanning={setIsScanning}
            />
          ) : (
            <EmailAnalyzer
              setScanResults={setScanResults}
              isScanning={isScanning}
              setIsScanning={setIsScanning}
            />
          )}
        </div>

        <div>
          <ScanResults results={scanResults} isScanning={isScanning} />
        </div>
      </div>
    </div>
  );
};

export default Scanner;
