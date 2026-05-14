# Production Upgrade - Design Document

## 1. Architecture Overview

### System Architecture
```
┌─────────────────────────────────────────────────────────────┐
│                     Frontend (React + Vite)                  │
│  - Environment-based API URL                                 │
│  - Error Boundaries                                          │
│  - Loading states                                            │
└──────────────────┬──────────────────────────────────────────┘
                   │ HTTPS/REST
                   │ Rate Limited
┌──────────────────▼──────────────────────────────────────────┐
│                Backend (Node.js + Express)                   │
│  ┌────────────────────────────────────────────────────────┐ │
│  │ Middleware Layer                                       │ │
│  │ - Helmet (security headers)                            │ │
│  │ - CORS (configurable origins)                          │ │
│  │ - Rate Limiter (express-rate-limit)                    │ │
│  │ - Request Validator (express-validator)                │ │
│  │ - Logger (winston)                                     │ │
│  │ - Error Handler (centralized)                          │ │
│  └────────────────────────────────────────────────────────┘ │
│  ┌────────────────────────────────────────────────────────┐ │
│  │ Service Layer                                          │ │
│  │ - AI Service (Groq integration)                        │ │
│  │ - Cache Service (node-cache)                           │ │
│  │ - Database Service (mongoose)                          │ │
│  └────────────────────────────────────────────────────────┘ │
└──────────────────┬──────────────┬──────────────────────────┘
                   │              │
        ┌──────────▼────┐   ┌─────▼──────┐
        │  Groq AI API  │   │  MongoDB   │
        │  (Real-time)  │   │  (Cached)  │
        └───────────────┘   └────────────┘
```

---

## 2. Environment Configuration Design

### Environment Variables Structure

**Backend (.env)**:
```env
# Server Configuration
NODE_ENV=production
PORT=4000
LOG_LEVEL=info

# Database
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/dbname

# AI Service
GROQ_API_KEY=gsk_xxxxxxxxxxxxx
GROQ_MODEL=gemma-7b-it
GROQ_TIMEOUT=30000

# Security
CORS_ORIGINS=https://app.example.com,https://www.example.com
JWT_SECRET=your-secret-key-here
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=10

# Cache
CACHE_TTL_RECIPES=3600
CACHE_TTL_NUTRITION=86400
CACHE_MAX_KEYS=1000

# Monitoring
SENTRY_DSN=https://xxx@sentry.io/xxx
```

**Frontend (.env.production)**:
```env
VITE_API_BASE_URL=https://api.example.com
VITE_APP_NAME=CookGPT
VITE_ENABLE_ANALYTICS=true
```

### Validation Schema (using Joi)
```javascript
const envSchema = Joi.object({
  NODE_ENV: Joi.string().valid('development', 'production', 'test').required(),
  PORT: Joi.number().default(4000),
  MONGODB_URI: Joi.string().uri().required(),
  GROQ_API_KEY: Joi.string().required(),
  GROQ_MODEL: Joi.string().default('gemma-7b-it'),
  CORS_ORIGINS: Joi.string().required(),
  LOG_LEVEL: Joi.string().valid('error', 'warn', 'info', 'debug').default('info'),
}).unknown();
```

---

## 3. AI Recipe Generation Design

### Prompt Engineering Strategy

**Structured Prompt Template**:
```javascript
const RECIPE_PROMPT = `You are a professional chef and recipe creator. Generate a complete recipe based on the following ingredients.

INGREDIENTS: {ingredients}
SERVINGS: {servings}
DIETARY PREFERENCE: {diet}

Return ONLY a valid JSON object with this EXACT structure (no markdown, no explanations):
{
  "name": "Recipe name",
  "description": "Brief description",
  "ingredients": [
    {"item": "ingredient name", "amount": "quantity", "unit": "measurement"}
  ],
  "instructions": [
    "Step 1 instruction",
    "Step 2 instruction"
  ],
  "prepTime": "15 minutes",
  "cookTime": "30 minutes",
  "totalTime": "45 minutes",
  "difficulty": "easy|medium|hard",
  "servings": {servings},
  "cuisine": "cuisine type",
  "tags": ["tag1", "tag2"],
  "tips": [
    "Cooking tip 1",
    "Cooking tip 2"
  ],
  "nutrition": {
    "calories": 450,
    "protein": "25g",
    "carbs": "40g",
    "fat": "15g",
    "fiber": "5g"
  }
}

IMPORTANT: Return ONLY the JSON object. No additional text.`;
```

