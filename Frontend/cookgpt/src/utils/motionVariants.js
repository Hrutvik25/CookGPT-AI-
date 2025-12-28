import { useState, useEffect } from 'react';

/**
 * Motion variants for consistent animations across the app
 * All animations respect user's reduced motion preference
 */

// Standard easing curves
export const easings = {
  smooth: [0.2, 0.9, 0.2, 1],
  spring: { damping: 20, stiffness: 120 },
  springSnappy: { damping: 25, stiffness: 180 },
};

/**
 * Card entrance/exit animations
 * Used for: RecipeCard, modals, large containers
 */
export const cardVariants = {
  hidden: { opacity: 0, y: 12 },
  enter: { 
    opacity: 1, 
    y: 0, 
    transition: { 
      duration: 0.45, 
      ease: easings.smooth 
    } 
  },
  exit: { 
    opacity: 0, 
    y: 8, 
    transition: { duration: 0.3 } 
  },
};

/**
 * Staggered children container
 * Parent wrapper that staggers child animations
 */
export const staggerContainer = {
  hidden: {},
  enter: { 
    transition: { 
      staggerChildren: 0.08,
      delayChildren: 0.1,
    } 
  },
};

/**
 * Individual staggered items (fade + slide up)
 * Used for: ingredient rows, step lists, nutrition cards
 */
export const itemFadeUp = {
  hidden: { opacity: 0, y: 8 },
  enter: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.36 } 
  }
};

/**
 * Expand/collapse animation with height
 * Used for: IngredientRow details, accordions
 */
export const expandCollapse = {
  initial: { height: 0, opacity: 0 },
  animate: { 
    height: 'auto', 
    opacity: 1, 
    transition: { 
      type: 'spring', 
      ...easings.spring 
    } 
  },
  exit: { 
    height: 0, 
    opacity: 0, 
    transition: { duration: 0.28 } 
  }
};

/**
 * Fade in/out for overlays and alerts
 */
export const fadeVariants = {
  hidden: { opacity: 0 },
  enter: { 
    opacity: 1, 
    transition: { duration: 0.25 } 
  },
  exit: { 
    opacity: 0, 
    transition: { duration: 0.2 } 
  }
};

/**
 * Scale + fade for buttons and interactive elements
 */
export const scaleVariants = {
  initial: { scale: 0.95, opacity: 0 },
  animate: { 
    scale: 1, 
    opacity: 1, 
    transition: { 
      type: 'spring', 
      ...easings.springSnappy 
    } 
  },
  exit: { 
    scale: 0.95, 
    opacity: 0 
  }
};

/**
 * Hover interaction variants
 * Apply to interactive cards and buttons
 */
export const hoverVariants = {
  rest: { scale: 1, y: 0 },
  hover: { 
    scale: 1.02, 
    y: -4,
    transition: { 
      duration: 0.18,
      ease: 'easeOut'
    }
  },
  tap: { 
    scale: 0.98 
  }
};

/**
 * Page transition variants
 * Used for route transitions
 */
export const pageVariants = {
  initial: { 
    opacity: 0, 
    scale: 0.98,
    y: 20 
  },
  enter: { 
    opacity: 1, 
    scale: 1,
    y: 0,
    transition: { 
      duration: 0.45, 
      ease: easings.smooth 
    } 
  },
  exit: { 
    opacity: 0, 
    scale: 0.98,
    transition: { duration: 0.3 } 
  }
};

/**
 * Floating label animation for inputs
 */
export const floatingLabelVariants = {
  default: { 
    y: 0, 
    scale: 1, 
    color: '#9ca3af' 
  },
  focused: { 
    y: -24, 
    scale: 0.85, 
    color: '#f15743',
    transition: { 
      duration: 0.2,
      ease: 'easeOut'
    }
  }
};

/**
 * Custom hook to detect user's motion preference
 * Returns true if user prefers reduced motion
 * @returns {boolean}
 */
export const usePrefersReducedMotion = () => {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    // Check if window exists (SSR safety)
    if (typeof window === 'undefined') return;

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    
    // Set initial value
    setPrefersReducedMotion(mediaQuery.matches);

    // Listen for changes
    const handleChange = (event) => {
      setPrefersReducedMotion(event.matches);
    };

    // Modern browsers
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    }
    // Legacy browsers
    else {
      mediaQuery.addListener(handleChange);
      return () => mediaQuery.removeListener(handleChange);
    }
  }, []);

  return prefersReducedMotion;
};

/**
 * Get motion-safe variants that respect reduced motion preference
 * @param {object} variants - Original variants object
 * @param {boolean} prefersReducedMotion - User preference
 * @returns {object} - Motion-safe variants
 */
export const getMotionSafeVariants = (variants, prefersReducedMotion) => {
  if (!prefersReducedMotion) return variants;

  // Return instant transitions for reduced motion
  const safeVariants = {};
  Object.keys(variants).forEach(key => {
    safeVariants[key] = {
      ...variants[key],
      transition: { duration: 0.01 } // Near-instant
    };
  });
  return safeVariants;
};

/**
 * Spring configuration presets
 */
export const springConfigs = {
  gentle: { damping: 20, stiffness: 100 },
  standard: { damping: 20, stiffness: 120 },
  snappy: { damping: 25, stiffness: 180 },
  bouncy: { damping: 15, stiffness: 150 },
};

/**
 * Counter animation configuration
 * Used for animating numbers (nutrition values, etc.)
 */
export const counterTransition = {
  duration: 0.7,
  ease: 'easeOut'
};

export default {
  cardVariants,
  staggerContainer,
  itemFadeUp,
  expandCollapse,
  fadeVariants,
  scaleVariants,
  hoverVariants,
  pageVariants,
  floatingLabelVariants,
  easings,
  springConfigs,
  counterTransition,
  usePrefersReducedMotion,
  getMotionSafeVariants,
};
