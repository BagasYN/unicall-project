import { socket } from "../services/socket";
import { speakText } from "../utils/speech";

const quickPhrases = [
  "Saya ingin bertanya",
  "Tolong ulangi",
  "Saya belum paham",
  "Saya butuh bantuan",
  "Terima kasih",
  "Saya ingin minum",
  "Saya sakit",
  "Baik, saya mengerti"
];

export default function QuickPhrasePanel({ user }) {
  function sendQuickPhrase(text) {
    if (socket.connected) {
      socket.emit("chat-message", {
        roomId: user.roomCode,
        message: text
      });
    }

    speakText(text);
  }

  return (
    <div className="quick-phrase-panel">
      <div className="quick-phrase-header">
        <strong>Kalimat Cepat</strong>
        <span>ke suara</span>
      </div>

      <div className="quick-phrase-grid">
        {quickPhrases.map((phrase) => (
          <button key={phrase} type="button" onClick={() => sendQuickPhrase(phrase)}>
            {phrase}
          </button>
        ))}
      </div>
    </div>
  );
}
