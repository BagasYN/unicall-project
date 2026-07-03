export function speakText(text) {
  if (!text || !text.trim()) return;

  if (!("speechSynthesis" in window)) {
    alert("Browser ini belum mendukung Text-to-Speech.");
    return;
  }

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "id-ID";
  utterance.rate = 0.95;
  utterance.pitch = 1;

  window.speechSynthesis.speak(utterance);
}
