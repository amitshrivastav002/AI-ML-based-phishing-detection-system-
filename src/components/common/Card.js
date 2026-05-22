import React from 'react';
import { motion } from 'framer-motion';

const Card = ({ children, className = '', hover = true, gradient = false }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`
        ${gradient ? 'bg-gradient-to-br from-white to-blue-50' : 'bg-white'}
        rounded-xl shadow-lg p-6
        ${hover ? 'card-hover' : ''}
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
};

export default Card;
