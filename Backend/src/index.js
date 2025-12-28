/**
 * Main Server File
 * Express.js server for CookGPT backend
 */

import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { generateRecipe } from './services/openaiService.js';
import { calculateNutrition, calculatePerServing } from './services/nutritionService.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';

// Load environment variables
dotenv.config();

// Create Express app
const app = express();
const PORT = process.env.PORT || 4000;

// CORS configuration
const allowedOrigins = process.env.ALLOWED_ORIGINS 
  ? process.env.ALLOWED_ORIGINS.split(',').map(origin => origin.trim())
  : ['http://localhost:5173', 'http://localhost:5174', 'http://localhost:5175'];

const corsOptions = {
  origin: (origin, callback) => {
    // Allow requests with no origin (like mobile apps or curl)
    if (!origin) return callback(null, true);
    
    if (allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
};

// Middleware
app.use(cors(corsOptions));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Routes

/**
 * Health check endpoint
 */
app.get('/', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    envMock: process.env.MOCK_MODE === 'true',
    nodeVersion: process.version,
  });
});

/**
 * Recipe generation endpoint
 * POST /api/generate
 * 
 * Request body:
 * {
 *   "ingredients": "200g chicken, 1 tbsp olive oil, 1 onion",
 *   "servings": 2,
 *   "diet": "no_pref"
 * }
 */
app.post('/api/generate', async (req, res, next) => {
  try {
    const { ingredients, servings = 2, diet = 'none' } = req.body;

    // Validate input
    if (!ingredients || typeof ingredients !== 'string' || ingredients.trim().length === 0) {
      return res.status(400).json({
        error: {
          message: 'Ingredients are required and must be a non-empty string',
          status: 400,
        },
      });
    }

    console.log('[API] Generating recipe for:', { ingredients, servings, diet });

    // Generate recipe using OpenAI or mock
    const recipe = await generateRecipe(ingredients, servings, diet);

    // Calculate nutrition data
    let nutrition = {
      total: { calories: 0, protein_g: 0, carbs_g: 0, fat_g: 0 },
      perServing: { calories: 0, protein_g: 0, carbs_g: 0, fat_g: 0 },
      perIngredient: [],
    };

    try {
      if (recipe.ingredients && recipe.ingredients.length > 0) {
        const nutritionData = await calculateNutrition(recipe.ingredients);
        const perServing = calculatePerServing(nutritionData.total, servings);
        
        nutrition = {
          total: nutritionData.total,
          perServing,
          perIngredient: nutritionData.perIngredient,
        };
      }
    } catch (nutritionError) {
      console.warn('[API] Nutrition calculation failed:', nutritionError.message);
      // Continue with recipe even if nutrition fails
    }

    // Combine recipe and nutrition data
    const response = {
      ...recipe,
      servings: parseInt(servings),
      nutrition,
    };

    console.log('[API] Recipe generated successfully:', response.title);
    res.json(response);
  } catch (error) {
    console.error('[API] Recipe generation error:', error);
    next(error);
  }
});

// 404 handler
app.use(notFoundHandler);

// Error handler
app.use(errorHandler);

// Start server
const server = app.listen(PORT, () => {
  console.log(`🚀 CookGPT Backend Server running on port ${PORT}`);
  console.log(`📡 Health check: http://localhost:${PORT}/`);
  console.log(`📝 API endpoint: http://localhost:${PORT}/api/generate`);
  console.log(`🔧 Mock mode: ${process.env.MOCK_MODE === 'true' ? 'ENABLED' : 'DISABLED'}`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down gracefully');
  server.close(() => {
    console.log('Process terminated');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  console.log('SIGINT received, shutting down gracefully');
  server.close(() => {
    console.log('Process terminated');
    process.exit(0);
  });
});

export default app;
