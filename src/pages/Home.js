import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Card from '../components/common/Card';

const Home = () => {
  const features = [
    {
      icon: '🛡️',
      title: 'Real-Time Detection',
      description: 'Advanced AI algorithms analyze threats in milliseconds, providing instant protection against phishing attacks.',
    },
    {
      icon: '🤖',
      title: 'Machine Learning',
      description: 'Our ML models continuously learn from new threats, adapting to evolving phishing techniques automatically.',
    },
    {
      icon: '📊',
      title: 'Deep Analytics',
      description: 'Comprehensive insights and visualizations help you understand threat patterns and security posture.',
    },
    {
      icon: '🔍',
      title: 'URL Scanning',
      description: 'Instantly scan any URL or email for malicious content with 99.9% accuracy using neural networks.',
    },
    {
      icon: '⚡',
      title: 'Lightning Fast',
      description: 'Process thousands of requests per second with our optimized AI infrastructure.',
    },
    {
      icon: '🔒',
      title: 'Enterprise Security',
      description: 'Bank-grade encryption and security protocols protect your data at every step.',
    },
  ];

  const stats = [
    { value: '99.9%', label: 'Detection Accuracy' },
    { value: '10M+', label: 'Threats Blocked' },
    { value: '<50ms', label: 'Response Time' },
    { value: '24/7', label: 'Protection' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="container mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6 leading-tight">
              Protect Your Digital World with{' '}
              <span className="gradient-text">AI-Powered Security</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Real-time phishing detection and prevention powered by advanced machine learning algorithms. Stay one step ahead of cyber threats.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/scanner">
                <button className="btn-primary w-full sm:w-auto">
                  Start Scanning Now
                </button>
              </Link>
              <Link to="/dashboard">
                <button className="btn-secondary w-full sm:w-auto">
                  View Dashboard
                </button>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative glass-effect rounded-2xl p-8 ai-glow">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-sky-400 rounded-2xl opacity-10 animate-pulse-slow"></div>
              
              {/* AI Processing Visual */}
              <div className="relative space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-gray-700">AI Analysis</span>
                  <span className="text-xs text-green-600 font-semibold animate-pulse">● ACTIVE</span>
                </div>
                
                <div className="space-y-3">
                  {[
                    { label: 'Neural Network', progress: 95, color: 'blue' },
                    { label: 'Pattern Recognition', progress: 88, color: 'sky' },
                    { label: 'Threat Assessment', progress: 92, color: 'cyan' },
                  ].map((item, index) => (
                    <div key={index} className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-700">{item.label}</span>
                        <span className="font-semibold text-blue-600">{item.progress}%</span>
                      </div>
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${item.progress}%` }}
                          transition={{ duration: 1, delay: index * 0.2 }}
                          className={`h-full bg-gradient-to-r from-${item.color}-600 to-${item.color}-400 rounded-full`}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-sm font-semibold text-green-700">System Status: Protected</span>
                  </div>
                  <p className="text-xs text-green-600 mt-1">All systems operational • 0 threats detected</p>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute -top-4 -right-4 bg-blue-500 text-white p-4 rounded-xl shadow-xl"
            >
              <div className="text-2xl font-bold">99.9%</div>
              <div className="text-xs">Accuracy</div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2.5, repeat: Infinity }}
              className="absolute -bottom-4 -left-4 bg-sky-400 text-white p-4 rounded-xl shadow-xl"
            >
              <div className="text-2xl font-bold">&lt;50ms</div>
              <div className="text-xs">Response</div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="text-center" gradient>
                <div className="text-4xl font-bold gradient-text mb-2">{stat.value}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Powered by <span className="gradient-text">Advanced AI Technology</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Our cutting-edge machine learning models provide comprehensive protection against all types of phishing threats.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card hover>
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-6 py-20">
        <Card className="text-center bg-gradient-to-r from-blue-600 to-sky-500 text-white" hover={false}>
          <h2 className="text-4xl font-bold mb-4">Ready to Secure Your Business?</h2>
          <p className="text-xl mb-8 opacity-90">Start protecting your digital assets with AI-powered phishing detection today.</p>
          <Link to="/scanner">
            <button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-all duration-300 hover:scale-105 shadow-xl">
              Get Started Free
            </button>
          </Link>
        </Card>
      </section>
    </div>
  );
};

export default Home;
