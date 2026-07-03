import { useMemo, useState } from "react";
import { sibiWords } from "../data/sibiWords";

function DictionaryVideo({ item }) {
  const [videoError, setVideoError] = useState(false);
  if (videoError) return <div className="video-thumb fallback-thumb">Video tidak terbaca</div>;
  return <video className="dictionary-video" src={item.videoUrl} controls preload="metadata" onError={() => setVideoError(true)} />;
}

export default function Dictionary() {
  const [query, setQuery] = useState("");
  const filteredWords = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return sibiWords;
    return sibiWords.filter(item => item.word.toLowerCase().includes(q) || item.fileName?.toLowerCase().includes(q));
  }, [query]);

  return (
    <section className="section">
      <div className="container">
        <div className="section-title">
          <h2>Kamus SIBI</h2>
          <p>Semua video di folder <strong>public/videos</strong> akan ditampilkan otomatis. Nama file menjadi nama kosakata. Contoh: <strong>ibu.mp4</strong> tampil sebagai kata <strong>ibu</strong>.</p>
        </div>
        <section className="card dictionary-main dictionary-full">
          <div className="dict-tools">
            <div><span className="badge green">{sibiWords.length} Video Terbaca</span><span className="badge">Nama File = Kata</span></div>
            <input className="search-input" placeholder="Cari kata atau nama file..." value={query} onChange={(e) => setQuery(e.target.value)} />
          </div>
          {filteredWords.length === 0 ? <div className="empty-output">Tidak ada video yang cocok dengan pencarian.</div> : (
            <div className="dict-grid">
              {filteredWords.map(item => (
                <div className="dict-card" key={item.id}>
                  <DictionaryVideo item={item} />
                  <div className="dict-info"><strong>{item.displayWord || item.word}</strong><span>{item.fileName}</span></div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </section>
  );
}
