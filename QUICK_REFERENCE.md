# Quick Reference - Commands & Files

## 🚀 Commands (Sabse Pehle)

### Root Setup
```bash
mkdir "Full stack Engineering Task"
cd "Full stack Engineering Task"
npm init -y
npm install concurrently --save-dev
```

### Backend Setup
```bash
mkdir backend
cd backend
npm init -y
npm install express socket.io cors dotenv
mkdir src
cd ..
```

### Frontend Setup
```bash
mkdir frontend
cd frontend
npm create vite@latest . -- --template react-ts
npm install socket.io-client zustand
cd ..
```

### Run Project
```bash
npm run dev
```

---

## 📁 Files Ki List (Total: 18 Files)

### Root (2 files)
1. `package.json`
2. `.gitignore`

### Backend (2 files)
3. `backend/package.json`
4. `backend/src/server.js`

### Frontend Root (5 files)
5. `frontend/package.json`
6. `frontend/vite.config.ts`
7. `frontend/tsconfig.json`
8. `frontend/tsconfig.node.json`
9. `frontend/index.html`

### Frontend/src (8 files)
10. `frontend/src/main.tsx`
11. `frontend/src/App.tsx`
12. `frontend/src/index.css`
13. `frontend/src/App.css`
14. `frontend/src/vite-env.d.ts`
15. `frontend/src/store/socketStore.ts`
16. `frontend/src/store/translationStore.ts`
17. `frontend/src/types/speech-recognition.d.ts`

### Frontend Components (4 files)
18. `frontend/src/components/VoiceRecorder.tsx` ⭐ (Sabse Important)
19. `frontend/src/components/VoiceRecorder.css`
20. `frontend/src/components/TranslationDisplay.tsx`
21. `frontend/src/components/TranslationDisplay.css`

---

## ⏱️ Time Breakdown

| Phase | Time | Files |
|-------|------|-------|
| Setup & Config | 30 min | 1-9 |
| Backend Code | 30 min | 3-4 |
| Store & Types | 30 min | 15-17 |
| App Component | 30 min | 10-14 |
| VoiceRecorder | 1-1.5 hrs | 18-19 ⭐ |
| TranslationDisplay | 20 min | 20-21 |
| Testing | 30 min | - |

**Total: 3-4 hours**

---

## 🎯 Priority Order

### Phase 1: Setup (30 min)
- Root package.json
- Backend package.json + server.js
- Frontend package.json + config files

### Phase 2: Core (1 hour)
- Store files
- Type definitions
- Main App component

### Phase 3: Components (2 hours)
- VoiceRecorder.tsx ⭐ (sabse lamba)
- TranslationDisplay.tsx
- CSS files

### Phase 4: Polish (30 min)
- Testing
- Error fixes
- README

---

## 📝 Important Notes

1. **VoiceRecorder.tsx** - Sabse important file (350 lines)
2. **Backend server.js** - Socket.io setup
3. **Store files** - State management
4. **Web Speech API** - Chrome/Edge required

---

## ✅ Checklist

- [ ] Root setup complete
- [ ] Backend running on port 3001
- [ ] Frontend running on port 5173
- [ ] Socket.io connection working
- [ ] Microphone permission granted
- [ ] Voice recording working
- [ ] Translations displaying

---

**Complete code: `COMPLETE_BUILD_GUIDE.md` mein hai!**






