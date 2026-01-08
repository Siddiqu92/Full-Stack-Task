import { create } from 'zustand';
import { io, Socket } from 'socket.io-client';
import { useTranslationStore } from './translationStore';

interface SocketState {
  socket: Socket | null;
  isConnected: boolean;
  error: string | null;
  connect: () => void;
  disconnect: () => void;
}

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:3001';

export const useSocketStore = create<SocketState>((set, get) => {
  let socketInstance: Socket | null = null;

  return {
    socket: null,
    isConnected: false,
    error: null,

    connect: () => {
      // Don't reconnect if already connected
      if (get().isConnected && socketInstance) {
        return;
      }

      console.log('Connecting to socket server...');
      socketInstance = io(SOCKET_URL, {
        transports: ['websocket', 'polling'],
        reconnection: true,
        reconnectionDelay: 1000,
        reconnectionAttempts: 5,
      });

      socketInstance.on('connect', () => {
        console.log('Socket connected:', socketInstance?.id);
        set({ isConnected: true, error: null, socket: socketInstance });
      });

      socketInstance.on('disconnect', () => {
        console.log('Socket disconnected');
        set({ isConnected: false });
      });

      socketInstance.on('connect_error', (error) => {
        console.error('Socket connection error:', error);
        set({ 
          isConnected: false, 
          error: 'Failed to connect to server. Make sure the backend is running.' 
        });
      });

      // Listen for translation results
      socketInstance.on('translation-result', (data) => {
        console.log('Translation received:', data);
        useTranslationStore.getState().addTranslation(data);
      });

      // Listen for translation errors
      socketInstance.on('translation-error', (error) => {
        console.error('Translation error:', error);
        useTranslationStore.getState().setError(error.error);
      });

      set({ socket: socketInstance });
    },

    disconnect: () => {
      if (socketInstance) {
        socketInstance.disconnect();
        socketInstance = null;
        set({ socket: null, isConnected: false });
      }
    },
  };
});

