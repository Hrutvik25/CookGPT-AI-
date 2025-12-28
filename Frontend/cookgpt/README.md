# CookGPT - AI Recipe Generator + Nutrition Calculator

[![React](https://img.shields.io/badge/React-19.2.0-blue.svg)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-7.2.4-646CFF.svg)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.1-38B2AC.svg)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer%20Motion-11.0.8-FF0055.svg)](https://www.framer.com/motion/)

> **🎬 NEW:** Enhanced with rich animations and micro-interactions! See [ANIMATIONS.md](./ANIMATIONS.md) for details.

A modern, beautiful frontend for an AI-powered recipe generator with nutrition calculation. Built with React, Vite, Tailwind CSS, and **Framer Motion animations**.

## ✨ Features

- 🤖 **AI Recipe Generation**: Generate complete recipes from ingredients
- 📊 **Nutrition Calculator**: Detailed macro breakdown (calories, protein, carbs, fat)
- 🥗 **Diet Preferences**: Support for vegan, vegetarian, gluten-free, and more
- 🔄 **Smart Alternatives**: Vegan substitutes and healthier swaps
- 📱 **Responsive Design**: Mobile-first, works beautifully on all devices
- 🌙 **Dark Mode**: Eye-friendly dark theme with system preference detection
- 🖨️ **Print Support**: Print-friendly recipe layout
- 📄 **Export to Markdown**: Download recipes as markdown files
- ♿ **Accessible**: WCAG compliant with keyboard navigation
- 🎨 **Beautiful UI**: Modern design with smooth animations

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm/yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The app will open at `http://localhost:5173`

### Build for Production

```bash
npm run build
npm run preview
```

## 🎮 Usage

### Mock Mode (Default)

By default, the app runs in **mock mode** with realistic demo data. No backend required!

1. Enter ingredients (one per line)
2. Select servings and diet preference
3. Click "Generate Recipe"
4. View recipe with nutrition info
5. Print or export as needed

### Connecting to Real Backend

To connect to your backend API:

1. Open `src/services/api.js`
2. Set `MOCK_MODE = false`
3. Update `API_BASE_URL` to your backend URL:

```javascript
export const MOCK_MODE = false;
const API_BASE_URL = 'https://your-api.com/api';
```

#### Expected API Contract

**Endpoint**: `POST /api/generate`

**Request Body**:
```json
{
  "ingredients": "200g chicken\n1 tbsp olive oil\n1 onion",
  "servings": 2,
  "diet": "none",
  "showNutritionOnly": false,
  "showAlternatives": true
}
```

**Response Format**:
```json
{
  "title": "Recipe Name",
  "servings": 2,
  "cookTime": "25 minutes",
  "ingredients": [
    { "name": "chicken breast", "qty": "200g", "notes": "" }
  ],
  "steps": [
    "Step 1 instructions",
    "Step 2 instructions"
  ],
  "nutrition": {
    "total": {
      "calories": 740,
      "protein_g": 68,
      "carbs_g": 12,
      "fat_g": 42
    },
    "perServing": {
      "calories": 370,
      "protein_g": 34,
      "carbs_g": 6,
      "fat_g": 21
    },
    "perIngredient": [
      {
        "name": "chicken breast",
        "calories": 440,
        "protein_g": 62,
        "carbs_g": 0,
        "fat_g": 18
      }
    ]
  },
  "alternatives": {
    "vegan": ["use tofu instead of chicken"],
    "healthier": ["use less oil"]
  }
}
```

## 📁 Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── Header.jsx       # App header with dark mode toggle
│   ├── IngredientInput.jsx
│   ├── IngredientRow.jsx
│   ├── RecipeCard.jsx   # Main recipe display
│   ├── NutritionTable.jsx
│   ├── LoadingSkeleton.jsx
│   ├── ErrorAlert.jsx
│   └── TogglePills.jsx
├── pages/               # Page components
│   ├── Home.jsx        # Main page with form
│   └── RecipeDetail.jsx # Recipe detail view
├── services/            # API and data services
│   ├── api.js          # Axios wrapper + mock mode
│   └── mocks.js        # Mock recipe data
├── utils/               # Utility functions
│   └── formatters.js   # Number/text formatting
├── App.jsx              # Root component with routing
├── main.jsx             # Entry point
└── index.css            # Tailwind + custom styles
```

## 🎨 Customization

### Tailwind Theme

Edit `tailwind.config.js` to customize colors, fonts, and more:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        500: '#f15743', // Change primary color
        // ...
      },
    },
  },
}
```

### Mock Data

Add or modify mock recipes in `src/services/mocks.js`:

```javascript
export const MOCK_RECIPES = {
  yourRecipe: {
    title: "Your Recipe",
    ingredients: [...],
    // ...
  },
};
```

### Icons

The app uses [Lucide React](https://lucide.dev/icons) for icons. To add new icons:

```javascript
import { IconName } from 'lucide-react';

<IconName className="w-5 h-5" />
```

## 🔧 Development Scripts

```bash
npm run dev      # Start dev server with hot reload
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

## 🌟 Key Technologies

- **React 19** - UI library with hooks
- **Vite** - Lightning-fast build tool
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Lucide React** - Beautiful icon set

## 📱 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## ♿ Accessibility Features

- Semantic HTML5 elements
- ARIA labels and roles
- Keyboard navigation support
- Focus states on all interactive elements
- Screen reader friendly
- High contrast dark mode

## 🐛 Troubleshooting

### Port already in use

```bash
# Vite will automatically use next available port
# Or specify a port:
npm run dev -- --port 3000
```

### Dark mode not working

Clear localStorage and refresh:
```javascript
localStorage.removeItem('darkMode');
```

### Tailwind styles not loading

Make sure you've installed dependencies:
```bash
npm install
```

## 📄 License

MIT License - feel free to use this project for learning or production!

## 👨‍💻 Author

Built with ❤️ by Hrutvik Sudarshan Wayase

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 🙏 Acknowledgments

- React team for an amazing library
- Tailwind CSS for the utility-first approach
- Vite for blazing-fast development
- Lucide for beautiful icons

---

**Ready to cook something amazing?** 🍳✨
