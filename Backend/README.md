# CookGPT Backend API

A production-ready backend for CookGPT - AI Recipe Generator with Nutrition Calculator. Built with Node.js, Express, and integrated with OpenAI and Nutritionix APIs.

## 🚀 Features

- **AI Recipe Generation**: Powered by OpenAI GPT-3.5 Turbo
- **Nutrition Calculation**: Integrated with Nutritionix API
- **Mock Mode**: Fully functional without API keys for development
- **CORS Support**: Configurable for frontend integration
- **Docker Ready**: Containerized for easy deployment
- **Environment Config**: Secure configuration with `.env` files
- **Error Handling**: Comprehensive error management
- **Graceful Shutdown**: Proper process termination handling

## 📦 Tech Stack

- **Runtime**: Node.js 18+ (ES Modules)
- **Framework**: Express.js
- **APIs**: OpenAI, Nutritionix
- **Utils**: Axios, Dotenv, Cors
- **Dev Tools**: Nodemon
- **Container**: Docker

## 🛠️ Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd cookgpt-backend

# Install dependencies
npm install
```

### Configuration

```bash
# Copy example environment file
cp .env.example .env

# Edit .env file with your configuration
nano .env
```

### Development

```bash
# Start development server with hot reload
npm run dev

# Start production server
npm start
```

## 📡 API Endpoints

### Health Check
```http
GET /
```

Response:
```json
{
  "status": "ok",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "envMock": true
}
```

### Recipe Generation
```http
POST /api/generate
Content-Type: application/json
```

Request:
```json
{
  "ingredients": "200g chicken, 1 tbsp olive oil, 1 onion",
  "servings": 2,
  "diet": "no_pref"
}
```

Response:
```json
{
  "title": "Garlic Lemon Chicken",
  "ingredients": [
    {
      "name": "chicken breast",
      "qty": "200 g",
      "notes": ""
    }
  ],
  "steps": [
    "Step 1...",
    "Step 2..."
  ],
  "alternatives": {
    "vegan": ["Use tofu instead"],
    "healthier": ["Use less oil"]
  },
  "servings": 2,
  "nutrition": {
    "total": {
      "calories": 320,
      "protein_g": 35.2,
      "carbs_g": 5.1,
      "fat_g": 12.3
    },
    "perServing": {
      "calories": 160,
      "protein_g": 17.6,
      "carbs_g": 2.6,
      "fat_g": 6.2
    },
    "perIngredient": [
      {
        "name": "chicken breast",
        "calories": 165,
        "protein_g": 31,
        "carbs_g": 0,
        "fat_g": 3.6
      }
    ]
  }
}
```

## ⚙️ Environment Variables

Create a `.env` file based on `.env.example`:

```env
# Server Configuration
PORT=4000
NODE_ENV=development

# Mock Mode (set to true to use mock data, false to use real APIs)
MOCK_MODE=true

# OpenAI Configuration
OPENAI_API_KEY=your_openai_api_key_here

# Nutritionix Configuration
NUTRITIONIX_APP_ID=your_nutritionix_app_id
NUTRITIONIX_API_KEY=your_nutritionix_api_key

# CORS Configuration
ALLOWED_ORIGINS=http://localhost:5173,http://localhost:5174
```

## 🔧 Mock Mode

By default, the backend runs in **mock mode** (`MOCK_MODE=true`). This allows you to:

- Develop without API keys
- Test the full workflow
- See realistic sample data

To use real APIs:
1. Set `MOCK_MODE=false`
2. Add your OpenAI API key
3. Add your Nutritionix credentials
4. Restart the server

## ☁️ Deployment

### Docker Deployment

```bash
# Build Docker image
docker build -t cookgpt-backend .

# Run container
docker run -p 4000:4000 --env-file .env cookgpt-backend
```

### Railway Deployment

1. Push code to GitHub
2. Create new Railway project
3. Connect GitHub repository
4. Set environment variables in Railway dashboard
5. Deploy!

### Render Deployment

1. Push code to GitHub
2. Create new Render web service
3. Connect GitHub repository
4. Set environment variables
5. Set build command: `npm install`
6. Set start command: `npm start`

## 🧪 Testing

### Using curl

```bash
# Health check
curl http://localhost:4000/

# Generate recipe
curl -X POST http://localhost:4000/api/generate \
  -H "Content-Type: application/json" \
  -d '{
    "ingredients": "200g chicken, 1 onion, olive oil",
    "servings": 2,
    "diet": "no_pref"
  }'
```

## 🔒 Security Notes

- Never commit `.env` files to version control
- Use strong, unique API keys
- Rotate API keys regularly
- Use HTTPS in production
- Validate all input data

## 📈 Performance Considerations

### Rate Limiting

For production, consider adding rate limiting:

```javascript
// Install express-rate-limit
npm install express-rate-limit

// In index.js
import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});

app.use(limiter);
```

### Caching

For better performance, consider caching nutrition lookups:

```javascript
// Install node-cache
npm install node-cache

// In nutritionService.js
import NodeCache from 'node-cache';
const cache = new NodeCache({ stdTTL: 600 }); // 10 minutes TTL
```

## 📁 Project Structure

```
cookgpt-backend/
├── package.json
├── .env.example
├── .dockerignore
├── Dockerfile
├── README.md
└── src/
    ├── index.js
    ├── services/
    │   ├── openaiService.js
    │   └── nutritionService.js
    ├── utils/
    │   └── jsonParser.js
    └── middleware/
        └── errorHandler.js
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request

## 📄 License

MIT License - see LICENSE file for details

## 👨‍💻 Author

Built with ❤️ by Hrutvik Sudarshan Wayase

## 🆘 Support

For issues and questions, please open an issue on GitHub.

---

**Happy Cooking!** 🍳👨‍🍳👩‍🍳