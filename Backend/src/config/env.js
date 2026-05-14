/**
 * Environment Configuration and Validation
 * Validates all required environment variables on startup
 */

import Joi from 'joi';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

// Define environment schema
const envSchema = Joi.object({
  // Server Configuration
  NODE_ENV: Joi.string()
    .valid('development', 'production', 'test')
    .default('development'),
  PORT: Joi.number()
    .default(4000),
  
  // Database
  MONGODB_URI: Joi.string()
    .uri()
    .required()
    .messages({
      'any.required': 'MONGODB_URI is required',
      'string.uri': 'MONGODB_URI must be a valid URI'
    }),
  
  // AI Service
  GROQ_API_KEY: Joi.string()
    .required()
    .messages({
      'any.required': 'GROQ_API_KEY is required'
    }),
  GROQ_MODEL: Joi.string()
    .default('gemma-7b-it'),
  GROQ_TIMEOUT: Joi.number()
    .default(30000),
  
  // Security
  CORS_ORIGINS: Joi.string()
    .required()
    .messages({
      'any.required': 'CORS_ORIGINS is required'
    }),
  
  // Rate Limiting
  RATE_LIMIT_WINDOW_MS: Joi.number()
    .default(900000), // 15 minutes
  RATE_LIMIT_MAX_REQUESTS: Joi.number()
    .default(10),
  RATE_LIMIT_MAX_REQUESTS_RETRIEVAL: Joi.number()
    .default(100),
  
  // Cache
  CACHE_TTL_RECIPES: Joi.number()
    .default(3600), // 1 hour
  CACHE_TTL_NUTRITION: Joi.number()
    .default(86400), // 24 hours
  CACHE_MAX_KEYS: Joi.number()
    .default(1000),
  
  // Logging
  LOG_LEVEL: Joi.string()
    .valid('error', 'warn', 'info', 'debug')
    .default('info'),
}).unknown(); // Allow other env vars

/**
 * Validate environment variables
 * @throws {Error} If validation fails
 */
export function validateEnv() {
  const { error, value } = envSchema.validate(process.env, {
    abortEarly: false,
    stripUnknown: true
  });

  if (error) {
    const errors = error.details.map(detail => detail.message).join('\n');
    throw new Error(`Environment validation failed:\n${errors}`);
  }

  return value;
}

/**
 * Get validated environment configuration
 */
export function getConfig() {
  const config = validateEnv();
  
  return {
    env: config.NODE_ENV,
    port: config.PORT,
    database: {
      uri: config.MONGODB_URI
    },
    groq: {
      apiKey: config.GROQ_API_KEY,
      model: config.GROQ_MODEL,
      timeout: config.GROQ_TIMEOUT
    },
    cors: {
      origins: config.CORS_ORIGINS.split(',').map(origin => origin.trim())
    },
    rateLimit: {
      windowMs: config.RATE_LIMIT_WINDOW_MS,
      maxRequests: config.RATE_LIMIT_MAX_REQUESTS,
      maxRequestsRetrieval: config.RATE_LIMIT_MAX_REQUESTS_RETRIEVAL
    },
    cache: {
      ttlRecipes: config.CACHE_TTL_RECIPES,
      ttlNutrition: config.CACHE_TTL_NUTRITION,
      maxKeys: config.CACHE_MAX_KEYS
    },
    logging: {
      level: config.LOG_LEVEL
    }
  };
}

export default {
  validateEnv,
  getConfig
};
