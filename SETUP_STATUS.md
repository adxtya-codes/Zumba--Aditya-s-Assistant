# Quick Setup Guide

## ✅ Server is Running!

Your backend server is successfully running at `http://localhost:3000`

All environment variables are loaded from `server/.env`

## ⚠️ Next Step: Add Your Azure Speech Key

You still need to add your **Azure Speech Services key** to the `.env` file.

### How to Get Your Azure Speech Key:

1. Go to [Azure Portal](https://portal.azure.com)
2. Create a **Speech Services** resource (or use existing one)
3. Go to **Keys and Endpoint**
4. Copy **Key 1** and **Region**

### Update Your `.env` File:

Open `server/.env` and replace:
```
AZURE_SPEECH_KEY=your_azure_speech_key_here
```

With your actual key:
```
AZURE_SPEECH_KEY=abc123your_actual_key_here
```

### Update Frontend:

**IMPORTANT:** Azure Speech SDK for browsers requires the key in the frontend.

Edit `client/app.js` (lines 1-5):
```javascript
const CONFIG = {
  AZURE_SPEECH_KEY: 'your_actual_azure_key',  // Same as in .env
  AZURE_REGION: 'eastus',                      // Same as in .env
  API_URL: 'http://localhost:3000'
};
```

### Restart the Server:

After updating the `.env` file:
```bash
# Stop the current server (Ctrl+C)
npm start
```

### Open the App:

Simply open `client/index.html` in your browser and start talking!

---

## 🎯 Current Status

✅ Project structure created  
✅ Backend server running  
✅ Groq API configured  
⚠️ Azure Speech key needs to be added  
⚠️ Frontend needs Azure credentials  

## 📝 Note on Security

The Azure Speech key must be in the frontend because the browser SDK requires it for direct communication with Azure Speech Services. This is a limitation of Azure's browser SDK architecture.

For production, consider:
- Using Azure Speech token endpoint
- Implementing key rotation
- Setting up CORS restrictions
