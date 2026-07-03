import { useEffect, useRef, useState } from "react";
import { socket } from "../services/socket";
import { speakText } from "../utils/speech";

function getSpeechRecognition() {
  return window.SpeechRecognition || window.webkitSpeechRecognition || null;
}

export default function ChatPanel({ title = "Chat", user, onLatestHearingMessage }) {
  const [messages, setMessages] = useState([
    { id: 1, senderName: "Sistem", text: "Room siap digunakan.", senderMode: "system" }
  ]);
  const [draft, setDraft] = useState("");
  const [isAlwaysListening, setIsAlwaysListening] = useState(false);
  const [voiceStatus, setVoiceStatus] = useState("Deteksi suara nonaktif");

  const recognitionRef = useRef(null);
  const shouldListenRef = useRef(false);
  const lastSentTextRef = useRef("");
  const restartTimeoutRef = useRef(null);

  const isHearingMode = user?.mode === "hearing";

  useEffect(() => {
    function handleMessage(message) {
      setMessages((current) => [...current, message]);

      if (message.senderMode === "hearing" && typeof onLatestHearingMessage === "function") {
        onLatestHearingMessage(message.text);
      }

      if (isHearingMode && message.senderMode === "deaf") {
        setTimeout(() => speakText(message.text), 250);
      }
    }

    socket.on("chat-message", handleMessage);
    return () => socket.off("chat-message", handleMessage);
  }, [onLatestHearingMessage, isHearingMode]);

  useEffect(() => {
    return () => {
      shouldListenRef.current = false;
      clearTimeout(restartTimeoutRef.current);
      recognitionRef.current?.stop();
    };
  }, []);

  function emitMessage(text) {
    const cleanText = text.trim();
    if (!cleanText) return;

    if (isHearingMode && cleanText.toLowerCase() === lastSentTextRef.current.toLowerCase()) {
      return;
    }

    if (isHearingMode) {
      lastSentTextRef.current = cleanText;
    }

    if (socket.connected) {
      socket.emit("chat-message", {
        roomId: user.roomCode,
        message: cleanText
      });
    } else {
      const localMessage = {
        id: Date.now(),
        senderName: user.name || "Anda",
        senderMode: user.mode,
        text: cleanText
      };

      setMessages((current) => [...current, localMessage]);

      if (user.mode === "hearing" && typeof onLatestHearingMessage === "function") {
        onLatestHearingMessage(cleanText);
      }

      if (user.mode === "deaf") {
        speakText(cleanText);
      }
    }
  }

  function sendMessage() {
    const text = draft.trim();
    if (!text || text === "Mendengarkan...") return;
    emitMessage(text);
    setDraft("");
  }

  function createRecognition() {
    const SpeechRecognition = getSpeechRecognition();

    if (!SpeechRecognition) {
      alert("Browser ini belum mendukung Speech-to-Text. Gunakan Chrome atau Edge.");
      return null;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "id-ID";
    recognition.interimResults = true;
    recognition.continuous = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setVoiceStatus("Mendengarkan suara...");
      setDraft((current) => current || "Mendengarkan...");
    };

    recognition.onresult = (event) => {
      let finalText = "";
      let interimText = "";

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript.trim();

        if (event.results[i].isFinal) {
          finalText += transcript;
        } else {
          interimText += transcript;
        }
      }

      if (interimText) {
        setDraft(interimText);
      }

      if (finalText) {
        setDraft("");
        setVoiceStatus(`Terdeteksi: "${finalText}"`);
        emitMessage(finalText);
      }
    };

    recognition.onerror = (event) => {
      console.error("Speech recognition error:", event.error);

      if (event.error === "not-allowed") {
        shouldListenRef.current = false;
        setIsAlwaysListening(false);
        setVoiceStatus("Izin mikrofon ditolak.");
        alert("Izin mikrofon ditolak. Izinkan mikrofon di browser.");
        return;
      }

      if (event.error === "no-speech") {
        setVoiceStatus("Belum ada suara, tetap mendengarkan...");
      } else {
        setVoiceStatus(`Gangguan deteksi suara: ${event.error}`);
      }
    };

    recognition.onend = () => {
      recognitionRef.current = null;

      if (shouldListenRef.current) {
        restartTimeoutRef.current = setTimeout(() => {
          startRecognitionLoop();
        }, 450);
      } else {
        setVoiceStatus("Deteksi suara nonaktif");
        setDraft((current) => (current === "Mendengarkan..." ? "" : current));
      }
    };

    return recognition;
  }

  function startRecognitionLoop() {
    if (!shouldListenRef.current) return;
    if (recognitionRef.current) return;

    const recognition = createRecognition();
    if (!recognition) return;

    recognitionRef.current = recognition;

    try {
      recognition.start();
    } catch (error) {
      console.error(error);
      recognitionRef.current = null;
    }
  }

  function toggleAlwaysListening() {
    if (!isHearingMode) return;

    const next = !isAlwaysListening;
    setIsAlwaysListening(next);
    shouldListenRef.current = next;

    if (next) {
      lastSentTextRef.current = "";
      startRecognitionLoop();
    } else {
      clearTimeout(restartTimeoutRef.current);
      recognitionRef.current?.stop();
      recognitionRef.current = null;
      setDraft("");
      setVoiceStatus("Deteksi suara nonaktif");
    }
  }

  return (
    <div className="meet-chat-panel">
      <div className="meet-chat-header">
        <strong>{title}</strong>
        <span>{messages.length} pesan</span>
      </div>

      {isHearingMode && (
        <div className={`always-listen-box ${isAlwaysListening ? "active" : ""}`}>
          <div>
            <strong>{isAlwaysListening ? "Deteksi suara aktif" : "Deteksi suara mati"}</strong>
            <span>{voiceStatus}</span>
          </div>
          <button type="button" onClick={toggleAlwaysListening}>
            {isAlwaysListening ? "Matikan" : "Aktifkan"}
          </button>
        </div>
      )}

      <div className="meet-messages">
        {messages.map((message) => (
          <div
            className={`meet-message ${
              message.senderMode === "deaf"
                ? "green"
                : message.senderMode === "system"
                ? "gray"
                : "blue"
            }`}
            key={message.id}
          >
            <div className="meet-message-top">
              <strong>{message.senderName}</strong>
              <button type="button" onClick={() => speakText(message.text)}>
                Suara
              </button>
            </div>
            <p>{message.text}</p>
          </div>
        ))}
      </div>

      <div className="meet-chat-input">
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder={
            isHearingMode ? "Deteksi suara aktif akan mengirim otomatis..." : "Tulis pesan..."
          }
          onKeyDown={(event) => {
            if (event.key === "Enter") sendMessage();
          }}
        />
        <button onClick={sendMessage}>Kirim</button>
      </div>
    </div>
  );
}
