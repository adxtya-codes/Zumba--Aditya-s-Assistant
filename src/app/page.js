"use client";
import { useEffect, useState, useRef, useCallback } from 'react';

export default function VoiceChat() {
  const [statusText, setStatusText] = useState("Initializing...");
  const [isRecording, setIsRecording] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [mouseDirection, setMouseDirection] = useState("right");

  const SpeechSDKRef = useRef(null);
  const recognizerRef = useRef(null);
  const sessionIdRef = useRef('');
  const characterRef = useRef(null);
  const videoRef = useRef(null);
  const audioRef = useRef(null);

  // Effect to manage video playback based on speaking state
  useEffect(() => {
    if (!videoRef.current) return;

    // Play video rapidly when speaking, or slow down/pause when idle
    if (isSpeaking) {
      videoRef.current.playbackRate = 1.0;
      videoRef.current.play().catch(e => console.error("Playback failed", e));
    } else {
      // Either pause it or play very slowly to simulate idle breathing
      videoRef.current.playbackRate = 0.3; // subtle idle motion
    }
  }, [isSpeaking]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!characterRef.current) return;
      const rect = characterRef.current.getBoundingClientRect();
      const characterCenterX = rect.left + rect.width / 2;

      if (e.clientX < characterCenterX) {
        setMouseDirection("left");
      } else {
        setMouseDirection("right");
      }
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    sessionIdRef.current = Date.now().toString();

    async function setup() {
      try {
        const res = await fetch('/api/config');
        const config = await res.json();

        if (!config.azureKey) {
          setStatusText("Error: Missing Azure config");
          return;
        }

        // Dynamically import Speech SDK for browser
        const SpeechSDK = await import('microsoft-cognitiveservices-speech-sdk');
        SpeechSDKRef.current = SpeechSDK;

        const speechConfig = SpeechSDK.SpeechConfig.fromSubscription(config.azureKey, config.azureRegion);
        speechConfig.speechRecognitionLanguage = "en-US";

        const audioConfig = SpeechSDK.AudioConfig.fromDefaultMicrophoneInput();
        recognizerRef.current = new SpeechSDK.SpeechRecognizer(speechConfig, audioConfig);

        setStatusText("CLICK MIC TO TALK");
      } catch (error) {
        console.error('Failed to load config/sdk:', error);
        setStatusText("ERROR INITIALIZING");
      }
    }
    setup();
  }, []);

  const sendToBackend = async (message) => {
    try {
      setStatusText('THINKING...');

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, sessionId: sessionIdRef.current })
      });

      if (!response.ok) throw new Error('API Error');

      const data = await response.json();
      playAudio(data.audio);
      setStatusText(`ZUMBA: "${data.text}"`);
    } catch (error) {
      console.error(error);
      setStatusText('SERVER ERROR');
    }
  };

  const playAudio = (base64Audio) => {
    try {
      if (audioRef.current) {
        audioRef.current.src = "data:audio/wav;base64," + base64Audio;
        audioRef.current.play().catch(e => console.error(e));
      }
    } catch (e) {
      console.error(e);
    }
  };

  const startRecording = useCallback(() => {
    if (!recognizerRef.current || isRecording) return;

    // Unlock audio on interaction for mobile
    if (audioRef.current && !audioRef.current.src) {
      audioRef.current.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA"; // tiny silent wav
      audioRef.current.play().then(() => {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }).catch(() => { });
    }

    setIsRecording(true);
    setStatusText("LISTENING...");

    recognizerRef.current.recognizeOnceAsync(
      async (result) => {
        setIsRecording(false);
        const SpeechSDK = SpeechSDKRef.current;

        if (result.reason === SpeechSDK.ResultReason.RecognizedSpeech) {
          setStatusText(`YOU: "${result.text}"`);
          await sendToBackend(result.text);
        } else if (result.reason === SpeechSDK.ResultReason.NoMatch) {
          setStatusText("EH? TRY AGAIN.");
        } else if (result.reason === SpeechSDK.ResultReason.Canceled) {
          setStatusText("ERROR.");
        }
      },
      (error) => {
        console.error(error);
        setIsRecording(false);
        setStatusText("MIC ERROR.");
      }
    );
  }, [isRecording]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code === 'Space' && !e.repeat && !isRecording && document.activeElement !== document.body) {
        e.preventDefault();
        startRecording();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [startRecording, isRecording]);

  return (
    <main className="container">
      <h1 className="title">ZUMBA</h1>
      <h2 style={{ fontSize: '1.2rem', textShadow: '2px 2px 0 #000', marginBottom: '1rem', color: '#fff' }}>Aditya&apos;s Personal Assistant</h2>
      <a href="https://adxtya.vercel.app/" className="retro-button top-right-button" target="_blank" rel="noopener noreferrer">Visit Site</a>

      <div className="game-screen">
        <div
          ref={characterRef}
          className={`character-wrapper ${isSpeaking ? 'speaking' : ''}`}
          style={{
            transform: mouseDirection === 'left' ? 'scaleX(-1)' : 'scaleX(1)',
            transition: 'transform 0.1s, height 0.3s, width 0.3s',
            height: isSpeaking ? '350px' : '230px',
            width: isSpeaking ? '350px' : '230px'
          }}
        >
          {isSpeaking ? (
            <video
              ref={videoRef}
              src="/character.webm"
              autoPlay
              loop
              muted
              playsInline
              className={`video-sprite ${isRecording ? 'anim-listen' : ''}`}
            />
          ) : (
            <img
              src="/zumba_idle.png"
              alt="Zumba 8-bit Character"
              className={`badger-sprite anim-idle ${isRecording ? 'anim-listen' : ''}`}
            />
          )}
        </div>

        <div className="status-box">
          <p className="status-text">{statusText}</p>
        </div>
        <audio
          ref={audioRef}
          onPlay={() => setIsSpeaking(true)}
          onEnded={() => setIsSpeaking(false)}
          onError={() => setIsSpeaking(false)}
        />
      </div>

      <div className="controls">
        <button
          className={`retro-button ${isRecording ? 'recording' : ''}`}
          onClick={startRecording}
          disabled={isRecording}
        >
          {isRecording ? "RECORDING..." : "HOLD"}
        </button>
        <div className="hint-text">HOLD [SPACE] TO TALK</div>
      </div>
    </main>
  );
}
