# CookGPT - UI Animations & Enhancements

## 🎬 Overview

This document describes all the animation and micro-interaction enhancements added to CookGPT using **Framer Motion** and **Tailwind CSS**. All animations respect user preferences via `prefers-reduced-motion`.

---

## 📦 New Dependencies

### Installation

```bash
npm install --legacy-peer-deps
```

### Added Packages

- **framer-motion** (v11.0.8) - React animation library
- **lottie-react** (v2.4.0) - Lottie animation support (optional)

---

## 🎨 Animation System

### Motion Variants (`src/utils/motionVariants.js`)

Centralized animation variants with consistent timing:

**Easing Curves:**
- `smooth`: `[0.2, 0.9, 0.2, 1]` - For fades and slides
- `spring`: `{ damping: 20, stiffness: 120 }` - For interactive elements

**Key Variants:**
- `cardVariants` - Card entrance/exit (fade + slide up)
- `staggerContainer` - Parent wrapper for staggered children
- `itemFadeUp` - Individual staggered items
- `expandCollapse` - Height animations with spring physics
- `pageVariants` - Route transitions
- `hoverVariants` - Hover interactions (scale + lift)

**Custom Hook:**
```javascript
const prefersReducedMotion = usePrefersReducedMotion();
```
Detects user's motion preference and returns boolean.

---

## ✨ Component Enhancements

### 1. Header (`src/components/Header.jsx`)

**Animations:**
- Animated gradient background (8s infinite)
- Logo entrance with bounce spring animation
- Floating chef hat icon (4s loop with rotation)
- Dark mode toggle with 180° rotation
- Text slide-in from left

**Hover States:**
- Dark mode button: scale 1.1 + rotate 15°

**Reduced Motion:**
- Disables gradient animation
- Disables floating animation
- Instant transitions

---

### 2. TogglePills (`src/components/TogglePills.jsx`)

**Animations:**
- Sliding pill background with `layoutId` (morphing effect)
- Spring transition (damping: 20, stiffness: 120)
- Hover scale: 1.05
- Tap scale: 0.95

**Implementation:**
```jsx
<motion.div layoutId="pill-background" />
```

---

### 3. IngredientInput (`src/components/IngredientInput.jsx`)

**Animations:**
- Focus glow effect (gradient blur overlay)
- Animated border color transition (180ms)
- Character counter fade-in
- Error/helper text swap with AnimatePresence

**Focus States:**
- Glow appears with scale animation
- Border color animates to primary
- Shadow transitions to `shadow-glow`

---

### 4. IngredientRow (`src/components/IngredientRow.jsx`)

**Animations:**
- Expand/collapse with height animation + spring
- Caret icon rotates 180° on expand
- Hover: scale 1.02 + background tint
- Staggered nutrition values (0.05s delay each)

**Interaction:**
- Click/keyboard to toggle
- Smooth height: 0 → auto → 0

---

### 5. NutritionTable (`src/components/NutritionTable.jsx`)

**Animations:**
- **Animated Counters**: Numbers count from 0 → value (700ms)
- Staggered card entrance (0.1s * index)
- Icon bounce on appear
- Hover: scale 1.05 + lift -4px + shadow

**Counter Implementation:**
```javascript
useEffect(() => {
  animate(0, value, {
    duration: 0.7,
    onUpdate: (latest) => setDisplayValue(latest)
  });
}, [value]);
```

**Visual Polish:**
- Gradient backgrounds per macro type
- Border highlight on hover

---

### 6. LoadingSkeleton (`src/components/LoadingSkeleton.jsx`)

**Animations:**
- CSS shimmer gradient (2s infinite)
- Staggered skeleton appearance
- Optimized with CSS animations (not JS)

**Shimmer Implementation:**
```css
@keyframes shimmer {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}
```

**Performance:**
- Uses `will-change` sparingly
- CSS-based for 60fps
- Respects reduced motion

---

### 7. RecipeCard (`src/components/RecipeCard.jsx`)

**Animations:**
- Staggered container with 0.08s delay per child
- Title gradient text with fade-up
- Step numbers with hover rotate + scale
- Alternative chips with scale-in animation

**Hover Effects:**
- Cards lift -4px with shadow
- Step numbers: scale 1.1 + rotate 5°
- Alternative chips: scale 1.05 + lift -2px

---

## 🎯 Tailwind Enhancements

### New Utilities (`tailwind.config.js`)

**Colors:**
```javascript
accent: {
  500: '#06b6d4', // Cyan accent
  // ... full palette
}
```

**Shadows:**
```javascript
'glow': '0 0 20px rgba(241, 87, 67, 0.15)',
'float': '0 10px 30px rgba(10, 10, 10, 0.06)',
```

