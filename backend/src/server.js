import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    methods: ["GET", "POST"]
  }
});

app.use(cors());
app.use(express.json());

// Translation function
// Currently uses mock translation. To use OpenAI API:
// 1. Install: npm install openai
// 2. Add OPENAI_API_KEY to .env
// 3. Replace this function with:
//
// import OpenAI from 'openai';
// const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
//
// async function translateText(text, targetLanguage = 'es') {
//   const response = await openai.chat.completions.create({
//     model: 'gpt-3.5-turbo',
//     messages: [{
//       role: 'user',
//       content: `Translate the following text to ${targetLanguage}: ${text}`
//     }],
//     temperature: 0.3,
//   });
//   return {
//     original: text,
//     translated: response.choices[0].message.content,
//     targetLanguage
//   };
// }
async function translateText(text, targetLanguage = 'es') {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  // Mock translation - replace with actual API call in production
  return {
    original: text,
    translated: `[${targetLanguage.toUpperCase()}] ${text}`,
    targetLanguage
  };
}

// Socket.io connection handling
io.on('connection', (socket) => {
  console.log(`Client connected: ${socket.id}`);

  socket.on('translate', async (data) => {
    try {
      const { text, targetLanguage = 'es' } = data;
      
      if (!text || text.trim().length === 0) {
        socket.emit('translation-error', { error: 'Empty text provided' });
        return;
      }

      console.log(`Translating: "${text}" to ${targetLanguage}`);
      
      const translation = await translateText(text, targetLanguage);
      
      socket.emit('translation-result', translation);
    } catch (error) {
      console.error('Translation error:', error);
      socket.emit('translation-error', { 
        error: error.message || 'Translation failed' 
      });
    }
  });

  socket.on('disconnect', () => {
    console.log(`Client disconnected: ${socket.id}`);
  });
});

const PORT = process.env.PORT || 3001;

httpServer.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📡 Socket.io server ready for connections`);
});

