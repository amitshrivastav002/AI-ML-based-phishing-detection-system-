// Mock data for demonstrations and examples

export const examplePhishingEmails = [
    {
      sender: 'security@paypal-verify.com',
      subject: 'Urgent: Your PayPal Account Has Been Limited',
      content: `Dear Valued Customer,
  
  Your PayPal account has been limited due to suspicious activity detected on your account.
  
  To restore full access immediately, please verify your identity by clicking the link below:
  
  https://paypal-verify-account.com/restore-access
  
  Please complete this verification within 24 hours or your account will be permanently suspended.
  
  Thank you for your immediate attention.
  
  PayPal Security Team`,
    },
    {
      sender: 'no-reply@amazon-security.net',
      subject: 'Unusual Sign-in Activity Detected',
      content: `Hello,
  
  We noticed an unusual sign-in attempt to your Amazon account from an unrecognized device.
  
  Location: Lagos, Nigeria
  Time: 2:34 AM
  Device: Unknown
  
  If this wasn't you, click here to secure your account immediately:
  https://amazon-secure-login.com/verify
  
  Your account will be locked in 6 hours if no action is taken.
  
  Amazon Security`,
    },
  ];
  
  export const examplePhishingURLs = [
    'https://secure-paypal-verify.com/login',
    'https://amazon-security-alert.net/account/verify',
    'http://192.168.1.100/banking-login',
    'https://micrsoft-account-recovery.com',
    'https://appleid-locked-account-verify.com',
  ];
  
  export const exampleSafeURLs = [
    'https://www.google.com',
    'https://github.com/microsoft',
    'https://stackoverflow.com/questions',
    'https://www.amazon.com/products',
  ];
  
  export const threatStatistics = {
    daily: {
      scans: 3456,
      threats: 234,
      blocked: 234,
      falsePositives: 3,
    },
    weekly: {
      scans: 24192,
      threats: 1638,
      blocked: 1635,
      falsePositives: 21,
    },
    monthly: {
      scans: 103680,
      threats: 7021,
      blocked: 7015,
      falsePositives: 89,
    },
  };
  