### AI Service Architecture
```javascript
class AIService {
  constructor() {
    this.groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
    this.cache = new NodeCache({ stdTTL: 3600 });
  }

  async generateRecipe(ingredients, servings, diet) {
    // 1. Check cache
    const cacheKey = this.getCacheKey(ingredients, servings, diet);
    const cached = this.cache.get(cacheKey);
    if (cached) return cached;

    // 2. Call Groq AI
    const response = await this.callGroqAPI(ingredients, servings, diet);
    
    // 3. Validate response
    const validated = this.validateRecipe(response);
    
    // 4. Cache result
    this.cache.set(cacheKey, validated);
    
    return validated;
  }
}
```

### Response Validation
```javascript
const recipeSchema = Joi.object({
  name: Joi.string().required().min(3).max(200),
  description: Joi.string().required().max(500),
  ingredients: Joi.array().items(
    Joi.object({
      item: Joi.string().required(),
      amount: Joi.string().required(),
      unit: Joi.string().required()
    })
  ).min(1).required(),
  instructions: Joi.array().items(Joi.string()).min(1).required(),
  prepTime: Joi.string().required(),
  cookTime: Joi.string().required(),
  totalTime: Joi.string().required(),
  difficulty: Joi.string().valid('easy', 'medium', 'hard').required(),
  servings: Joi.number().integer().min(1).max(20).required(),
  cuisine: Joi.string().required(),
  tags: Joi.array().items(Joi.string()),
  tips: Joi.array().items(Joi.string()),
  nutrition: Joi.object({
    calories: Joi.number(),
    protein: Joi.string(),
    carbs: Joi.string(),
    fat: Joi.string(),
    fiber: Joi.string()
  })
});
```

---

## 4. Error Handling Design

### Error Types & Codes

```javascript
const ErrorCodes = {
  // Client Errors (4xx)
  VALIDATION_ERROR: { code: 'VALIDATION_ERROR', status: 400 },
  UNAUTHORIZED: { code: 'UNAUTHORIZED', status: 401 },
  FORBIDDEN: { code: 'FORBIDDEN', status: 403 },
  NOT_FOUND: { code: 'NOT_FOUND', status: 404 },
  RATE_LIMIT_EXCEEDED: { code: 'RATE_LIMIT_EXCEEDED', status: 429 },
  
  // Server Errors (5xx)
  INTERNAL_ERROR: { code: 'INTERNAL_ERROR', status: 500 },
  AI_SERVICE_ERROR: { code: 'AI_SERVICE_ERROR', status: 503 },
  DATABASE_ERROR: { code: 'DATABASE_ERROR', status: 503 },
  EXTERNAL_API_ERROR: { code: 'EXTERNAL_API_ERROR', status: 503 }
};
```

### Custom Error Classes
```javascript
class AppError extends Error {
  constructor(message, code, status, details = null) {
    super(message);
    this.code = code;
    this.status = status;
    this.details = details;
    this.isOperational = true;
  }
}

class AIServiceError extends AppError {
  constructor(message, details) {
    super(message, 'AI_SERVICE_ERROR', 503, details);
  }
}

class ValidationError extends AppError {
  constructor(message, details) {
    super(message, 'VALIDATION_ERROR', 400, details);
  }
}
```

### Error Response Format
```javascript
// Success Response
{
  "success": true,
  "data": { /* recipe data */ },
  "meta": {
    "timestamp": "2024-01-01T00:00:00.000Z",
    "requestId": "uuid",
    "cached": false
  }
}

// Error Response
{
  "success": false,
  "error": {
    "code": "AI_SERVICE_ERROR",
    "message": "Failed to generate recipe",
    "details": "Groq API timeout after 30s",
    "timestamp": "2024-01-01T00:00:00.000Z",
    "requestId": "uuid"
  }
}
```

### Frontend Error Boundary
```javascript
class ErrorBoundary extends React.Component {
  state = { hasError: false, error: null };

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    logger.error('React Error Boundary', { error, errorInfo });
  }

  render() {
    if (this.state.hasError) {
      return <ErrorFallback error={this.state.error} />;
    }
    return this.props.children;
  }
}
```

---

## 5. Security Design

### Input Validation Middleware

```javascript
const validateRecipeRequest = [
  body('ingredients')
    .trim()
    .notEmpty().withMessage('Ingredients required')
    .isLength({ min: 5, max: 2000 })
    .customSanitizer(value => validator.escape(value)),
  
  body('servings')
    .optional()
    .isInt({ min: 1, max: 20 })
    .toInt(),
  
  body('diet')
    .optional()
    .isIn(['none', 'vegetarian', 'vegan', 'gluten-free', 'dairy-free'])
];
```

