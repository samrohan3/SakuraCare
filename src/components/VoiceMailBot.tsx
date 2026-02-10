import React, { useEffect, useRef, useState } from "react";
import { analyzeMoodEntry } from "../lib/openrouter";

const LANG_OPTIONS = [
  { label: "English (US)", code: "en-US" },
  { label: "Hindi (IN)", code: "hi-IN" },
  { label: "Tamil (IN)", code: "ta-IN" },
];

const VoiceMailBot: React.FC = () => {
  const [listening, setListening] = useState(false);
  const [recording, setRecording] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [aiResponse, setAiResponse] = useState("");
  const [language, setLanguage] = useState(LANG_OPTIONS[0].code);
  const recognitionRef = useRef<any>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {}
      }
    };
  }, []);

  const startRecognition = async () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("SpeechRecognition not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = language;
    recognition.interimResults = true;
    recognition.continuous = true;
    recognition.onresult = (event: any) => {
      let interim = "";
      let final = "";
      for (let i = event.resultIndex; i < event.results.length; ++i) {
        const res = event.results[i];
        if (res.isFinal) final += res[0].transcript;
        else interim += res[0].transcript;
      }
      setTranscript((t) => (final ? t + " " + final : t));
    };
    recognition.onerror = (e: any) => {
      console.error("Recognition error", e);
    };
    recognition.onend = () => {
      setListening(false);
    };
    recognitionRef.current = recognition;
    recognition.start();
    setListening(true);
  };

  const stopRecognition = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      recognitionRef.current = null;
    }
    setListening(false);
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mr = new MediaRecorder(stream);
      audioChunksRef.current = [];
      mr.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) audioChunksRef.current.push(e.data);
      };
      mr.onstop = () => {
        const blob = new Blob(audioChunksRef.current, { type: "audio/webm" });
        const url = URL.createObjectURL(blob);
        setAudioUrl(url);
      };
      mediaRecorderRef.current = mr;
      mr.start();
      setRecording(true);
    } catch (err) {
      console.error("Microphone error", err);
      alert("Could not access microphone.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
      mediaRecorderRef.current.stop();
      mediaRecorderRef.current = null;
    }
    setRecording(false);
  };

  const sendToAi = async () => {
    if (!transcript || transcript.trim().length === 0) {
      alert("No transcript to analyze.");
      return;
    }
    setAiResponse("Analyzing...");
    try {
      const res = await analyzeMoodEntry(transcript);
      setAiResponse(res);
    } catch (err) {
      console.error(err);
      setAiResponse("Error calling AI. Check API key and network.");
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-4">
      <h2 className="text-lg font-semibold mb-3">Voice Mail Chat Bot</h2>

      <div className="mb-3">
        <label className="block text-sm text-muted-foreground mb-1">Language</label>
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="border px-2 py-1 rounded"
        >
          {LANG_OPTIONS.map((o) => (
            <option key={o.code} value={o.code}>
              {o.label}
            </option>
          ))}
        </select>
      </div>

      <div className="flex gap-2 mb-3">
        <button
          onClick={() => (listening ? stopRecognition() : startRecognition())}
          className="px-3 py-2 rounded bg-primary text-white"
        >
          {listening ? "Stop Listening" : "Start Listening"}
        </button>

        <button
          onClick={() => (recording ? stopRecording() : startRecording())}
          className="px-3 py-2 rounded bg-secondary text-white"
        >
          {recording ? "Stop Recording" : "Record Audio"}
        </button>

        <button onClick={sendToAi} className="px-3 py-2 rounded border">
          Analyze Transcript
        </button>
      </div>

      <div className="mb-3">
        <label className="block text-sm text-muted-foreground mb-1">Transcript</label>
        <textarea
          value={transcript}
          onChange={(e) => setTranscript(e.target.value)}
          rows={6}
          className="w-full border rounded p-2"
        />
      </div>

      <div className="mb-3">
        <label className="block text-sm text-muted-foreground mb-1">AI Response</label>
        <div className="min-h-[80px] p-2 border rounded bg-muted">
          {aiResponse || "No analysis yet."}
        </div>
      </div>

      {audioUrl && (
        <div className="mb-3">
          <label className="block text-sm text-muted-foreground mb-1">Recorded Audio</label>
          <audio controls src={audioUrl} className="w-full" />
          <div className="mt-2">
            <a href={audioUrl} download="voicemail.webm" className="text-primary underline">
              Download recording
            </a>
          </div>
        </div>
      )}
    </div>
  );
};

export default VoiceMailBot;
