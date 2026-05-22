// ============================================================================
// ADVANCED MOCK AI/ML SERVICE
// Real-time Phishing Detection & Prevention System
// Simulates sophisticated AI/ML algorithms and threat intelligence
// ============================================================================

// ============================================================================
// DASHBOARD STATISTICS
// ============================================================================

export const getDashboardStats = () => {
    const now = new Date();
    const currentHour = now.getHours();
    
    // Simulate varying threat levels based on time of day
    const threatMultiplier = currentHour >= 9 && currentHour <= 17 ? 1.5 : 1.0;
    
    return {
      threatsBlocked: Math.floor(15847 * threatMultiplier),
      threatsChange: 12.5 + (Math.random() * 5),
      scansToday: Math.floor(3456 + (Math.random() * 1000)),
      scansChange: 8.3 + (Math.random() * 3),
      detectionRate: 99.2 + (Math.random() * 0.7),
      rateChange: 2.1,
      responseTime: Math.floor(45 + Math.random() * 10) + 'ms',
      timeChange: -5.2,
      activeUsers: Math.floor(1250 + Math.random() * 300),
      systemUptime: '99.98%',
      modelsActive: 5,
      lastUpdate: now.toISOString(),
    };
  };
  
  // ============================================================================
  // REAL-TIME THREAT MONITORING
  // ============================================================================
  
  export const getRealtimeThreats = () => {
    const threatDatabase = [
      {
        type: 'Phishing Email',
        description: 'Fake PayPal verification attempt detected',
        level: 'critical',
        confidence: 97 + Math.floor(Math.random() * 3),
        icon: '📧',
        source: 'Email Gateway',
        attackVector: 'Social Engineering',
        targetedData: 'Credentials',
        geolocation: 'Lagos, Nigeria',
      },
      {
        type: 'Malicious URL',
        description: 'Suspicious domain mimicking banking site',
        level: 'high',
        confidence: 94 + Math.floor(Math.random() * 4),
        icon: '🔗',
        source: 'Web Scanner',
        attackVector: 'Spoofed Domain',
        targetedData: 'Banking Info',
        geolocation: 'Moscow, Russia',
      },
      {
        type: 'Suspicious Attachment',
        description: 'Executable file disguised as PDF invoice',
        level: 'critical',
        confidence: 99,
        icon: '📎',
        source: 'File Analysis',
        attackVector: 'Malware Payload',
        targetedData: 'System Access',
        geolocation: 'Beijing, China',
      },
      {
        type: 'Spoofed Sender',
        description: 'Email from compromised corporate account',
        level: 'medium',
        confidence: 87 + Math.floor(Math.random() * 5),
        icon: '👤',
        source: 'DMARC Validation',
        attackVector: 'Account Takeover',
        targetedData: 'Wire Transfer',
        geolocation: 'Bucharest, Romania',
      },
      {
        type: 'Credential Harvesting',
        description: 'Fake Microsoft login page detected',
        level: 'critical',
        confidence: 96 + Math.floor(Math.random() * 3),
        icon: '🎣',
        source: 'URL Inspector',
        attackVector: 'Fake Login Form',
        targetedData: 'O365 Credentials',
        geolocation: 'São Paulo, Brazil',
      },
      {
        type: 'Business Email Compromise',
        description: 'CEO impersonation attempt detected',
        level: 'high',
        confidence: 92 + Math.floor(Math.random() * 5),
        icon: '💼',
        source: 'Behavioral Analysis',
        attackVector: 'Executive Fraud',
        targetedData: 'Financial Data',
        geolocation: 'Mumbai, India',
      },
      {
        type: 'Malware Distribution',
        description: 'Trojan hidden in software update notification',
        level: 'critical',
        confidence: 98,
        icon: '🦠',
        source: 'Sandbox Analysis',
        attackVector: 'Drive-by Download',
        targetedData: 'Full System',
        geolocation: 'Kiev, Ukraine',
      },
      {
        type: 'DNS Spoofing',
        description: 'Malicious DNS redirect to phishing site',
        level: 'high',
        confidence: 91 + Math.floor(Math.random() * 6),
        icon: '🌐',
        source: 'Network Monitor',
        attackVector: 'DNS Poisoning',
        targetedData: 'Traffic Interception',
        geolocation: 'Jakarta, Indonesia',
      },
      {
        type: 'SMS Phishing (Smishing)',
        description: 'Fake delivery notification with malicious link',
        level: 'medium',
        confidence: 85 + Math.floor(Math.random() * 8),
        icon: '📱',
        source: 'Mobile Security',
        attackVector: 'SMS Spoofing',
        targetedData: 'Personal Info',
        geolocation: 'London, UK',
      },
      {
        type: 'Cryptocurrency Scam',
        description: 'Fake wallet verification request',
        level: 'high',
        confidence: 94 + Math.floor(Math.random() * 4),
        icon: '₿',
        source: 'Crypto Monitor',
        attackVector: 'Wallet Phishing',
        targetedData: 'Private Keys',
        geolocation: 'Singapore',
      },
    ];
  
    const timeframes = ['Just now', '1 min ago', '2 min ago', '3 min ago', '5 min ago', '8 min ago'];
    
    return threatDatabase
      .sort(() => Math.random() - 0.5)
      .slice(0, 4)
      .map((threat, index) => ({
        ...threat,
        id: Date.now() + index,
        time: timeframes[Math.floor(Math.random() * timeframes.length)],
        detectionMethod: 'Neural Network + Pattern Matching',
        blockedAutomatically: threat.level === 'critical' || Math.random() > 0.3,
      }));
  };
  
  // ============================================================================
  // ANALYTICS DATA (Advanced with Historical Tracking)
  // ============================================================================
  
  export const getAnalyticsData = (timeRange) => {
    const baseMultiplier = {
      day: 1,
      week: 7,
      month: 30,
      year: 365,
    };
  
    const multiplier = baseMultiplier[timeRange] || 7;
  
    return {
      totalScans: 1234 * multiplier,
      threatsFound: 156 * multiplier,
      falsePositives: 12 * multiplier,
      truePositives: 144 * multiplier,
      falseNegatives: 3 * multiplier,
      accuracy: 99.2 + (Math.random() * 0.5),
      precision: 98.7,
      recall: 96.4,
      f1Score: 97.5,
      
      // Threat Categories with detailed breakdown
      threatCategories: [
        {
          name: 'Phishing Emails',
          count: 523 * (multiplier / 7),
          percentage: 45,
          icon: '📧',
          color: 'from-red-500 to-orange-500',
          trend: '+12%',
          avgConfidence: 96.5,
          topTargets: ['Financial Services', 'E-commerce', 'Social Media'],
        },
        {
          name: 'Malicious URLs',
          count: 387 * (multiplier / 7),
          percentage: 33,
          icon: '🔗',
          color: 'from-orange-500 to-yellow-500',
          trend: '+8%',
          avgConfidence: 94.2,
          topTargets: ['Banking', 'Payment Gateways', 'Cloud Services'],
        },
        {
          name: 'Fake Websites',
          count: 178 * (multiplier / 7),
          percentage: 15,
          icon: '🌐',
          color: 'from-yellow-500 to-green-500',
          trend: '+5%',
          avgConfidence: 97.8,
          topTargets: ['Brand Impersonation', 'Login Pages', 'E-commerce'],
        },
        {
          name: 'Social Engineering',
          count: 82 * (multiplier / 7),
          percentage: 7,
          icon: '👥',
          color: 'from-green-500 to-blue-500',
          trend: '+15%',
          avgConfidence: 91.3,
          topTargets: ['Business Email', 'Customer Support', 'Tech Support'],
        },
      ],
  
      // Detection Methods Performance
      detectionMethods: [
        {
          name: 'Neural Network Classification',
          rate: 99.2,
          description: 'Deep learning model for pattern recognition',
          processingTime: '42ms',
          accuracy: 99.1,
          samples: 1245678,
        },
        {
          name: 'URL Reputation Analysis',
          rate: 97.8,
          description: 'Domain age, SSL, and blacklist checking',
          processingTime: '28ms',
          accuracy: 97.5,
          samples: 892341,
        },
        {
          name: 'Content Sentiment Analysis',
          rate: 96.5,
          description: 'NLP-based urgency and threat detection',
          processingTime: '65ms',
          accuracy: 96.2,
          samples: 734512,
        },
        {
          name: 'Behavioral Pattern Matching',
          rate: 98.1,
          description: 'Historical data and anomaly detection',
          processingTime: '38ms',
          accuracy: 97.9,
          samples: 1087234,
        },
        {
          name: 'Image Recognition (OCR)',
          rate: 95.3,
          description: 'Logo and brand detection in images',
          processingTime: '156ms',
          accuracy: 94.8,
          samples: 456789,
        },
      ],
  
      // Geographical Threat Distribution
      geographicalThreats: [
        { country: 'Nigeria', count: 234, percentage: 18, flag: '🇳🇬' },
        { country: 'Russia', count: 198, percentage: 15, flag: '🇷🇺' },
        { country: 'China', count: 187, percentage: 14, flag: '🇨🇳' },
        { country: 'Brazil', count: 156, percentage: 12, flag: '🇧🇷' },
        { country: 'India', count: 143, percentage: 11, flag: '🇮🇳' },
        { country: 'Romania', count: 128, percentage: 10, flag: '🇷🇴' },
        { country: 'Ukraine', count: 112, percentage: 9, flag: '🇺🇦' },
        { country: 'Others', count: 142, percentage: 11, flag: '🌍' },
      ],
  
      // Attack Time Distribution
      timeDistribution: [
        { hour: '00-04', count: 45, percentage: 8 },
        { hour: '04-08', count: 67, percentage: 12 },
        { hour: '08-12', count: 156, percentage: 28 },
        { hour: '12-16', count: 189, percentage: 34 },
        { hour: '16-20', count: 78, percentage: 14 },
        { hour: '20-24', count: 23, percentage: 4 },
      ],
    };
  };
  
  // ============================================================================
  // ADVANCED AI PROCESSING SIMULATION
  // ============================================================================
  
  export const simulateAIProcessing = (callback, duration = 3000) => {
    const processingSteps = [
      { step: 'Initializing Neural Network Engine...', progress: 0 },
      { step: 'Loading Pre-trained Models (BERT, CNN)...', progress: 15 },
      { step: 'Extracting URL/Email Features...', progress: 25 },
      { step: 'Analyzing Domain Reputation Database...', progress: 35 },
      { step: 'Running Natural Language Processing...', progress: 45 },
      { step: 'Checking SSL Certificate Validity...', progress: 55 },
      { step: 'Matching Against Threat Intelligence...', progress: 65 },
      { step: 'Performing Sentiment Analysis...', progress: 75 },
      { step: 'Calculating Confidence Scores...', progress: 85 },
      { step: 'Running Ensemble Model Voting...', progress: 92 },
      { step: 'Finalizing Threat Assessment...', progress: 98 },
      { step: 'Generating Detailed Report...', progress: 100 },
    ];
  
    let currentStep = 0;
    const stepDuration = duration / processingSteps.length;
  
    const interval = setInterval(() => {
      if (currentStep < processingSteps.length) {
        callback(
          processingSteps[currentStep].step, 
          processingSteps[currentStep].progress
        );
        currentStep++;
      } else {
        clearInterval(interval);
      }
    }, stepDuration);
  
    return interval;
  };
  
  // ============================================================================
  // THREAT INTELLIGENCE DATABASE
  // ============================================================================
  
  export const getThreatIntelligence = () => {
    return {
      knownPhishingDomains: 125847 + Math.floor(Math.random() * 1000),
      blacklistedIPs: 45632 + Math.floor(Math.random() * 500),
      malwareSignatures: 892341 + Math.floor(Math.random() * 2000),
      compromisedCredentials: 3456789,
      activeCampaigns: 1543,
      lastUpdated: new Date().toISOString(),
      
      // Threat Intelligence Feeds
      threatFeeds: [
        { 
          name: 'FBI InfraGard', 
          status: 'active', 
          threats: 12453,
          reliability: 99.8,
          updateFrequency: 'Real-time',
          lastSync: '2 min ago'
        },
        { 
          name: 'PhishTank', 
          status: 'active', 
          threats: 8932,
          reliability: 97.5,
          updateFrequency: 'Hourly',
          lastSync: '12 min ago'
        },
        { 
          name: 'OpenPhish', 
          status: 'active', 
          threats: 6721,
          reliability: 96.2,
          updateFrequency: 'Every 15 min',
          lastSync: '8 min ago'
        },
        { 
          name: 'URLhaus (Abuse.ch)', 
          status: 'active', 
          threats: 15234,
          reliability: 98.9,
          updateFrequency: 'Real-time',
          lastSync: '1 min ago'
        },
        { 
          name: 'MISP Threat Sharing', 
          status: 'active', 
          threats: 23456,
          reliability: 95.7,
          updateFrequency: 'Every 30 min',
          lastSync: '18 min ago'
        },
        { 
          name: 'AlienVault OTX', 
          status: 'active', 
          threats: 34567,
          reliability: 94.3,
          updateFrequency: 'Hourly',
          lastSync: '45 min ago'
        },
      ],
  
      // Top Targeted Industries
      targetedIndustries: [
        { industry: 'Financial Services', attacks: 3421, percentage: 28 },
        { industry: 'Healthcare', attacks: 2134, percentage: 17 },
        { industry: 'Technology', attacks: 1987, percentage: 16 },
        { industry: 'Retail/E-commerce', attacks: 1654, percentage: 14 },
        { industry: 'Government', attacks: 1345, percentage: 11 },
        { industry: 'Education', attacks: 1023, percentage: 8 },
        { industry: 'Others', attacks: 756, percentage: 6 },
      ],
  
      // Emerging Threat Patterns
      emergingThreats: [
        {
          name: 'AI-Generated Phishing Content',
          severity: 'Critical',
          firstDetected: '2 days ago',
          instances: 234,
          growthRate: '+45%'
        },
        {
          name: 'Deepfake Voice Scams',
          severity: 'High',
          firstDetected: '5 days ago',
          instances: 87,
          growthRate: '+32%'
        },
        {
          name: 'QR Code Phishing',
          severity: 'Medium',
          firstDetected: '1 week ago',
          instances: 156,
          growthRate: '+28%'
        },
      ],
    };
  };
  
  // ============================================================================
  // ML MODEL TRAINING & PERFORMANCE DATA
  // ============================================================================
  
  export const getModelTrainingData = () => {
    return {
      totalSamples: 1245678,
      phishingSamples: 623456,
      legitimateSamples: 622222,
      
      // Training Metrics
      trainingAccuracy: 99.87,
      validationAccuracy: 99.23,
      testAccuracy: 99.18,
      
      // Model Configuration
      epochs: 150,
      batchSize: 64,
      learningRate: 0.001,
      optimizer: 'Adam',
      lossFunction: 'Binary Cross-Entropy',
      
      // Timestamps
      lastTrainingDate: new Date(Date.now() - 86400000).toISOString(),
      nextScheduledTraining: new Date(Date.now() + 86400000).toISOString(),
      
      // Model Versions
      modelVersions: [
        {
          version: 'v3.2.1',
          releaseDate: '2025-12-20',
          accuracy: 99.18,
          status: 'Production',
          deployedOn: '5 servers',
        },
        {
          version: 'v3.2.0',
          releaseDate: '2025-12-10',
          accuracy: 98.95,
          status: 'Deprecated',
          deployedOn: '0 servers',
        },
        {
          version: 'v3.1.5',
          releaseDate: '2025-11-28',
          accuracy: 98.72,
          status: 'Archived',
          deployedOn: '0 servers',
        },
      ],
  
      // Feature Importance
      featureImportance: [
        { feature: 'URL Domain Age', importance: 0.23 },
        { feature: 'SSL Certificate', importance: 0.19 },
        { feature: 'Keyword Patterns', importance: 0.17 },
        { feature: 'Email Headers', importance: 0.15 },
        { feature: 'Link Density', importance: 0.12 },
        { feature: 'HTML Structure', importance: 0.09 },
        { feature: 'Image Analysis', importance: 0.05 },
      ],
  
      // Performance Over Time
      performanceHistory: [
        { date: '2025-12-01', accuracy: 98.45, precision: 98.1, recall: 95.8 },
        { date: '2025-12-08', accuracy: 98.72, precision: 98.4, recall: 96.2 },
        { date: '2025-12-15', accuracy: 98.95, precision: 98.6, recall: 96.5 },
        { date: '2025-12-22', accuracy: 99.18, precision: 98.7, recall: 96.4 },
      ],
    };
  };
  
  // ============================================================================
  // REAL-TIME THREAT PREDICTION
  // ============================================================================
  
  export const predictThreatTrends = () => {
    const currentHour = new Date().getHours();
    
    return {
      nextHourPrediction: {
        expectedThreats: Math.floor(145 + Math.random() * 50),
        confidence: 87 + Math.floor(Math.random() * 10),
        primaryThreatType: 'Phishing Emails',
        riskLevel: currentHour >= 9 && currentHour <= 17 ? 'High' : 'Medium',
      },
      todayProjection: {
        totalScans: Math.floor(4500 + Math.random() * 500),
        estimatedThreats: Math.floor(280 + Math.random() * 40),
        peakHours: '10:00 - 14:00',
      },
      weeklyTrend: {
        trend: 'Increasing',
        changePercentage: '+12.5%',
        predictedPeak: 'Wednesday 11:00 AM',
      },
    };
  };
  
  // ============================================================================
  // SYSTEM HEALTH & PERFORMANCE MONITORING
  // ============================================================================
  
  export const getSystemHealth = () => {
    return {
      overallHealth: 'Excellent',
      uptime: '99.98%',
      
      components: [
        {
          name: 'Neural Network Engine',
          status: 'Operational',
          cpu: 45 + Math.floor(Math.random() * 20),
          memory: 62 + Math.floor(Math.random() * 15),
          responseTime: '42ms',
        },
        {
          name: 'Threat Intelligence Database',
          status: 'Operational',
          cpu: 23 + Math.floor(Math.random() * 10),
          memory: 78 + Math.floor(Math.random() * 10),
          responseTime: '18ms',
        },
        {
          name: 'URL Scanner',
          status: 'Operational',
          cpu: 34 + Math.floor(Math.random() * 15),
          memory: 45 + Math.floor(Math.random() * 20),
          responseTime: '28ms',
        },
        {
          name: 'Email Analyzer',
          status: 'Operational',
          cpu: 56 + Math.floor(Math.random() * 15),
          memory: 67 + Math.floor(Math.random() * 10),
          responseTime: '65ms',
        },
        {
          name: 'Real-time Monitor',
          status: 'Operational',
          cpu: 12 + Math.floor(Math.random() * 8),
          memory: 34 + Math.floor(Math.random() * 15),
          responseTime: '15ms',
        },
      ],
  
      apiEndpoints: [
        { endpoint: '/api/scan', status: 200, avgResponseTime: '45ms', requests: 23456 },
        { endpoint: '/api/threats', status: 200, avgResponseTime: '32ms', requests: 12345 },
        { endpoint: '/api/analytics', status: 200, avgResponseTime: '78ms', requests: 8765 },
        { endpoint: '/api/intelligence', status: 200, avgResponseTime: '56ms', requests: 5432 },
      ],
  
      alerts: [
        {
          level: 'Info',
          message: 'Model v3.2.1 deployed successfully',
          timestamp: new Date(Date.now() - 3600000).toISOString(),
        },
        {
          level: 'Info',
          message: 'Threat database updated with 1,234 new signatures',
          timestamp: new Date(Date.now() - 7200000).toISOString(),
        },
      ],
    };
  };
  
  // ============================================================================
  // ADVANCED THREAT CORRELATION
  // ============================================================================
  
  export const getThreatsCorrelation = () => {
    return {
      correlatedCampaigns: [
        {
          campaignId: 'CAMP-2025-1234',
          name: 'PayPal Credential Harvesting',
          firstSeen: '2025-12-20',
          affectedUsers: 2341,
          relatedThreats: 156,
          status: 'Active',
          severity: 'Critical',
        },
        {
          campaignId: 'CAMP-2025-1189',
          name: 'Microsoft 365 Phishing Wave',
          firstSeen: '2025-12-18',
          affectedUsers: 1987,
          relatedThreats: 243,
          status: 'Active',
          severity: 'High',
        },
        {
          campaignId: 'CAMP-2025-1156',
          name: 'Cryptocurrency Wallet Scam',
          firstSeen: '2025-12-15',
          affectedUsers: 876,
          relatedThreats: 98,
          status: 'Declining',
          severity: 'Medium',
        },
      ],
  
      threatActors: [
        {
          actorId: 'TA-892',
          knownAs: 'Scarlet Widow',
          primaryTargets: ['Financial Services', 'Healthcare'],
          activeThreats: 45,
          sophisticationLevel: 'Advanced',
        },
        {
          actorId: 'TA-743',
          knownAs: 'Phantom Squad',
          primaryTargets: ['E-commerce', 'Retail'],
          activeThreats: 32,
          sophisticationLevel: 'Intermediate',
        },
      ],
    };
  };
  
  // ============================================================================
  // EXPORT ALL FUNCTIONS
  // ============================================================================
  
  export default {
    getDashboardStats,
    getRealtimeThreats,
    getAnalyticsData,
    simulateAIProcessing,
    getThreatIntelligence,
    getModelTrainingData,
    predictThreatTrends,
    getSystemHealth,
    getThreatsCorrelation,
  };
  