### Rate Limiting Strategy
```javascript
// Recipe generation (expensive)
const recipeGenerationLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10, // 10 requests per window
  message: {
    error: {
      code: 'RATE_LIMIT_EXCEEDED',
      message: 'Too many recipe requests. Please try again later.'
    }
  },
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res) => {
    logger.warn('Rate limit exceeded', { ip: req.ip, path: req.path });
    res.status(429).json({
      error: {
        code: 'RATE_LIMIT_EXCEEDED',
        message: 'Too many requests. Please try again later.',
        retryAfter: res.getHeader('Retry-After')
      }
    });
  }
});

// Recipe retrieval (cheap)
const recipeRetrievalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
});
```

### Security Headers (Helmet)
```javascript
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", "data:", "https:"],
    },
  },
  hsts: {
    maxAge: 31536000,
    includeSubDomains: true,
    preload: true
  }
}));
```

---

## 6. Caching Strategy Design

### Cache Architecture
```javascript
class CacheService {
  constructor() {
    this.recipeCache = new NodeCache({
      stdTTL: parseInt(process.env.CACHE_TTL_RECIPES) || 3600,
      checkperiod: 600,
      maxKeys: parseInt(process.env.CACHE_MAX_KEYS) || 1000
    });
  }

  getCacheKey(ingredients, servings, diet) {
    const normalized = ingredients.toLowerCase().trim().replace(/\s+/g, ' ');
    return crypto
      .createHash('md5')
      .update(`${normalized}_${servings}_${diet}`)
      .digest('hex');
  }

  async get(key) {
    const value = this.recipeCache.get(key);
    if (value) {
      logger.debug('Cache hit', { key });
      return value;
    }
    logger.debug('Cache miss', { key });
    return null;
  }

  set(key, value) {
    this.recipeCache.set(key, value);
    logger.debug('Cache set', { key });
  }
}
```

---

## 7. Logging & Monitoring Design

### Winston Logger Configuration

```javascript
const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.errors({ stack: true }),
    winston.format.json()
  ),
  defaultMeta: { service: 'cookgpt-api' },
  transports: [
    new winston.transports.File({ 
      filename: 'logs/error.log', 
      level: 'error',
      maxsize: 5242880, // 5MB
      maxFiles: 5
    }),
    new winston.transports.File({ 
      filename: 'logs/combined.log',
      maxsize: 5242880,
      maxFiles: 5
    })
  ]
});

// Console in development
if (process.env.NODE_ENV !== 'production') {
  logger.add(new winston.transports.Console({
    format: winston.format.combine(
      winston.format.colorize(),
      winston.format.simple()
    )
  }));
}
```

### Request Logging Middleware
```javascript
app.use((req, res, next) => {
  const start = Date.now();
  const requestId = uuidv4();
  req.requestId = requestId;

  res.on('finish', () => {
    const duration = Date.now() - start;
    logger.info('Request completed', {
      requestId,
      method: req.method,
      path: req.path,
      status: res.statusCode,
      duration,
      ip: req.ip,
      userAgent: req.get('user-agent')
    });
  });

  next();
});
```

### Metrics Endpoint
```javascript
let metrics = {
  requests: { total: 0, success: 0, error: 0 },
  recipes: { generated: 0, cached: 0, failed: 0 },
  cache: { hits: 0, misses: 0 },
  ai: { calls: 0, failures: 0, avgDuration: 0 }
};

app.get('/api/metrics', (req, res) => {
  res.json({
    ...metrics,
    uptime: process.uptime(),
    memory: process.memoryUsage(),
    timestamp: new Date().toISOString()
  });
});
```

---

## 8. Database Design

### Optimized Recipe Schema
```javascript
const recipeSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, index: true },
  description: { type: String, required: true },
  ingredients: [{
    item: { type: String, required: true },
    amount: { type: String, required: true },
    unit: { type: String, required: true }
  }],
  instructions: [{ type: String, required: true }],
  prepTime: String,
  cookTime: String,
  totalTime: String,
  difficulty: { 
    type: String, 
    enum: ['easy', 'medium', 'hard'],
    index: true 
  },
  servings: { type: Number, required: true },
  cuisine: { type: String, index: true },
  tags: [{ type: String, index: true }],
  tips: [String],
  nutrition: {
    calories: Number,
    protein: String,
    carbs: String,
    fat: String,
    fiber: String
  },
  diet: { 
    type: String, 
    enum: ['none', 'vegetarian', 'vegan', 'gluten-free', 'dairy-free'],
    index: true 
  },
  ingredientsInput: { type: String, required: true },
  createdAt: { type: Date, default: Date.now, index: true },
  updatedAt: { type: Date, default: Date.now }
});

// Compound indexes
recipeSchema.index({ diet: 1, createdAt: -1 });
recipeSchema.index({ cuisine: 1, difficulty: 1 });
recipeSchema.index({ tags: 1, createdAt: -1 });

// Text index for search
recipeSchema.index({ 
  name: 'text', 
  description: 'text', 
  ingredientsInput: 'text' 
});
```

