# Quick Start Guide

##  Getting Started in 3 Steps

### Step 1: Install Dependencies
```bash
npm run install:all
```

### Step 2: Start the Application
```bash
npm run dev
```

This will start both the frontend (port 5173) and backend (port 3001) simultaneously.

### Step 3: Open Your Browser
Navigate to: **http://localhost:5173**

## 🎤 Using the App

1. **Allow microphone access** when prompted
2. **Click "Start Recording"**
3. **Speak clearly** - sentences will be detected automatically
4. **View translations** appearing in real-time below

##  Troubleshooting

### Backend not starting?
- Make sure port 3001 is not in use
- Check that Node.js version is 18+

### Frontend not connecting?
- Verify backend is running on port 3001
- Check browser console for errors
- Ensure Socket.io connection shows " Connected"

### Speech recognition not working?
- Use Chrome, Edge, or Safari (Web Speech API support required)
- Grant microphone permissions
- Ensure you're on HTTPS or localhost

##  Development

### Run Frontend Only
```bash
cd frontend
npm run dev
```

### Run Backend Only
```bash
cd backend
npm run dev
```

### Build for Production
```bash
cd frontend
npm run build
```

##  Next Steps

- See [README.md](./README.md) for detailed documentation
- Check backend/src/server.js for OpenAI API integration instructions
- Customize translation target language in VoiceRecorder.tsx

