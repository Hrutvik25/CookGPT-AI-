import { motion } from 'framer-motion';

/**
 * Enhanced loading skeleton component with multi-layer shimmer animation
 * Features:
 * - CSS-based shimmer overlay for better performance
 * - Staggered appearance of skeleton elements
 * - Optimized for reduced CPU usage
 * - Respects prefers-reduced-motion via CSS
 */
const LoadingSkeleton = () => {
  // Stagger delay calculator
  const getDelay = (index) => index * 0.05;

  return (
    <div className="space-y-6">
      {/* Title skeleton with shimmer */}
      <motion.div
        className="relative h-8 bg-gray-200 dark:bg-gray-700 rounded-lg w-3/4 overflow-hidden"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="absolute inset-0 shimmer-gradient" />
      </motion.div>
      
      {/* Metadata skeleton */}
      <motion.div
        className="flex space-x-4"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: getDelay(1) }}
      >
        <div className="relative h-4 bg-gray-200 dark:bg-gray-700 rounded w-24 overflow-hidden">
          <div className="absolute inset-0 shimmer-gradient" />
        </div>
        <div className="relative h-4 bg-gray-200 dark:bg-gray-700 rounded w-32 overflow-hidden">
          <div className="absolute inset-0 shimmer-gradient" />
        </div>
      </motion.div>

      {/* Ingredients section */}
      <motion.div
        className="space-y-3"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: getDelay(2) }}
      >
        <div className="relative h-6 bg-gray-200 dark:bg-gray-700 rounded w-32 overflow-hidden">
          <div className="absolute inset-0 shimmer-gradient" />
        </div>
        <div className="space-y-2">
          {[1, 2, 3, 4, 5].map((i) => (
            <motion.div
              key={i}
              className="relative h-4 bg-gray-200 dark:bg-gray-700 rounded w-full overflow-hidden"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: getDelay(2 + i * 0.5) }}
            >
              <div className="absolute inset-0 shimmer-gradient" />
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Steps section */}
      <motion.div
        className="space-y-3"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: getDelay(5) }}
      >
        <div className="relative h-6 bg-gray-200 dark:bg-gray-700 rounded w-40 overflow-hidden">
          <div className="absolute inset-0 shimmer-gradient" />
        </div>
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <motion.div
              key={i}
              className="space-y-2"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: getDelay(5 + i) }}
            >
              <div className="relative h-4 bg-gray-200 dark:bg-gray-700 rounded w-full overflow-hidden">
                <div className="absolute inset-0 shimmer-gradient" />
              </div>
              <div className="relative h-4 bg-gray-200 dark:bg-gray-700 rounded w-5/6 overflow-hidden">
                <div className="absolute inset-0 shimmer-gradient" />
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Nutrition skeleton */}
      <motion.div
        className="bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900 rounded-2xl p-6 overflow-hidden"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, delay: getDelay(8) }}
      >
        <div className="relative h-6 bg-gray-200 dark:bg-gray-700 rounded w-40 mb-4 overflow-hidden">
          <div className="absolute inset-0 shimmer-gradient" />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <motion.div
              key={i}
              className="bg-white dark:bg-gray-800 rounded-xl p-4 space-y-2 overflow-hidden"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: getDelay(8 + i * 0.3) }}
            >
              <div className="relative h-4 bg-gray-200 dark:bg-gray-700 rounded w-16 overflow-hidden">
                <div className="absolute inset-0 shimmer-gradient" />
              </div>
              <div className="relative h-6 bg-gray-200 dark:bg-gray-700 rounded w-20 overflow-hidden">
                <div className="absolute inset-0 shimmer-gradient" />
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* CSS shimmer animation */}
      <style>{`
        .shimmer-gradient {
          background: linear-gradient(
            90deg,
            transparent 0%,
            rgba(255, 255, 255, 0.4) 50%,
            transparent 100%
          );
          background-size: 200% 100%;
          animation: shimmer 2s infinite;
        }

        .dark .shimmer-gradient {
          background: linear-gradient(
            90deg,
            transparent 0%,
            rgba(255, 255, 255, 0.08) 50%,
            transparent 100%
          );
          background-size: 200% 100%;
        }

        @keyframes shimmer {
          0% {
            background-position: -200% 0;
          }
          100% {
            background-position: 200% 0;
          }
        }

        /* Disable shimmer animation if user prefers reduced motion */
        @media (prefers-reduced-motion: reduce) {
          .shimmer-gradient {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
};

export default LoadingSkeleton;
