# CookGPT Full Stack Setup

## 🚀 Complete Setup Instructions

Follow these steps to set up and run the complete CookGPT full-stack application.

## 📋 Prerequisites

1. **Node.js 18+** installed on your system
2. **npm** (comes with Node.js)
3. **Git** (optional, for version control)

## 📁 Project Structure

```
CookGPT/
├── Backend/
│   ├── src/
│   │   ├── index.js          # Main server file
│   │   ├── services/         # API services (OpenAI, Nutrition)
│   │   ├── utils/            # Utility functions (JSON parser)
│   │   └── middleware/       # Error handling
│   ├── .env                 # Environment variables (you create this)
│   ├── .env.example         # Example environment file
│   └── package.json         # Backend dependencies
└── Frontend/
    ├── cookgpt/
    │   ├── src/
    │   │   ├── components/   # UI components
    │   │   ├── pages/        # Page components
    │   │   ├── services/     # API client
    │   │   └── utils/        # Utility functions
    │   ├── .env.development # Frontend environment variables
    │   └── package.json     # Frontend dependencies
```

## ⚙️ Backend Setup

### 1. Navigate to Backend Directory
```bash
cd Backend
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
```bash
# Copy the example file
cp .env.example .env
```

Edit the `.env` file and add your OpenAI API key:
```env
OPENAI_API_KEY=sk-proj-...your-api-key-here...
MOCK_MODE=false
```

### 4. Start the Backend Server
```bash
# Development mode with auto-reload
npm run dev

# Or production mode
npm start
```

The backend will be running at `http://localhost:4000`

## 🖥️ Frontend Setup

### 1. Navigate to Frontend Directory
```bash
cd ../Frontend/cookgpt
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start the Frontend Development Server
```bash
npm run dev
```

The frontend will be running at `http://localhost:5173` (or another port if 5173 is busy)

## 🔍 Testing the Full Stack

### Backend Tests
From the Backend directory:
```bash
node test-fullstack.js
```

### Manual Testing
1. Open your browser to the frontend URL (e.g., `http://localhost:5173`)
2. Enter ingredients in the text area
3. Select servings and diet preferences
4. Click "Generate Recipe"
5. View the generated recipe with nutrition information

## 🧪 API Endpoints

### Health Check
```http
GET http://localhost:4000/
```

### Recipe Generation
```http
POST http://localhost:4000/api/generate
Content-Type: application/json

{
  "ingredients": "200g chicken, 1 onion, olive oil",
  "servings": 2,
  "diet": "none"
}
```

## 🐳 Docker Deployment (Optional)

### Backend
```bash
cd Backend
docker build -t cookgpt-backend .
docker run -p 4000:4000 --env-file .env cookgpt-backend
```

## ☁️ Cloud Deployment

### Railway/Render
1. Push code to GitHub
2. Create new project on Railway/Render
3. Connect GitHub repository
4. Set environment variables in the dashboard
5. Deploy with `npm start`

## 🛠️ Development Workflow

### Backend Development
1. Make changes to files in `Backend/src/`
2. Server auto-reloads with nodemon
3. Test with `node test-fullstack.js`

### Frontend Development
1. Make changes to files in `Frontend/cookgpt/src/`
2. Frontend auto-reloads with Vite
3. Changes appear immediately in browser

## 🔧 Troubleshooting

### Common Issues

1. **Port already in use**
   - Change PORT in `.env` file
   - Or stop other processes using the port

2. **CORS errors**
   - Check ALLOWED_ORIGINS in backend `.env`
   - Ensure frontend URL is included

3. **API key issues**
   - Verify OPENAI_API_KEY in backend `.env`
   - Check that MOCK_MODE=false

4. **Dependency issues**
   - Delete `node_modules` folders
   - Run `npm install` in both Backend and Frontend

### Testing Without API Keys
Set `MOCK_MODE=true` in backend `.env` to use mock data without API keys.

## 📚 Additional Resources

- [OpenAI API Documentation](https://platform.openai.com/docs)
- [Vite Documentation](https://vitejs.dev/guide/)
- [Express.js Documentation](https://expressjs.com/)

## 🎉 You're Ready!

You now have a fully functional full-stack AI recipe generator with nutrition calculation!