import { useState, useRef, useEffect } from 'react';
import { useSocketStore } from '../store/socketStore';
import { useTranslationStore } from '../store/translationStore';
import './VoiceRecorder.css';

interface VoiceRecorderProps {}

const VoiceRecorder: React.FC<VoiceRecorderProps> = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [audioLevel, setAudioLevel] = useState(0);
  const [currentSentence, setCurrentSentence] = useState('');
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const streamRef = useRef<MediaStream | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const recognitionRef = useRef<any>(null);
  const sentenceBufferRef = useRef<string>('');
  const isRecordingRef = useRef<boolean>(false);
  const isPausedRef = useRef<boolean>(false);

  const { socket, isConnected } = useSocketStore();
  const { setError } = useTranslationStore();

  const formatElapsed = (totalSeconds: number) => {
    const minutes = Math.floor(totalSeconds / 60)
      .toString()
      .padStart(2, '0');
    const seconds = (totalSeconds % 60).toString().padStart(2, '0');
    return `${minutes}:${seconds}`;
  };

  // Check if Speech Recognition is available
  const isSpeechRecognitionAvailable = () => {
    return 'webkitSpeechRecognition' in window || 'SpeechRecognition' in window;
  };

  // Initialize Speech Recognition
  const initializeSpeechRecognition = () => {
    if (!isSpeechRecognitionAvailable()) {
      setError('Speech recognition is not supported in this browser. Please use Chrome or Edge.');
      return null;
    }

    const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
    const recognition = new SpeechRecognition();
    
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-US';

    recognition.onresult = (event: any) => {
      let interimTranscript = '';
      let finalTranscript = '';

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalTranscript += transcript + ' ';
        } else {
          interimTranscript += transcript;
        }
      }

      // Update current sentence display with interim results
      if (interimTranscript) {
        setCurrentSentence(interimTranscript);
      }

      // Process final sentences
      if (finalTranscript) {
        sentenceBufferRef.current += finalTranscript;
        
        // Split by sentence endings and process each sentence
        const sentences = sentenceBufferRef.current.match(/[^.!?]+[.!?]+/g);
        if (sentences) {
          sentences.forEach((sentence: string) => {
            const trimmedSentence = sentence.trim();
            if (trimmedSentence && socket && isConnected) {
              socket.emit('translate', { 
                text: trimmedSentence, 
                targetLanguage: 'es' 
              });
            }
          });
          
          // Keep any remaining text that doesn't end with punctuation
          sentenceBufferRef.current = sentenceBufferRef.current.replace(/[^.!?]+[.!?]+/g, '').trim();
        }
      }
    };

    recognition.onerror = (event: any) => {
      console.error('Speech recognition error:', event.error);
      if (event.error === 'no-speech') {
        // This is normal, just means no speech detected
        return;
      }
      setError(`Speech recognition error: ${event.error}`);
    };

    recognition.onend = () => {
      // Restart recognition if we're still recording
      if (isRecordingRef.current && !isPausedRef.current) {
        try {
          recognition.start();
        } catch (error) {
          console.error('Error restarting recognition:', error);
        }
      }
    };

    return recognition;
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopRecording();
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      if (recognitionRef.current) {
        recognitionRef.current.stop();
        recognitionRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!isRecording || isPaused) {
      return;
    }

    const timer = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [isRecording, isPaused]);

  const startAudioVisualization = (stream: MediaStream) => {
    if (!audioContextRef.current) {
      audioContextRef.current = new AudioContext();
    }

    const source = audioContextRef.current.createMediaStreamSource(stream);
    analyserRef.current = audioContextRef.current.createAnalyser();
    analyserRef.current.fftSize = 256;
    source.connect(analyserRef.current);

    const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount);

    const updateLevel = () => {
      if (analyserRef.current && isRecordingRef.current) {
        analyserRef.current.getByteFrequencyData(dataArray);
        const average = dataArray.reduce((a, b) => a + b) / dataArray.length;
        setAudioLevel(average);
        animationFrameRef.current = requestAnimationFrame(updateLevel);
      }
    };

    updateLevel();
  };


  const startRecording = async () => {
    try {
      // Check if speech recognition is available
      if (!isSpeechRecognitionAvailable()) {
        setError('Speech recognition is not supported in this browser. Please use Chrome or Edge.');
        return;
      }

      // Get microphone access
      const stream = await navigator.mediaDevices.getUserMedia({ 
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        } 
      });

      streamRef.current = stream;

      // Initialize MediaRecorder for audio visualization
      const mediaRecorder = new MediaRecorder(stream, {
        mimeType: 'audio/webm;codecs=opus',
      });

      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      // Start audio visualization
      startAudioVisualization(stream);

      // Initialize and start speech recognition
      const recognition = initializeSpeechRecognition();
      if (recognition) {
        recognitionRef.current = recognition;
        recognition.start();
      }

      isRecordingRef.current = true;
      isPausedRef.current = false;
      setIsRecording(true);
      setIsPaused(false);
      sentenceBufferRef.current = '';
      setElapsedSeconds(0);
    } catch (error) {
      console.error('Error starting recording:', error);
      setError('Failed to access microphone. Please check permissions.');
    }
  };

  const stopRecording = () => {
    // Stop speech recognition
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      recognitionRef.current = null;
    }

    // Stop media recorder
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
    }

    // Stop media stream
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }

    // Close audio context
    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }

    // Cancel animation frame
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }

    isRecordingRef.current = false;
    isPausedRef.current = false;
    setIsRecording(false);
    setIsPaused(false);
    setAudioLevel(0);
    setCurrentSentence('');
    sentenceBufferRef.current = '';
    setElapsedSeconds(0);
  };

  const pauseRecording = () => {
    if (isRecording && !isPaused) {
      // Pause speech recognition
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      isPausedRef.current = true;
      setIsPaused(true);
    }
  };

  const resumeRecording = () => {
    if (isRecording && isPaused) {
      // Resume speech recognition
      if (recognitionRef.current) {
        try {
          recognitionRef.current.start();
        } catch (error) {
          // If already started, initialize a new one
          const recognition = initializeSpeechRecognition();
          if (recognition) {
            recognitionRef.current = recognition;
            recognition.start();
          }
        }
      }
      isPausedRef.current = false;
      setIsPaused(false);
    }
  };

  if (!isConnected) {
    return (
      <div className="voice-recorder">
        <div className="recorder-error">
          Not connected to server. Waiting for socket to come back up…
        </div>
      </div>
    );
  }

  return (
    <div className="voice-recorder">
      <div className="recorder-container">
        <div className="recorder-topline">
          <div className="recorder-label">Microphone input</div>
          <div className={`connection-hint ${isConnected ? 'ok' : 'warn'}`}>
            {isConnected ? 'Socket connected' : 'Reconnecting...'}
          </div>
        </div>

        <div className="audio-visualizer">
          <div
            className="audio-level-bar"
            style={{
              width: `${Math.min(audioLevel * 1.5, 100)}%`,
              opacity: isRecording ? 1 : 0.35,
            }}
          />
        </div>

        <div className="recorder-controls">
          {!isRecording ? (
            <button
              onClick={startRecording}
              className="record-button primary"
              aria-label="Start recording"
            >
              Start recording
            </button>
          ) : (
            <>
              {isPaused ? (
                <button
                  onClick={resumeRecording}
                  className="record-button ghost"
                  aria-label="Resume recording"
                >
                  Resume
                </button>
              ) : (
                <button
                  onClick={pauseRecording}
                  className="record-button ghost"
                  aria-label="Pause recording"
                >
                  Pause
                </button>
              )}
              <button
                onClick={stopRecording}
                className="record-button danger"
                aria-label="Stop recording"
              >
                Stop recording
              </button>
            </>
          )}
        </div>

        <div className="recorder-status">
          {isRecording && (
            <div className="status-row">
              <span className={`status-dot ${isPaused ? 'paused' : 'recording'}`} />
              <span className="status-text">
                {isPaused ? 'Paused' : 'Recording…'} • {formatElapsed(elapsedSeconds)}
              </span>
            </div>
          )}
          {!isRecording && <span className="status-text">Ready to capture audio.</span>}
        </div>

        {currentSentence && (
          <div className="current-sentence">
            <div className="current-label">Processing</div>
            <div className="current-text">{currentSentence}</div>
          </div>
        )}
      </div>
    </div>
  );
};

export default VoiceRecorder;