### Connection Management
```javascript
const connectDB = async () => {
  const options = {
    maxPoolSize: 10,
    serverSelectionTimeoutMS: 5000,
    socketTimeoutMS: 45000,
    retryWrites: true,
    w: 'majority'
  };

  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, options);
    logger.info('MongoDB connected', { host: conn.connection.host });
    return conn;
  } catch (error) {
    logger.error('MongoDB connection failed', { error: error.message });
    throw error;
  }
};
```

---

## 9. API Design

### Endpoint Specifications

**POST /api/generate**
- Purpose: Generate new recipe from ingredients
- Rate Limit: 10 req/15min
- Auth: None (public)
- Request:
```json
{
  "ingredients": "chicken, onion, garlic",
  "servings": 2,
  "diet": "none"
}
```
- Response: Recipe object with meta
- Errors: 400, 429, 503

**GET /api/recipes**
- Purpose: List saved recipes
- Rate Limit: 100 req/15min
- Query params: page, limit, diet, search, cuisine
- Response: Paginated recipe list

**GET /api/recipes/:id**
- Purpose: Get single recipe
- Rate Limit: 100 req/15min
- Response: Recipe object

**GET /api/health**
- Purpose: Health check
- Response: System status

**GET /api/metrics**
- Purpose: Application metrics
- Response: Metrics object

---

## 10. Deployment Design

### Docker Configuration

```dockerfile
# Multi-stage build
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

FROM node:18-alpine
WORKDIR /app
COPY --from=builder /app/node_modules ./node_modules
COPY package*.json ./
COPY src ./src

RUN addgroup -g 1001 -S nodejs && \
    adduser -S nodejs -u 1001 && \
    chown -R nodejs:nodejs /app

USER nodejs
EXPOSE 4000

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:4000/api/health || exit 1

CMD ["node", "src/index.js"]
```

### Docker Compose (Development)
```yaml
version: '3.8'
services:
  backend:
    build: ./Backend
    ports:
      - "4000:4000"
    environment:
      - NODE_ENV=development
      - MONGODB_URI=${MONGODB_URI}
      - GROQ_API_KEY=${GROQ_API_KEY}
    volumes:
      - ./Backend/src:/app/src
      - ./Backend/logs:/app/logs
    depends_on:
      - mongo

  frontend:
    build: ./Frontend/cookgpt
    ports:
      - "5173:5173"
    environment:
      - VITE_API_BASE_URL=http://localhost:4000
    volumes:
      - ./Frontend/cookgpt/src:/app/src

  mongo:
    image: mongo:7
    ports:
      - "27017:27017"
    volumes:
      - mongo-data:/data/db

volumes:
  mongo-data:
```

---

## 11. Testing Strategy

### Unit Tests
- AI Service: prompt generation, response parsing
- Cache Service: get/set operations
- Validation: input sanitization
- Error handling: custom error classes

### Integration Tests
- API endpoints: request/response flow
- Database operations: CRUD operations
- AI integration: mock Groq responses
- Rate limiting: exceed limits

### E2E Tests
- Recipe generation flow
- Error scenarios
- Cache behavior
- Performance benchmarks

---

## 12. Migration Plan

### Phase 1: Security & Configuration (Days 1-2)
1. Create environment validation
2. Remove all hardcoded values
3. Update .gitignore
4. Create .env.example files
5. Add Helmet security headers
6. Implement rate limiting

### Phase 2: AI Integration (Days 3-4)
1. Remove all mock data
2. Implement structured prompts
3. Add response validation
4. Implement caching
5. Add error handling for AI failures

### Phase 3: Error Handling (Days 5-6)
1. Create custom error classes
2. Implement error middleware
3. Add React Error Boundaries
4. Standardize error responses
5. Add request ID tracking

### Phase 4: Monitoring & Optimization (Days 7-8)
1. Implement Winston logging
2. Add metrics endpoint
3. Optimize database queries
4. Add indexes
5. Implement connection pooling

### Phase 5: Testing & Documentation (Days 9-10)
1. Write unit tests
2. Write integration tests
3. Update API documentation
4. Create deployment guide
5. Performance testing

---

## 13. Rollback Strategy

If issues occur:
1. Revert to previous Docker image
2. Restore environment variables
3. Check logs for errors
4. Verify database connection
5. Test AI API connectivity

---

## 14. Success Metrics

- ✅ Zero hardcoded secrets
- ✅ 100% AI-generated recipes
- ✅ < 3s recipe generation (p95)
- ✅ > 99% uptime
- ✅ < 1% error rate
- ✅ > 30% cache hit rate
- ✅ All security headers present
- ✅ Rate limiting active

---

*Design approved and ready for implementation*
