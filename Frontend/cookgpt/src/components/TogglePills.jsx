import { motion } from 'framer-motion';
import { usePrefersReducedMotion } from '../utils/motionVariants';

/**
 * Enhanced Toggle pills component with smooth sliding background animation
 * Features:
 * - Sliding pill background with spring easing
 * - Hover and tap animations
 * - Respects prefers-reduced-motion
 * @param {Object} props
 * @param {Array} props.options - Array of option objects {value, label}
 * @param {string} props.selected - Currently selected value
 * @param {Function} props.onChange - Change handler
 * @param {string} props.label - Label for the toggle group
 */
const TogglePills = ({ options, selected, onChange, label }) => {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          {label}
        </label>
      )}
      
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const isSelected = selected === option.value;
          
          return (
            <motion.button
              key={option.value}
              type="button"
              onClick={() => onChange(option.value)}
              whileHover={prefersReducedMotion ? {} : { 
                scale: 1.05,
                transition: { duration: 0.15 }
              }}
              whileTap={prefersReducedMotion ? {} : { 
                scale: 0.95 
              }}
              className={`
                relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-180
                focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2
                dark:focus:ring-offset-gray-900
                ${
                  isSelected
                    ? 'text-white shadow-md'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                }
              `}
              aria-pressed={isSelected}
            >
              {/* Animated background for selected state */}
              {isSelected && (
                <motion.div
                  layoutId="pill-background"
                  className="absolute inset-0 bg-gradient-to-r from-primary-500 to-primary-600 rounded-lg"
                  initial={false}
                  transition={prefersReducedMotion ? { duration: 0.01 } : {
                    type: 'spring',
                    damping: 20,
                    stiffness: 120
                  }}
                />
              )}
              
              {/* Label text (z-index above background) */}
              <span className="relative z-10">{option.label}</span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};

export default TogglePills;