**Durations:**
```javascript
'120': '120ms',
'180': '180ms',
```

**Animations:**
```javascript
'shimmer': 'shimmer 2s infinite',
'float': 'float 6s ease-in-out infinite',
'gradient': 'gradient 8s ease infinite',
```

---

## ⚡ Performance Optimization

### Best Practices Applied:

1. **CSS Animations** for repeated effects (shimmer, gradients)
2. **Code Splitting** ready for Lottie (dynamic import)
3. **Will-change** used sparingly
4. **Spring Physics** for natural feel
5. **Stagger Delays** kept minimal (< 100ms)

### Bundle Impact:
- Framer Motion: ~25KB gzipped
- Lottie (optional): ~30KB gzipped
- Total added: ~55KB

---

## ♿ Accessibility

### Reduced Motion Support:

**Detection:**
```javascript
const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
```

**Behavior:**
- Disables all non-essential animations
- Uses instant transitions (0.01s)
- Maintains hover/focus states
- Preserves accessibility features

**Testing:**
```bash
# Enable in browser DevTools
# Firefox: about:config -> ui.prefersReducedMotion -> 1
# Chrome: DevTools -> Rendering -> Emulate CSS prefers-reduced-motion
```

---

## 🔧 Configuration

### Toggle Mock Mode

`src/services/api.js`:
```javascript
export const MOCK_MODE = true; // false for real backend
```

### Adjust Animation Speed

`src/utils/motionVariants.js`:
```javascript
// Make all animations faster
export const cardVariants = {
  enter: {
    transition: { duration: 0.2 } // was 0.45
  }
};
```

### Disable Specific Animations

```javascript
// In any component
const animations = prefersReducedMotion ? {} : {
  whileHover: { scale: 1.05 }
};
```

---

## 🎨 Animation Tokens

### Durations
- **Micro (hover)**: 120-180ms
- **Enter/exit**: 350-600ms
- **Expand/collapse**: 300-500ms (spring)
- **Counters**: 700ms

### Easing
- **Interactive**: Spring (damping: 20, stiffness: 120)
- **Fades**: cubic-bezier(0.2, 0.9, 0.2, 1)

### Transforms
- **Hover lift**: `translateY(-4px)`
- **Hover scale**: `scale(1.02-1.05)`
- **Tap scale**: `scale(0.95-0.98)`

---

## 🚀 Usage Examples

### Adding Animation to New Component

```jsx
import { motion } from 'framer-motion';
import { itemFadeUp, usePrefersReducedMotion } from '../utils/motionVariants';

const MyComponent = () => {
  const prefersReducedMotion = usePrefersReducedMotion();
  
  return (
    <motion.div
      variants={itemFadeUp}
      initial="hidden"
      animate="enter"
      whileHover={prefersReducedMotion ? {} : { scale: 1.05 }}
    >
      Content
    </motion.div>
  );
};
```

### Staggered List

```jsx
<motion.div variants={staggerContainer} initial="hidden" animate="enter">
  {items.map((item, i) => (
    <motion.div key={i} variants={itemFadeUp}>
      {item}
    </motion.div>
  ))}
</motion.div>
```

---

## 📊 Animation Performance Metrics

**Target Performance:**
- 60 FPS on modern devices
- 30 FPS minimum on older devices
- < 100ms interaction response time

**Monitoring:**
```javascript
// In DevTools Performance tab
// Look for "Animation Frame Fired" events
// Should be ~16ms apart (60fps)
```

---

## 🐛 Troubleshooting

### Animations Not Working

1. **Check imports:**
   ```javascript
   import { motion } from 'framer-motion';
   ```

2. **Verify installation:**
   ```bash
   npm list framer-motion
   ```

3. **Clear cache:**
   ```bash
   rm -rf node_modules .next
   npm install --legacy-peer-deps
   ```

### Performance Issues

1. **Reduce stagger delays**
2. **Disable non-critical animations**
3. **Use CSS animations for repeated effects**
4. **Check browser DevTools Performance tab**

---

## 📚 Resources

- [Framer Motion Docs](https://www.framer.com/motion/)
- [Tailwind Animation Docs](https://tailwindcss.com/docs/animation)
- [Web Animations API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Animations_API)
- [Reduced Motion Guide](https://web.dev/prefers-reduced-motion/)

---

## 🎉 Summary

All animations are:
✅ **Performant** - 60fps, optimized
✅ **Accessible** - Respects user preferences
✅ **Consistent** - Unified timing and easing
✅ **Delightful** - Subtle and meaningful
✅ **Maintainable** - Centralized variants

**Ready to enhance user experience!** 🚀✨
