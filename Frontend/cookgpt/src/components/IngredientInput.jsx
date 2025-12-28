import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePrefersReducedMotion } from '../utils/motionVariants';

/**
 * Enhanced Ingredient input component with animated focus glow and floating label
 * Features:
 * - Soft focus glow animation on active
 * - Animated border color transition
 * - Character count with fade animation
 * - Respects prefers-reduced-motion
 * @param {Object} props
 * @param {string} props.value - Current value
 * @param {Function} props.onChange - Change handler
 * @param {string} props.error - Error message
 */
const IngredientInput = ({ value, onChange, error }) => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [isFocused, setIsFocused] = useState(false);
  const characterCount = value.length;

  return (
    <motion.div
      className="space-y-2"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: prefersReducedMotion ? 0.01 : 0.3 }}
    >
      <label 
        htmlFor="ingredients" 
        className="block text-sm font-medium text-gray-700 dark:text-gray-300"
      >
        Ingredients
      </label>
      
      <div className="relative">
        {/* Animated glow effect on focus */}
        <AnimatePresence>
          {isFocused && !error && !prefersReducedMotion && (
            <motion.div
              className="absolute -inset-1 bg-gradient-to-r from-primary-400 to-accent-400 rounded-2xl opacity-20 blur-lg"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 0.2, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
            />
          )}
        </AnimatePresence>

        <motion.textarea
          id="ingredients"
          rows={6}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="e.g. 200g chicken&#10;1 tbsp olive oil&#10;1 onion&#10;2 cloves garlic"
          animate={{
            borderColor: error 
              ? '#ef4444' 
              : isFocused 
                ? '#f15743' 
                : '#d1d5db',
          }}
          transition={{ duration: prefersReducedMotion ? 0.01 : 0.18 }}
          className={`
            relative w-full px-4 py-3 rounded-xl border-2 resize-none
            focus:outline-none focus:ring-0
            transition-shadow duration-180
            ${
              error
                ? 'bg-red-50 dark:bg-red-900/20'
                : 'bg-white dark:bg-gray-800'
            }
            text-gray-900 dark:text-gray-100
            placeholder-gray-400 dark:placeholder-gray-500
            ${
              isFocused && !error
                ? 'shadow-glow'
                : 'shadow-sm'
            }
          `}
          aria-invalid={!!error}
          aria-describedby={error ? 'ingredients-error' : 'ingredients-helper'}
        />
      </div>
      
      {/* Character count with fade animation */}
      <AnimatePresence mode="wait">
        {error ? (
          <motion.p 
            key="error"
            id="ingredients-error" 
            className="text-sm text-red-600 dark:text-red-400"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: prefersReducedMotion ? 0.01 : 0.2 }}
          >
            {error}
          </motion.p>
        ) : (
          <motion.div
            key="helper"
            className="flex justify-between text-sm"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: prefersReducedMotion ? 0.01 : 0.2 }}
          >
            <p id="ingredients-helper" className="text-gray-500 dark:text-gray-400">
              Enter one ingredient per line with quantity. You can also separate with commas.
            </p>
            {characterCount > 0 && (
              <motion.span
                className="text-gray-400 dark:text-gray-500 text-xs"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: prefersReducedMotion ? 0.01 : 0.2 }}
              >
                {characterCount} chars
              </motion.span>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default IngredientInput;
