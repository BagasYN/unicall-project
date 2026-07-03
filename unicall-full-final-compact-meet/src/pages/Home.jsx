import bannerImage from "../assets/unicall-dashboard-banner.png";

export default function Home({ setPage }) {
  return (
    <main className="landing-section">
      <div className="container">
        <section
          className="dashboard-visual"
          style={{ backgroundImage: `linear-gradient(90deg, rgba(6,27,64,.96) 0%, rgba(8,41,94,.86) 32%, rgba(8,41,94,.28) 55%, rgba(8,41,94,.02) 72%), url(${bannerImage})` }}
        >
          <div className="dashboard-copy">
            <div className="label-pill">Komunikasi Inklusif</div>
            <h1>
              Menghubungkan Suara dan <span>SIBI</span> dalam Satu Ruang
            </h1>
            <p>
              UNICALL adalah web video call inklusif yang membantu pengguna
              tunarungu dan pengguna dengar berkomunikasi melalui tampilan video,
              chat, dan konversi suara menjadi video SIBI.
            </p>
            <div className="dashboard-actions">
              <button className="hero-primary" onClick={() => setPage("login")}>
                Masuk Room
              </button>
              <button className="hero-secondary" onClick={() => setPage("dictionary")}>
                Lihat Kamus SIBI
              </button>
            </div>
          </div>
        </section>

        <section className="card hero text-hero">
          <div>
            <span className="badge">Tentang UNICALL</span>
            <h1>Latar belakang dan gagasan utama</h1>
            <p>
              Teknologi komunikasi digital masih banyak bergantung pada suara dan
              teks. Kondisi ini belum sepenuhnya ramah bagi pengguna tunarungu,
              terutama ketika komunikasi berlangsung dalam video call atau
              percakapan daring yang menuntut respons cepat.
            </p>
            <p>
              UNICALL menawarkan ruang komunikasi yang lebih inklusif. Pesan dari
              pengguna dengar dapat diubah menjadi rangkaian video SIBI per kata
              dari database, sementara pengguna dengar tetap dapat berinteraksi
              melalui video dan chat tanpa harus menguasai SIBI terlebih dahulu.
            </p>
          </div>

          <div className="hero-list">
            <div className="hero-item">
              <div className="plain-icon">01</div>
              <strong>Masalah</strong>
              <span>
                Video call dan chat belum selalu menyediakan akses visual berbasis
                bahasa isyarat bagi pengguna tunarungu.
              </span>
            </div>
            <div className="hero-item">
              <div className="plain-icon">02</div>
              <strong>Solusi</strong>
              <span>
                Suara atau pesan pengguna dengar diproses menjadi video SIBI per
                kata dari database aplikasi.
              </span>
            </div>
            <div className="hero-item">
              <div className="plain-icon">03</div>
              <strong>Tujuan</strong>
              <span>
                Membangun ruang komunikasi digital yang lebih setara, sederhana,
                dan mudah digunakan.
              </span>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
