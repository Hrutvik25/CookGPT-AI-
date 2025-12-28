import { Moon, Sun } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { usePrefersReducedMotion } from '../utils/motionVariants';

/**
 * Enhanced Header component with animated gradient background and logo animations
 * Features:
 * - Animated gradient background with slow shift
 * - Logo entrance animation with bounce
 * - Floating chef hat icon
 * - Smooth dark mode toggle transition
 * - Respects prefers-reduced-motion
 */
const Header = () => {
  const prefersReducedMotion = usePrefersReducedMotion();
  
  const [darkMode, setDarkMode] = useState(() => {
    // Check localStorage or system preference
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('darkMode');
      if (saved !== null) {
        return saved === 'true';
      }
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  useEffect(() => {
    // Apply dark mode class to document
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('darkMode', darkMode.toString());
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  // Logo animation variants
  const logoVariants = {
    hidden: { opacity: 0, scale: 0.8, rotate: -10 },
    visible: {
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: {
        type: 'spring',
        damping: 12,
        stiffness: 100,
        duration: prefersReducedMotion ? 0.01 : 0.6,
      },
    },
  };

  // Floating animation for icon (disabled if reduced motion)
  const floatVariants = prefersReducedMotion
    ? {}
    : {
        animate: {
          y: [0, -8, 0],
          rotate: [0, 5, -5, 0],
          transition: {
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          },
        },
      };

  // Text slide-in variants
  const textVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: prefersReducedMotion ? 0.01 : 0.5,
        delay: prefersReducedMotion ? 0 : 0.2,
      },
    },
  };

  return (
    <motion.header
      initial="hidden"
      animate="visible"
      className="relative bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 no-print overflow-hidden"
    >
      {/* Animated gradient background */}
      <div 
        className="absolute inset-0 opacity-30 dark:opacity-20"
        style={{
          background: 'linear-gradient(120deg, #f15743 0%, #fecfca 50%, #06b6d4 100%)',
          backgroundSize: '200% 200%',
          animation: prefersReducedMotion ? 'none' : 'gradient 8s ease infinite',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          {/* Logo and branding with animations */}
          <div className="flex items-center space-x-3">
            <motion.div
              variants={logoVariants}
              {...floatVariants}
              className="bg-gradient-to-br from-primary-500 to-primary-600 p-2 rounded-xl shadow-glow flex items-center justify-center"
            >
              <img src="/cookgpt-logo.svg" alt="CookGPT Logo" className="w-6 h-6" />
            </motion.div>
            
            <motion.div variants={textVariants}>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-accent-500 bg-clip-text text-transparent">
                CookGPT
              </h1>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                AI Recipe Generator + Nutrition Calculator
              </p>
            </motion.div>
          </div>

          {/* Dark mode toggle with animation */}
          <motion.button
            onClick={toggleDarkMode}
            whileHover={prefersReducedMotion ? {} : { scale: 1.1, rotate: 15 }}
            whileTap={prefersReducedMotion ? {} : { scale: 0.9 }}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500"
            aria-label="Toggle dark mode"
          >
            <motion.div
              initial={false}
              animate={{ rotate: darkMode ? 180 : 0 }}
              transition={{ duration: prefersReducedMotion ? 0.01 : 0.3 }}
            >
              {darkMode ? (
                <Sun className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              ) : (
                <Moon className="w-5 h-5 text-gray-600" />
              )}
            </motion.div>
          </motion.button>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
