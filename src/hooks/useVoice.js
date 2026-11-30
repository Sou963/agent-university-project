import { useCallback, useEffect, useRef, useState } from "react";
import { voiceService } from "../services/voiceService";
import { speechLocale } from "../utils/languageDetector";
import { toErrorMessage } from "../utils/helpers";

/**
 * Voice session hook. Microphone capture, live transcription and speech
 * playback are browser APIs; the provider connection stays on the backend.
 */
export function useVoice({ language = "en", onTranscript } = {}) {
  const [status, setStatus] = useState("idle"); // idle | listening | thinking | speaking
  const [transcript, setTranscript] = useState("");
  const [error, setError] = useState("");
  const [level, setLevel] = useState(0);
  const [sessionId, setSessionId] = useState(null);

  const streamRef = useRef(null);
  const recorderRef = useRef(null);
  const chunksRef = useRef([]);
  const recognitionRef = useRef(null);
  const audioContextRef = useRef(null);
  const analyserRef = useRef(null);
  const rafRef = useRef(null);
  const finalRef = useRef("");
  const callbackRef = useRef(onTranscript);
  const mountedRef = useRef(true);

  useEffect(() => {
    callbackRef.current = onTranscript;
  }, [onTranscript]);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      cleanup();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const cleanup = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = null;
    if (recognitionRef.current) {
      recognitionRef.current.onresult = null;
      recognitionRef.current.onerror = null;
      recognitionRef.current.onend = null;
      try {
        recognitionRef.current.stop();
      } catch {
        /* already stopped */
      }
      recognitionRef.current = null;
    }
    if (recorderRef.current?.state !== "inactive") {
      try {
        recorderRef.current?.stop();
      } catch {
        /* already stopped */
      }
    }
    recorderRef.current = null;
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    if (audioContextRef.current?.state !== "closed") {
      audioContextRef.current?.close().catch(() => {});
    }
    audioContextRef.current = null;
    analyserRef.current = null;
  }, []);

  const watchLevel = useCallback(() => {
    if (!analyserRef.current) return;
    const data = new Uint8Array(analyserRef.current.frequencyBinCount);
    analyserRef.current.getByteFrequencyData(data);
    const average = data.reduce((sum, value) => sum + value, 0) / data.length;
    if (mountedRef.current) setLevel(Math.min(1, average / 110));
    rafRef.current = requestAnimationFrame(watchLevel);
  }, []);

  const start = useCallback(async () => {
    setError("");
    finalRef.current = "";
    setTranscript("");

    if (!navigator.mediaDevices?.getUserMedia) {
      setError("Microphone access is not supported in this browser.");
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        const context = new AudioContextClass();
        const analyser = context.createAnalyser();
        analyser.fftSize = 256;
        context.createMediaStreamSource(stream).connect(analyser);
        audioContextRef.current = context;
        analyserRef.current = analyser;
        watchLevel();
      }

      try {
        const session = await voiceService.createSession({ language });
        setSessionId(session.sessionId);
      } catch {
        // Voice UX still works locally if the backend session endpoint is down.
      }

      const SpeechRecognition =
        window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SpeechRecognition) {
        const recognition = new SpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = speechLocale(language);
        recognition.onresult = (event) => {
          let interim = "";
          for (let i = event.resultIndex; i < event.results.length; i += 1) {
            const text = event.results[i][0].transcript;
            if (event.results[i].isFinal) finalRef.current += `${text} `;
            else interim += text;
          }
          if (mountedRef.current)
            setTranscript(`${finalRef.current}${interim}`.trim());
        };
        recognition.onerror = (event) => {
          if (event.error !== "no-speech" && mountedRef.current)
            setError(`Speech recognition: ${event.error}`);
        };
        recognition.start();
        recognitionRef.current = recognition;
      }

      if (window.MediaRecorder) {
        chunksRef.current = [];
        const recorder = new MediaRecorder(stream);
        recorder.ondataavailable = (event) => {
          if (event.data.size) chunksRef.current.push(event.data);
        };
        recorder.start();
        recorderRef.current = recorder;
      }

      setStatus("listening");
    } catch (error) {
      setError(
        toErrorMessage(error, "Microphone permission was denied or is unavailable.")
      );
      cleanup();
      setStatus("idle");
    }
  }, [cleanup, language, watchLevel]);

  const stop = useCallback(async () => {
    const recorder = recorderRef.current;
    const hadSession = Boolean(sessionId);
    cleanup();
    setLevel(0);
    setStatus("thinking");

    let finalText = finalRef.current.trim();

    // Fallback / confirmation transcription through the backend.
    if (!finalText && recorder && chunksRef.current.length && hadSession) {
      try {
        const blob = new Blob(chunksRef.current, { type: "audio/webm" });
        const result = await voiceService.transcribe({
          sessionId,
          blob,
          language,
        });
        finalText = result.text || "";
      } catch (error) {
        setError(toErrorMessage(error, "Could not transcribe the recording."));
      }
    }

    if (mountedRef.current) {
      setTranscript(finalText);
      setStatus("idle");
      if (finalText) callbackRef.current?.(finalText);
      if (sessionId) voiceService.endSession(sessionId).catch(() => {});
      setSessionId(null);
    }
  }, [cleanup, language, sessionId]);

  const toggle = useCallback(() => {
    if (status === "listening") stop();
    else if (status === "idle") start();
  }, [start, status, stop]);

  const speak = useCallback((text) => {
    if (!text || typeof window === "undefined" || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text.replace(/[*_`#]/g, ""));
    utterance.lang = speechLocale(language);
    utterance.rate = 1;
    utterance.onstart = () => mountedRef.current && setStatus("speaking");
    utterance.onend = () => mountedRef.current && setStatus("idle");
    utterance.onerror = () => mountedRef.current && setStatus("idle");
    window.speechSynthesis.speak(utterance);
  }, [language]);

  const cancelSpeech = useCallback(() => {
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    setStatus("idle");
  }, []);

  return {
    status,
    transcript,
    setTranscript,
    error,
    level,
    sessionId,
    isListening: status === "listening",
    isSpeaking: status === "speaking",
    start,
    stop,
    toggle,
    speak,
    cancelSpeech,
    clearError: () => setError(""),
  };
}

export default useVoice;
