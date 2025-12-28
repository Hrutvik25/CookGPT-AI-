import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useMotionValue, useSpring, animate } from 'framer-motion';
import { formatCalories, formatMacro } from '../utils/formatters';
import { Flame, Beef, Wheat, Droplet } from 'lucide-react';
import { usePrefersReducedMotion, itemFadeUp } from '../utils/motionVariants';

/**
 * Animated counter component that counts from 0 to target value
 * @param {Object} props
 * @param {number} props.value - Target value
 * @param {boolean} props.isCalories - Whether this is calories (no decimal)
 */
const AnimatedCounter = ({ value, isCalories }) => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const duration = prefersReducedMotion ? 0.01 : 0.7;
    const controls = animate(0, value, {
      duration,
      ease: 'easeOut',
      onUpdate: (latest) => {
        setDisplayValue(isCalories ? Math.round(latest) : latest);
      },
    });

    return () => controls.stop();
  }, [value, isInView, isCalories, prefersReducedMotion]);

  return (
    <span ref={ref}>
      {isCalories ? displayValue : displayValue.toFixed(1)}
    </span>
  );
};

/**
 * Enhanced Nutrition table component with animated counters
 * Features:
 * - Numbers animate from 0 to value when visible
 * - Staggered card entrance
 * - Hover effects with scale
 * - Respects prefers-reduced-motion
 * @param {Object} props
 * @param {Object} props.nutrition - Nutrition data object
 * @param {number} props.servings - Number of servings
 */
const NutritionTable = ({ nutrition, servings }) => {
  const prefersReducedMotion = usePrefersReducedMotion();
  
  if (!nutrition || !nutrition.total) {
    return null;
  }

  const { total, perServing } = nutrition;

  const macros = [
    {
      icon: Flame,
      label: 'Calories',
      value: total.calories,
      perServing: perServing?.calories,
      format: formatCalories,
      color: 'text-orange-500',
      bgGradient: 'from-orange-50 to-orange-100',
      darkBgGradient: 'dark:from-orange-900/20 dark:to-orange-800/10',
    },
    {
      icon: Beef,
      label: 'Protein',
      value: total.protein_g,
      perServing: perServing?.protein_g,
      format: formatMacro,
      color: 'text-red-500',
      bgGradient: 'from-red-50 to-red-100',
      darkBgGradient: 'dark:from-red-900/20 dark:to-red-800/10',
    },
    {
      icon: Wheat,
      label: 'Carbs',
      value: total.carbs_g,
      perServing: perServing?.carbs_g,
      format: formatMacro,
      color: 'text-yellow-500',
      bgGradient: 'from-yellow-50 to-yellow-100',
      darkBgGradient: 'dark:from-yellow-900/20 dark:to-yellow-800/10',
    },
    {
      icon: Droplet,
      label: 'Fat',
      value: total.fat_g,
      perServing: perServing?.fat_g,
      format: formatMacro,
      color: 'text-blue-500',
      bgGradient: 'from-blue-50 to-blue-100',
      darkBgGradient: 'dark:from-blue-900/20 dark:to-blue-800/10',
    },
  ];

  return (
    <motion.div
      className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 rounded-2xl p-6 shadow-soft print-break-inside-avoid overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: prefersReducedMotion ? 0.01 : 0.5 }}
    >
      <motion.h2
        className="text-xl font-bold text-gray-900 dark:text-white mb-4"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: prefersReducedMotion ? 0 : 0.1 }}
      >
        Nutrition Information
      </motion.h2>

      {/* Total Nutrition */}
      <div className="mb-6">
        <motion.h3
          className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: prefersReducedMotion ? 0 : 0.2 }}
        >
          Total ({servings} servings)
        </motion.h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {macros.map((macro, index) => (
            <motion.div
              key={macro.label}
              className={`bg-gradient-to-br ${macro.bgGradient} ${macro.darkBgGradient} rounded-xl p-4 shadow-sm`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ 
                delay: prefersReducedMotion ? 0 : 0.1 * (index + 1),
                duration: prefersReducedMotion ? 0.01 : 0.4
              }}
              whileHover={prefersReducedMotion ? {} : {
                scale: 1.05,
                y: -4,
                boxShadow: '0 10px 30px rgba(10, 10, 10, 0.1)',
                transition: { duration: 0.18 }
              }}
            >
              <div className="flex items-center space-x-2 mb-2">
                <motion.div
                  initial={{ rotate: -10, scale: 0.8 }}
                  animate={{ rotate: 0, scale: 1 }}
                  transition={{ 
                    delay: prefersReducedMotion ? 0 : 0.2 * (index + 1),
                    type: 'spring',
                    damping: 12
                  }}
                >
                  <macro.icon className={`w-5 h-5 ${macro.color}`} />
                </motion.div>
                <span className="text-xs font-medium text-gray-600 dark:text-gray-400 uppercase">
                  {macro.label}
                </span>
              </div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                <AnimatedCounter 
                  value={macro.value} 
                  isCalories={macro.label === 'Calories'} 
                />
                {macro.label !== 'Calories' && 'g'}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Per Serving Nutrition */}
      {perServing && (
        <div>
          <motion.h3
            className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: prefersReducedMotion ? 0 : 0.6 }}
          >
            Per Serving
          </motion.h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {macros.map((macro, index) => (
              <motion.div
                key={`per-${macro.label}`}
                className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border-2 border-primary-200 dark:border-primary-900/50"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ 
                  delay: prefersReducedMotion ? 0 : 0.65 + (0.08 * index),
                  duration: prefersReducedMotion ? 0.01 : 0.35
                }}
                whileHover={prefersReducedMotion ? {} : {
                  scale: 1.05,
                  y: -4,
                  borderColor: '#f15743',
                  boxShadow: '0 10px 30px rgba(10, 10, 10, 0.1)',
                  transition: { duration: 0.18 }
                }}
              >
                <div className="flex items-center space-x-2 mb-2">
                  <macro.icon className={`w-4 h-4 ${macro.color}`} />
                  <span className="text-xs font-medium text-gray-600 dark:text-gray-400 uppercase">
                    {macro.label}
                  </span>
                </div>
                <p className="text-xl font-bold text-gray-900 dark:text-white">
                  <AnimatedCounter 
                    value={macro.perServing} 
                    isCalories={macro.label === 'Calories'} 
                  />
                  {macro.label !== 'Calories' && 'g'}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default NutritionTable;
