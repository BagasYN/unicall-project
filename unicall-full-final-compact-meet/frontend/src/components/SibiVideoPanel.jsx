import { useMemo, useState } from "react";
import { sibiWords } from "../data/sibiWords";
import { convertTextToSibi } from "../utils/textToSibi";
import { speakText } from "../utils/speech";

function SibiResultCard({ item }) {
  const [videoError, setVideoError] = useState(false);
  if (!item.found || videoError) {
    return <div className="sibi-word missing"><div className="mini-thumb missing-thumb">Belum Ada</div><strong>{item.displayWord || item.word}</strong></div>;
  }
  return (
    <div className="sibi-word">
      <video className="mini-video" src={item.videoUrl} controls preload="metadata" onError={() => setVideoError(true)} />
      <strong>{item.displayWord || item.word}</strong>
    </div>
  );
}

export default function SibiVideoPanel({ compact = false }) {
  const [inputText, setInputText] = useState("ibu makan");
  const convertedWords = useMemo(() => convertTextToSibi(inputText, sibiWords), [inputText]);
  const foundCount = convertedWords.filter(i => i.found).length;
  const missingWords = convertedWords.filter(i => !i.found).map(i => i.word);

  return (
    <div className="card translator-panel">
      <div className="translator-block">
        <h2>Suara / Teks → Video SIBI</h2>
        <p>Ketik kalimat. Sistem mencari video berdasarkan nama file di folder <strong> public/videos</strong>. Jika ada <strong>ibu.mp4</strong>, kata “ibu” akan keluar.</p>
        <div className="field compact-field">
          <label>Input pesan pengguna dengar</label>
          <textarea rows={3} value={inputText} onChange={(e) => setInputText(e.target.value)} placeholder="Contoh: ibu makan" />
        </div>
        <div className="conversion-result">
          <div className="label">Hasil pemrosesan</div>
          <div className="result-text">{convertedWords.length ? convertedWords.map(i => i.displayWord || i.word).join(" → ") : "Belum ada input"}</div>
          <div className="muted-small">Ditemukan: {foundCount}/{convertedWords.length || 0} kata dari {sibiWords.length} video</div>
        </div>
        <button className="secondary-btn speak-btn" type="button" onClick={() => speakText(inputText)}>Putar Suara dari Teks</button>

        {missingWords.length > 0 && <div className="warning-box">Kata belum ada videonya: <strong>{missingWords.join(", ")}</strong></div>}
        <div className="label spaced">Output video SIBI</div>
        <div className="sibi-output">
          {convertedWords.length ? convertedWords.map((item, index) => <SibiResultCard key={`${item.word}-${index}`} item={item} />) : <div className="empty-output">Masukkan teks untuk melihat rangkaian video SIBI.</div>}
        </div>
      </div>
      {!compact && (
        <div className="translator-block">
          <h2>Cara menambah video</h2>
          <p>Masukkan semua video ke <strong>public/videos</strong>, lalu jalankan <strong>npm run sync-videos</strong>. Semua video akan terbaca otomatis.</p>
          <div className="messages"><div className="message blue"><strong>Contoh</strong>ibu.mp4 → kata “ibu” • terima-kasih.mp4 → kata “terima kasih”</div></div>
        </div>
      )}
    </div>
  );
}
