# CookGPT Backend - Quick Start Guide

## 🚀 Get Started in 5 Minutes

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment
```bash
# Copy the example configuration
cp .env.example .env

# Edit with your settings (optional for mock mode)
nano .env
```

### 3. Start the Server
```bash
# Development mode (with auto-reload)
npm run dev

# OR Production mode
npm start
```

### 4. Test the API
```bash
# Health check
curl http://localhost:4000/

# Generate a recipe (mock mode)
curl -X POST http://localhost:4000/api/generate \
  -H "Content-Type: application/json" \
  -d '{
    "ingredients": "200g chicken, 1 onion, olive oil",
    "servings": 2,
    "diet": "no_pref"
  }'
```

## 🎯 Key Features Ready to Use

### ✅ Mock Mode (Default)
- No API keys required
- Realistic sample data
- Perfect for development

### ✅ Real API Mode
- Set `MOCK_MODE=false`
- Add OpenAI API key
- Add Nutritionix credentials
- Get real AI recipes + nutrition

### ✅ Docker Ready
```bash
docker build -t cookgpt-backend .
docker run -p 4000:4000 cookgpt-backend
```

## 🔧 Configuration Options

Edit `.env` file:

```env
# Server
PORT=4000                    # Change server port

# Mode
MOCK_MODE=true               # false = real APIs

# OpenAI (for recipes)
OPENAI_API_KEY=sk-...        # Your OpenAI key

# Nutritionix (for nutrition)
NUTRITIONIX_APP_ID=...       # Your app ID
NUTRITIONIX_API_KEY=...      # Your API key

# Security
ALLOWED_ORIGINS=http://localhost:5173  # Frontend URLs
```

## 📡 API Usage

### Health Check
```http
GET http://localhost:4000/
```

Response:
```json
{
  "status": "ok",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "envMock": true
}
```

### Generate Recipe
```http
POST http://localhost:4000/api/generate
Content-Type: application/json
```

Request:
```json
{
  "ingredients": "200g chicken, 1 tbsp olive oil, 1 onion",
  "servings": 2,
  "diet": "vegetarian"
}
```

Response:
```json
{
  "title": "Recipe Name",
  "ingredients": [...],
  "steps": [...],
  "alternatives": {
    "vegan": [...],
    "healthier": [...]
  },
  "servings": 2,
  "nutrition": {
    "total": {...},
    "perServing": {...},
    "perIngredient": [...]
  }
}
```

## ☁️ Deployment

### Railway/Render
1. Push to GitHub
2. Create new project
3. Connect repository
4. Set environment variables
5. Deploy with `npm start`

### Docker
```bash
docker build -t cookgpt-backend .
docker run -p 4000:4000 --env-file .env cookgpt-backend
```

## 🧪 Development Commands

```bash
npm run dev     # Development with auto-reload
npm start       # Production mode
npm test        # Run tests (currently placeholder)
```

## 🔍 Troubleshooting

### Port Already in Use
```bash
# Change PORT in .env
PORT=4001
```

### CORS Errors
```env
# Add your frontend URL
ALLOWED_ORIGINS=http://localhost:5173,http://localhost:3000
```

### API Keys Not Working
1. Verify keys in `.env`
2. Check internet connection
3. Ensure MOCK_MODE=false

### Docker Issues
```bash
# Rebuild if changing dependencies
docker build --no-cache -t cookgpt-backend .
```

## 🎉 You're Ready!

The backend is now running at `http://localhost:4000`

For detailed documentation, see [README.md](./README.md)

Happy coding! 🚀