# CookGPT Error Troubleshooting Guide

## 🚨 Common Errors and Solutions

### 1. **"An error occurred. Try again"**

This is a generic error message that can have several causes:

#### 🔍 Diagnose the Issue

1. **Check Browser Console**:
   - Press `F12` to open Developer Tools
   - Go to the "Console" tab
   - Look for specific error messages

2. **Check Network Tab**:
   - In Developer Tools, go to "Network" tab
   - Try to generate a recipe again
   - Look for failed requests (red entries)
   - Check the response for error details

#### 💡 Possible Causes and Solutions

##### ❌ **Backend Not Running**
- **Symptoms**: Network requests fail with "Connection refused"
- **Solution**: 
  ```bash
  # Start backend
  cd Backend
  npm run dev
  ```

##### ❌ **Frontend Not Connected to Backend**
- **Symptoms**: Requests go to wrong URL or port
- **Solution**:
  1. Check `Frontend/cookgpt/.env.development`:
     ```
     VITE_API_BASE=http://localhost:4000
     ```
  2. Restart frontend:
     ```bash
     cd Frontend/cookgpt
     npm run dev
     ```

##### ❌ **Invalid OpenAI API Key**
- **Symptoms**: 401 Unauthorized or 403 Forbidden errors
- **Solution**:
  1. Check `Backend/.env` file
  2. Verify `OPENAI_API_KEY` is correct and active
  3. Check OpenAI dashboard for billing issues

##### ❌ **CORS Issues**
- **Symptoms**: CORS error in browser console
- **Solution**:
  1. Check `Backend/.env`:
     ```
     ALLOWED_ORIGINS=http://localhost:5173,http://localhost:5174,http://localhost:5175,http://localhost:5176
     ```
  2. Add your frontend URL if it's different

##### ❌ **Port Conflicts**
- **Symptoms**: "Address already in use" error
- **Solution**:
  1. Change port in `Backend/.env`:
     ```
     PORT=4001
     ```
  2. Update frontend `.env.development`:
     ```
     VITE_API_BASE=http://localhost:4001
     ```

### 2. **Testing Steps**

#### ✅ **Verify Backend**
```bash
# Test health check
curl http://localhost:4000/

# Test recipe generation
curl -X POST http://localhost:4000/api/generate \
  -H "Content-Type: application/json" \
  -d '{"ingredients":"200g chicken, 1 onion", "servings": 2, "diet": "none"}'
```

#### ✅ **Verify Frontend**
1. Open browser to `http://localhost:5176` (or your frontend port)
2. Open Developer Tools (F12)
3. Go to Network tab
4. Try to generate a recipe
5. Check for failed requests

### 3. **Quick Fix Commands**

```bash
# Restart backend
cd Backend
npm run dev

# Restart frontend
cd Frontend/cookgpt
npm run dev

# Run full stack test
cd Backend
node test-fullstack.js
```

### 4. **Emergency Reset**

If nothing else works:

```bash
# Stop all servers (Ctrl+C in terminal windows)

# Clear node_modules and reinstall
cd Backend
rm -rf node_modules
npm install

cd ../Frontend/cookgpt
rm -rf node_modules
npm install

# Restart servers
```

### 5. **Still Having Issues?**

1. **Check the logs**: Look at the terminal output when you start the servers
2. **Verify your API key**: Make sure it's valid and has credits
3. **Check firewall**: Ensure nothing is blocking the ports
4. **Try mock mode**: Set `MOCK_MODE=true` in `Backend/.env` to test without API keys

## 📞 Need More Help?

If you're still experiencing issues:

1. Share the specific error message from the browser console
2. Include the network request/response details
3. Provide the terminal output when starting the servers

This will help identify the exact cause of the problem.