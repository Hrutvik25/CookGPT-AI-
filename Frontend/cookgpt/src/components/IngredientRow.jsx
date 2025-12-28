import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { formatCalories, formatMacro } from '../utils/formatters';
import { usePrefersReducedMotion, expandCollapse } from '../utils/motionVariants';

/**
 * Enhanced Ingredient row component with smooth expand/collapse animation
 * Features:
 * - Height animation with spring physics
 * - Hover scale and background tint
 * - Rotating caret icon
 * - Respects prefers-reduced-motion
 * @param {Object} props
 * @param {Object} props.ingredient - Ingredient object with name, qty, notes
 * @param {Object} props.nutrition - Nutrition data for this ingredient (optional)
 */
const IngredientRow = ({ ingredient, nutrition }) => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [isExpanded, setIsExpanded] = useState(false);
  const hasNutrition = nutrition && nutrition.calories !== undefined;

  return (
    <div className="border-b border-gray-200 dark:border-gray-700 last:border-b-0 overflow-hidden">
      <motion.div
        className={`
          flex items-center justify-between py-3 px-2 rounded-lg
          ${
            hasNutrition
              ? 'cursor-pointer'
              : ''
          }
          transition-colors duration-180
        `}
        onClick={() => hasNutrition && setIsExpanded(!isExpanded)}
        role={hasNutrition ? 'button' : undefined}
        tabIndex={hasNutrition ? 0 : undefined}
        onKeyDown={(e) => {
          if (hasNutrition && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            setIsExpanded(!isExpanded);
          }
        }}
        aria-expanded={hasNutrition ? isExpanded : undefined}
        whileHover={hasNutrition && !prefersReducedMotion ? {
          scale: 1.02,
          backgroundColor: 'rgba(156, 163, 175, 0.05)',
          transition: { duration: 0.15 }
        } : {}}
        whileTap={hasNutrition && !prefersReducedMotion ? {
          scale: 0.98
        } : {}}
      >
        <div className="flex-1">
          <span className="font-medium text-gray-900 dark:text-gray-100">
            {ingredient.qty}
          </span>
          {' '}
          <span className="text-gray-700 dark:text-gray-300">
            {ingredient.name}
          </span>
          {ingredient.notes && (
            <span className="text-gray-500 dark:text-gray-400 text-sm ml-2">
              ({ingredient.notes})
            </span>
          )}
        </div>

        {hasNutrition && (
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {formatCalories(nutrition.calories)}
            </span>
            <motion.div
              animate={{ rotate: isExpanded ? 180 : 0 }}
              transition={prefersReducedMotion ? { duration: 0.01 } : {
                type: 'spring',
                damping: 15,
                stiffness: 150
              }}
            >
              <ChevronDown className="w-4 h-4 text-gray-400" />
            </motion.div>
          </div>
        )}
      </motion.div>

      {/* Expandable nutrition details with AnimatePresence */}
      <AnimatePresence initial={false}>
        {hasNutrition && isExpanded && (
          <motion.div
            key="nutrition-details"
            initial={expandCollapse.initial}
            animate={expandCollapse.animate}
            exit={expandCollapse.exit}
            className="overflow-hidden"
          >
            <div className="px-2 pb-3 pt-1 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800/50 dark:to-gray-900/50 rounded-lg mx-2 mb-2">
              <div className="grid grid-cols-3 gap-2 text-sm">
                <motion.div
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: prefersReducedMotion ? 0 : 0.05 }}
                >
                  <span className="text-gray-500 dark:text-gray-400">Protein: </span>
                  <span className="font-medium text-gray-900 dark:text-gray-100">
                    {formatMacro(nutrition.protein_g)}
                  </span>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: prefersReducedMotion ? 0 : 0.1 }}
                >
                  <span className="text-gray-500 dark:text-gray-400">Carbs: </span>
                  <span className="font-medium text-gray-900 dark:text-gray-100">
                    {formatMacro(nutrition.carbs_g)}
                  </span>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: prefersReducedMotion ? 0 : 0.15 }}
                >
                  <span className="text-gray-500 dark:text-gray-400">Fat: </span>
                  <span className="font-medium text-gray-900 dark:text-gray-100">
                    {formatMacro(nutrition.fat_g)}
                  </span>
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default IngredientRow;
