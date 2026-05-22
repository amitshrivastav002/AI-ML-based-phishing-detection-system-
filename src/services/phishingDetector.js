// Phishing Detection Service - Simulates AI/ML detection algorithms

const suspiciousKeywords = [
    'verify', 'suspended', 'unusual', 'confirm', 'urgent', 'immediately',
    'security', 'alert', 'locked', 'limited', 'restore', 'update',
    'click here', 'act now', 'expire', 'account', 'password', 'login'
  ];
  
  const legitimateDomains = [
    'google.com', 'facebook.com', 'amazon.com', 'microsoft.com',
    'apple.com', 'github.com', 'stackoverflow.com', 'wikipedia.org'
  ];
  
  const phishingIndicators = [
    'verify', 'secure', 'account', 'banking', 'paypal', 'login',
    'signin', 'update', 'confirm', 'suspended', 'locked'
  ];
  
  export const scanURL = (url) => {
    let threatScore = 0;
    const details = [];
    
    try {
      const urlObj = new URL(url.startsWith('http') ? url : 'https://' + url);
      const domain = urlObj.hostname.toLowerCase();
      const fullUrl = urlObj.href.toLowerCase();
  
      const isLegitimate = legitimateDomains.some(legitDomain => 
        domain === legitDomain || domain.endsWith('.' + legitDomain)
      );
  
      if (isLegitimate) {
        details.push({
          icon: '✅',
          title: 'Trusted Domain',
          description: 'Domain is recognized and trusted',
          status: 'safe'
        });
      } else {
        threatScore += 30;
        details.push({
          icon: '⚠️',
          title: 'Unknown Domain',
          description: 'Domain not in trusted database',
          status: 'warning'
        });
      }
  
      if (urlObj.protocol === 'https:') {
        details.push({
          icon: '🔒',
          title: 'Secure Connection',
          description: 'HTTPS encryption detected',
          status: 'safe'
        });
      } else {
        threatScore += 25;
        details.push({
          icon: '🔓',
          title: 'Insecure Connection',
          description: 'No HTTPS encryption found',
          status: 'danger'
        });
      }
  
      const foundIndicators = phishingIndicators.filter(indicator => 
        fullUrl.includes(indicator)
      );
  
      if (foundIndicators.length > 0) {
        threatScore += foundIndicators.length * 15;
        details.push({
          icon: '🚨',
          title: 'Suspicious Keywords',
          description: `Found: ${foundIndicators.join(', ')}`,
          status: 'danger'
        });
      } else {
        details.push({
          icon: '✅',
          title: 'Clean URL Pattern',
          description: 'No suspicious keywords detected',
          status: 'safe'
        });
      }
  
      if (domain.length > 30) {
        threatScore += 20;
        details.push({
          icon: '📏',
          title: 'Unusual Domain Length',
          description: 'Domain is suspiciously long',
          status: 'warning'
        });
      }
  
      const subdomainCount = domain.split('.').length - 2;
      if (subdomainCount > 2) {
        threatScore += 15;
        details.push({
          icon: '🔍',
          title: 'Multiple Subdomains',
          description: 'Excessive subdomain nesting detected',
          status: 'warning'
        });
      }
  
      if (/\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}/.test(domain)) {
        threatScore += 40;
        details.push({
          icon: '🚫',
          title: 'IP Address Used',
          description: 'Using IP instead of domain name',
          status: 'danger'
        });
      }
  
      const specialChars = (domain.match(/[-_@]/g) || []).length;
      if (specialChars > 2) {
        threatScore += 10;
        details.push({
          icon: '⚠️',
          title: 'Special Characters',
          description: 'Unusual characters in domain',
          status: 'warning'
        });
      }
  
      threatScore = Math.min(threatScore, 100);
      const confidence = Math.min(95 + Math.random() * 5, 99);
  
      return {
        isSafe: threatScore < 40,
        threatScore: threatScore,
        confidence: Math.round(confidence),
        message: threatScore < 40 
          ? 'This URL appears to be safe' 
          : threatScore < 70 
          ? 'This URL shows some suspicious indicators'
          : 'This URL is highly suspicious - likely phishing',
        details: details,
        timestamp: new Date().toISOString(),
      };
  
    } catch (error) {
      return {
        isSafe: false,
        threatScore: 85,
        confidence: 92,
        message: 'Invalid URL format detected',
        details: [{
          icon: '❌',
          title: 'Invalid URL',
          description: 'URL format is malformed or invalid',
          status: 'danger'
        }],
        timestamp: new Date().toISOString(),
      };
    }
  };
  
  export const scanEmail = (sender, content) => {
    let threatScore = 0;
    const details = [];
  
    try {
      const senderDomain = sender.split('@')[1]?.toLowerCase();
      
      if (!senderDomain) {
        threatScore += 30;
        details.push({
          icon: '❌',
          title: 'Invalid Sender',
          description: 'Email address format is invalid',
          status: 'danger'
        });
      } else {
        const isLegitDomain = legitimateDomains.some(domain => 
          senderDomain === domain || senderDomain.endsWith('.' + domain)
        );
  
        if (isLegitDomain) {
          details.push({
            icon: '✅',
            title: 'Verified Sender Domain',
            description: 'Sender from known organization',
            status: 'safe'
          });
        } else {
          threatScore += 25;
          details.push({
            icon: '⚠️',
            title: 'Unknown Sender Domain',
            description: 'Sender domain not recognized',
            status: 'warning'
          });
        }
      }
    } catch (error) {
      threatScore += 30;
    }
  
    const contentLower = content.toLowerCase();
    const foundKeywords = suspiciousKeywords.filter(keyword => 
      contentLower.includes(keyword)
    );
  
    if (foundKeywords.length > 3) {
      threatScore += 35;
      details.push({
        icon: '🚨',
        title: 'High-Risk Keywords',
        description: `Found ${foundKeywords.length} suspicious phrases`,
        status: 'danger'
      });
    } else if (foundKeywords.length > 0) {
      threatScore += 15;
      details.push({
        icon: '⚠️',
        title: 'Suspicious Language',
        description: `Found ${foundKeywords.length} warning indicators`,
        status: 'warning'
      });
    } else {
      details.push({
        icon: '✅',
        title: 'Normal Language',
        description: 'No suspicious keywords detected',
        status: 'safe'
      });
    }
  
    const urlMatches = content.match(/https?:\/\/[^\s]+/gi) || [];
    
    if (urlMatches.length > 0) {
      let suspiciousLinks = 0;
      urlMatches.forEach(url => {
        if (phishingIndicators.some(indicator => url.toLowerCase().includes(indicator))) {
          suspiciousLinks++;
        }
      });
  
      if (suspiciousLinks > 0) {
        threatScore += suspiciousLinks * 20;
        details.push({
          icon: '🔗',
          title: 'Suspicious Links',
          description: `Found ${suspiciousLinks} potentially malicious URLs`,
          status: 'danger'
        });
      } else {
        details.push({
          icon: '🔗',
          title: 'Links Present',
          description: `${urlMatches.length} links found - appear safe`,
          status: 'warning'
        });
      }
    }
  
    const urgencyPhrases = ['immediately', 'urgent', 'act now', 'limited time', 'expires', 'today only'];
    const urgencyFound = urgencyPhrases.filter(phrase => contentLower.includes(phrase));
  
    if (urgencyFound.length > 1) {
      threatScore += 25;
      details.push({
        icon: '⏰',
        title: 'Pressure Tactics',
        description: 'Email uses urgency to force action',
        status: 'danger'
      });
    }
  
    const credentialRequests = ['password', 'login', 'username', 'credit card', 'ssn', 'social security'];
    const credsFound = credentialRequests.filter(cred => contentLower.includes(cred));
  
    if (credsFound.length > 0) {
      threatScore += 30;
      details.push({
        icon: '🔑',
        title: 'Credential Request',
        description: 'Email requests sensitive information',
        status: 'danger'
      });
    }
  
    const exclamationCount = (content.match(/!/g) || []).length;
    const capsWords = (content.match(/\b[A-Z]{4,}\b/g) || []).length;
  
    if (exclamationCount > 3 || capsWords > 5) {
      threatScore += 15;
      details.push({
        icon: '📝',
        title: 'Unprofessional Format',
        description: 'Excessive caps or punctuation detected',
        status: 'warning'
      });
    }
  
    threatScore = Math.min(threatScore, 100);
    const confidence = Math.min(93 + Math.random() * 6, 99);
  
    return {
      isSafe: threatScore < 40,
      threatScore: threatScore,
      confidence: Math.round(confidence),
      message: threatScore < 40 
        ? 'This email appears legitimate' 
        : threatScore < 70 
        ? 'This email contains suspicious elements'
        : 'HIGH RISK: This is likely a phishing attempt',
      details: details,
      timestamp: new Date().toISOString(),
    };
  };
  
  export const simulateThreatDetection = (onThreatDetected) => {
    const threats = [
      'Phishing email blocked',
      'Malicious URL detected',
      'Suspicious domain flagged',
      'Credential harvesting attempt',
    ];
  
    const interval = setInterval(() => {
      const threat = threats[Math.floor(Math.random() * threats.length)];
      onThreatDetected({
        type: threat,
        timestamp: new Date().toISOString(),
        severity: ['low', 'medium', 'high', 'critical'][Math.floor(Math.random() * 4)],
      });
    }, 5000);
  
    return interval;
  };
  