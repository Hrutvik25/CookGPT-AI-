/**
 * Main Server File
 * Express.js server for CookGPT backend
 */

import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { generateRecipe } from './services/aiService.js';
import { calculateNutrition, calculatePerServing } from './services/nutritionService.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import connectDB, { Recipe } from './config/database.js';

// Load environment variables
dotenv.config();

// Connect to MongoDB
let dbConnection = null;
connectDB().then(conn => {
  dbConnection = conn;
});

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
    
    // Save to database if available
    if (dbConnection) {
      try {
        const recipeRecord = new Recipe({
          title: response.title,
          ingredients: response.ingredients,
          steps: response.steps,
          alternatives: response.alternatives,
          nutrition: response.nutrition,
          servings: parseInt(servings),
          diet: diet,
          ingredientsInput: ingredients
        });
        
        await recipeRecord.save();
        console.log('[API] Recipe saved to database');
      } catch (dbError) {
        console.warn('[API] Failed to save recipe to database:', dbError.message);
      }
    } else {
      console.log('[API] Database not available, skipping save');
    }
    
    res.json(response);
  } catch (error) {
    console.error('[API] Recipe generation error:', error);
    next(error);
  }
});

/**
 * Get saved recipes
 * GET /api/recipes
 */
app.get('/api/recipes', async (req, res, next) => {
  if (!dbConnection) {
    return res.status(503).json({
      error: {
        message: 'Database service unavailable',
        status: 503
      }
    });
  }
  
  try {
    const { limit = 20, diet, search } = req.query;
    
    let query = {};
    
    if (diet && diet !== 'none') {
      query.diet = diet;
    }
    
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { ingredientsInput: { $regex: search, $options: 'i' } }
      ];
    }
    
    const recipes = await Recipe.find(query)
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .select('-__v');
    
    res.json({
      recipes,
      count: recipes.length
    });
  } catch (error) {
    console.error('[API] Error fetching recipes:', error);
    next(error);
  }
});

/**
 * Get single recipe by ID
 * GET /api/recipes/:id
 */
app.get('/api/recipes/:id', async (req, res, next) => {
  if (!dbConnection) {
    return res.status(503).json({
      error: {
        message: 'Database service unavailable',
        status: 503
      }
    });
  }
  
  try {
    const recipe = await Recipe.findById(req.params.id).select('-__v');
    
    if (!recipe) {
      return res.status(404).json({
        error: {
          message: 'Recipe not found',
          status: 404
        }
      });
    }
    
    res.json(recipe);
  } catch (error) {
    console.error('[API] Error fetching recipe:', error);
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
