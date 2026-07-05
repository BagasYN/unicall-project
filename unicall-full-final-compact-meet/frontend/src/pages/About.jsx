export default function About() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-title">
          <h2>Tentang Kami</h2>
          <p>
            UNICALL dirancang sebagai web komunikasi inklusif yang membantu pengguna
            tunarungu dan pengguna dengar berada dalam ruang komunikasi digital yang lebih setara.
          </p>
        </div>

        <div className="about-grid">
          <div className="card about-box">
            <h3>Tujuan</h3>
            <p>
              Membantu komunikasi video call agar tidak hanya bergantung pada suara dan teks.
              Melalui video SIBI, pesan dari pengguna dengar dapat diterima secara visual oleh
              pengguna tunarungu.
            </p>
          </div>

          <div className="card about-box">
            <h3>Nilai Utama</h3>
            <p>
              UNICALL menempatkan aksesibilitas sebagai dasar desain. Perbedaan kebutuhan pengguna
              tidak dipaksa masuk ke tampilan yang sama, tetapi diberi mode yang sesuai.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
