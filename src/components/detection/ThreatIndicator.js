import React from 'react';
import { motion } from 'framer-motion';

const ThreatIndicator = ({ score }) => {
  const getColor = (score) => {
    if (score < 30) return { bg: 'bg-green-500', text: 'text-green-700', label: 'Low Risk' };
    if (score < 60) return { bg: 'bg-yellow-500', text: 'text-yellow-700', label: 'Medium Risk' };
    if (score < 85) return { bg: 'bg-orange-500', text: 'text-orange-700', label: 'High Risk' };
    return { bg: 'bg-red-500', text: 'text-red-700', label: 'Critical Risk' };
  };

  const color = getColor(score);
  const circumference = 2 * Math.PI * 70;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-48 h-48">
        <svg className="transform -rotate-90 w-48 h-48">
          <circle
            cx="96"
            cy="96"
            r="70"
            stroke="#e5e7eb"
            strokeWidth="12"
            fill="none"
          />
          <motion.circle
            cx="96"
            cy="96"
            r="70"
            stroke="currentColor"
            strokeWidth="12"
            fill="none"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className={color.text}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, type: "spring" }}
            className={`text-4xl font-bold ${color.text}`}
          >
            {score}
          </motion.span>
          <span className="text-sm text-gray-600 mt-1">Threat Score</span>
        </div>
      </div>
      <div className={`mt-4 px-6 py-2 rounded-full ${color.bg} bg-opacity-20 ${color.text} font-semibold`}>
        {color.label}
      </div>
    </div>
  );
};

export default ThreatIndicator;
