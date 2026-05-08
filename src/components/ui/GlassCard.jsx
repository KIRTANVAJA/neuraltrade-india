import React from 'react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const GlassCard = ({ children, className, hover = true, glow = false }) => {
  return (
    <motion.div
      whileHover={hover ? { y: -5, scale: 1.01 } : {}}
      className={twMerge(
        "glass-card p-6 transition-all duration-300",
        glow && "neon-border-green",
        className
      )}
    >
      {children}
    </motion.div>
  );
};

export default GlassCard;
