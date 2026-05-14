/**
 * Database Configuration
 * MongoDB Atlas connection setup
 */

import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    // MongoDB Atlas connection string
    const conn = await mongoose.connect(process.env.MONGODB_URI);

    console.log(`MongoDB Connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error('Database connection error:', error.message);
    // Don't exit the process, continue without database
    console.log('Continuing without database connection...');
    return null;
  }
};

// Recipe Schema
const recipeSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  ingredients: [{
    name: { type: String, required: true },
    qty: { type: String, required: true },
    notes: { type: String, default: '' }
  }],
  steps: [{
    type: String,
    required: true
  }],
  alternatives: {
    vegan: [{ type: String }],
    healthier: [{ type: String }]
  },
  nutrition: {
    total: {
      calories: { type: Number, default: 0 },
      protein_g: { type: Number, default: 0 },
      carbs_g: { type: Number, default: 0 },
      fat_g: { type: Number, default: 0 }
    },
    perServing: {
      calories: { type: Number, default: 0 },
      protein_g: { type: Number, default: 0 },
      carbs_g: { type: Number, default: 0 },
      fat_g: { type: Number, default: 0 }
    },
    perIngredient: [{
      name: String,
      calories: Number,
      protein_g: Number,
      carbs_g: Number,
      fat_g: Number
    }]
  },
  servings: {
    type: Number,
    required: true,
    default: 2
  },
  diet: {
    type: String,
    enum: ['none', 'vegetarian', 'vegan', 'gluten-free', 'dairy-free'],
    default: 'none'
  },
  ingredientsInput: {
    type: String,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Create indexes for better performance
recipeSchema.index({ title: 1 });
recipeSchema.index({ createdAt: -1 });
recipeSchema.index({ diet: 1 });

export const Recipe = mongoose.model('Recipe', recipeSchema);
export default connectDB;