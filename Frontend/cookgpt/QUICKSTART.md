# CookGPT - Quick Start Guide

## 🚀 Get Started in 3 Steps

### 1. Install Dependencies
```bash
npm install --legacy-peer-deps
```

### 2. Start Development Server
```bash
npm run dev
```

The app will open at `http://localhost:5173` (or next available port)

### 3. Try It Out!

1. Enter ingredients like:
   ```
   200g chicken
   1 tbsp olive oil
   1 onion
   2 cloves garlic
   ```

2. Select servings (e.g., 2)

3. Choose diet preference (optional)

4. Click **Generate Recipe**

5. View your AI-generated recipe with:
   - Complete ingredient list
   - Step-by-step instructions
   - Detailed nutrition information
   - Vegan alternatives
   - Healthier swaps

## 🎯 Key Features to Try

### Dark Mode
Click the moon/sun icon in the header to toggle dark mode.

### Expand Ingredient Nutrition
Click on any ingredient to see its detailed nutrition breakdown.

### Export & Print
- **Print**: Click the Print button for a clean print layout
- **Export Markdown**: Download the recipe as a .md file

### Diet Preferences
Try different diet options:
- No preference (default)
- Vegetarian
- Vegan
- Gluten-free
- Dairy-free

## 🔧 Configuration

### Mock Mode (Default)
The app runs in mock mode by default with realistic sample data. Perfect for demos!

### Connect to Real Backend
1. Open `src/services/api.js`
2. Change:
   ```javascript
   export const MOCK_MODE = false;
   const API_BASE_URL = 'https://your-backend-url.com/api';
   ```

## 📱 Mobile Testing

The app is fully responsive. Try it on:
- Mobile browsers (iOS Safari, Chrome)
- Tablets
- Desktop (all modern browsers)

## 🎨 Customization

### Colors
Edit `tailwind.config.js` to change the primary color:
```javascript
colors: {
  primary: {
    500: '#f15743', // Your color here
  },
}
```

### Mock Recipes
Add your own in `src/services/mocks.js`

## ❓ Troubleshooting

### Port Already in Use
Vite will automatically use the next available port (e.g., 5174)

### Dependencies Issue
Use `--legacy-peer-deps` flag:
```bash
npm install --legacy-peer-deps
```

### Tailwind Not Working
Restart the dev server:
```bash
npm run dev
```

## 🎉 You're Ready!

Open the preview browser and start generating delicious recipes!

---

For detailed documentation, see [README.md](./README.md)
