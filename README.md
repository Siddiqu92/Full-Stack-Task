<<<<<<< HEAD
# Voice Translation App

A real-time voice recording and translation application built with React, TypeScript, Node.js, and Socket.io. This application allows users to record their voice, convert speech to text using the Web Speech API, and receive real-time translations via WebSocket communication.

## Features

-  **Real-time Voice Recording**: Record audio using the browser's MediaRecorder API
-  **Speech-to-Text**: Convert spoken words to text using the Web Speech API
-  **Real-time Translation**: Get instant translations via WebSocket connection
-  **Audio Visualization**: Visual feedback of audio levels during recording
-  **Modern UI**: Clean, responsive interface with smooth animations
-  **State Management**: Efficient state management using Zustand
- **Error Handling**: Comprehensive error handling and user feedback

## Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development and building
- **Zustand** for state management
- **Socket.io Client** for real-time communication
- **Web Speech API** for speech recognition
- **Web Audio API** for audio visualization

### Backend
- **Node.js** with Express
- **Socket.io** for WebSocket communication
- **CORS** enabled for cross-origin requests

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- A modern browser with Web Speech API support (Chrome, Edge, or Safari)
- Microphone access permissions

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd "Full stack Engineering Task"
   ```

2. **Install dependencies**
   ```bash
   npm run install:all
   ```
   
   Or install separately:
   ```bash
   # Install root dependencies
   npm install
   
   # Install frontend dependencies
   cd frontend
   npm install
   
   # Install backend dependencies
   cd ../backend
   npm install
   ```

3. **Set up environment variables** (optional)
   
   Create a `.env` file in the `backend` directory:
   ```env
   PORT=3001
   FRONTEND_URL=http://localhost:5173
   # OPENAI_API_KEY=your_api_key_here  # Uncomment if using real translation API
   ```

   Create a `.env` file in the `frontend` directory (optional):
   ```env
   VITE_SOCKET_URL=http://localhost:3001
   ```

## Running the Application

### Option 1: Run both frontend and backend together
```bash
npm run dev
```

### Option 2: Run separately

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

The application will be available at:
- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:3001

## Usage

1. **Start the application** (both frontend and backend)
2. **Allow microphone access** when prompted by your browser
3. **Click "Start Recording"** to begin voice recording
4. **Speak clearly** - the app will detect sentences and send them for translation
5. **View translations** in real-time as they appear below the recorder
6. **Pause/Resume** recording as needed
7. **Stop recording** when finished

## Project Structure

```
voice-translation-app/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── VoiceRecorder.tsx      # Voice recording component
│   │   │   └── TranslationDisplay.tsx # Translation display component
│   │   ├── store/
│   │   │   ├── socketStore.ts         # Socket.io state management
│   │   │   └── translationStore.ts    # Translation state management
│   │   ├── App.tsx                    # Main app component
│   │   ├── main.tsx                   # Entry point
│   │   └── index.css                  # Global styles
│   ├── package.json
│   └── vite.config.ts
├── backend/
│   ├── src/
│   │   └── server.js                  # Socket.io server
│   ├── package.json
│   └── .env.example
├── package.json
└── README.md
```

## How It Works

### Flow Diagram

```
User Voice → Web Speech API → Sentence Detection → Socket.io Client
                                                          ↓
                                    Translation Display ← Socket.io Server
                                                          ↓
                                                    Translation API (Mocked)
```

### Detailed Flow

1. **Voice Recording**: User grants microphone permission and starts recording
2. **Speech Recognition**: Web Speech API converts audio to text in real-time
3. **Sentence Detection**: Complete sentences are detected and extracted
4. **WebSocket Communication**: Each sentence is sent to the backend via Socket.io
5. **Translation**: Backend processes the text (currently mocked, can be replaced with OpenAI API)
6. **Real-time Display**: Translated text is sent back and displayed immediately

## Assumptions and Trade-offs

### Assumptions

1. **Browser Support**: The application assumes users are using a modern browser with Web Speech API support (Chrome, Edge, or Safari)
2. **Network**: Assumes a stable network connection for WebSocket communication
3. **Microphone**: Assumes users have a working microphone and will grant permissions
4. **Language**: Default speech recognition language is set to English (en-US)
5. **Translation Target**: Default translation target language is Spanish (es)

### Trade-offs

1. **Web Speech API vs Cloud Service**:
   - **Chosen**: Web Speech API (browser-native)
   - **Trade-off**: Limited to browser support, but no API costs and works offline
   - **Alternative**: Could use Google Cloud Speech-to-Text or AWS Transcribe for better accuracy

2. **Mocked Translation vs Real API**:
   - **Chosen**: Mocked translation for demo purposes
   - **Trade-off**: No real translations, but no API costs during development
   - **Alternative**: Easy to replace with OpenAI API (code structure supports it)

3. **State Management**:
   - **Chosen**: Zustand (lightweight)
   - **Trade-off**: Simpler than Redux, but less ecosystem
   - **Alternative**: Could use Redux Toolkit or Context API

4. **Real-time Processing**:
   - **Chosen**: Process sentences as they're detected
   - **Trade-off**: May send incomplete sentences, but provides faster feedback
   - **Alternative**: Could buffer and wait for longer pauses

5. **Error Handling**:
   - **Chosen**: Basic error messages and connection status
   - **Trade-off**: User-friendly but may need more detailed error handling for production
   - **Alternative**: Could implement retry logic and more granular error states

## Future Improvements

1. **Real Translation API Integration**:
   - Replace mocked translation with OpenAI API or Google Translate API
   - Add support for multiple target languages
   - Add language selection UI

2. **Enhanced Speech Recognition**:
   - Support for multiple languages
   - Better sentence boundary detection
   - Noise filtering improvements

3. **UI/UX Enhancements**:
   - Dark mode support
   - Translation history persistence
   - Export translations feature
   - Audio playback of translations

4. **Performance Optimizations**:
   - Debounce translation requests
   - Batch multiple sentences
   - Optimize WebSocket message size

5. **Production Readiness**:
   - Add authentication
   - Implement rate limiting
   - Add comprehensive error logging
   - Add unit and integration tests
   - Set up CI/CD pipeline

## Troubleshooting

### Microphone Not Working
- Check browser permissions for microphone access
- Ensure microphone is not being used by another application
- Try refreshing the page and granting permissions again

### No Translations Appearing
- Verify backend server is running on port 3001
- Check browser console for WebSocket connection errors
- Ensure Socket.io connection is established (check connection status indicator)

### Speech Recognition Not Working
- Ensure you're using a supported browser (Chrome, Edge, or Safari)
- Check that you're using HTTPS or localhost (required for some browsers)
- Verify microphone permissions are granted

### Connection Issues
- Check that both frontend and backend are running
- Verify CORS settings in backend if accessing from different origin
- Check firewall settings

## Development Notes

- The backend uses ES modules (`"type": "module"` in package.json)
- Frontend uses Vite for fast HMR (Hot Module Replacement)
- Socket.io automatically handles reconnection
- Web Speech API requires user interaction to start (security requirement)

## License

MIT

## Author

Built as part of a full-stack engineering assessment.

=======
# Full-Stack-Task
>>>>>>> 012829075788ad32a3b565e9c9d94e9a14de4276
