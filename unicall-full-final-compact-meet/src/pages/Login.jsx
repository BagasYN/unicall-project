export default function Login({ user, setUser, onEnterRoom }) {
  function updateField(field, value) {
    setUser((current) => ({ ...current, [field]: value }));
  }

  return (
    <section className="section">
      <div className="container">
        <aside className="card login-card centered">
          <h2>Masuk ke UNICALL</h2>
          <p>Masukkan nama, kode room, lalu pilih mode tampilan sesuai kebutuhan pengguna.</p>

          <div className="field">
            <label htmlFor="username">Nama pengguna</label>
            <input
              id="username"
              value={user.name}
              onChange={(event) => updateField("name", event.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="roomCode">Kode room</label>
            <input
              id="roomCode"
              value={user.roomCode}
              onChange={(event) => updateField("roomCode", event.target.value)}
            />
          </div>

          <div className="field">
            <label>Mode pengguna</label>
            <div className="mode-box">
              <label className={`mode-item ${user.mode === "deaf" ? "active" : ""}`}>
                <input
                  type="radio"
                  name="mode"
                  value="deaf"
                  checked={user.mode === "deaf"}
                  onChange={() => updateField("mode", "deaf")}
                />
                <div>
                  <div className="mode-title">Pengguna Tunarungu</div>
                  <div className="mode-desc">
                    Tampilan memprioritaskan video peserta, chat, dan panel suara ke video SIBI.
                  </div>
                </div>
              </label>

              <label className={`mode-item ${user.mode === "hearing" ? "active" : ""}`}>
                <input
                  type="radio"
                  name="mode"
                  value="hearing"
                  checked={user.mode === "hearing"}
                  onChange={() => updateField("mode", "hearing")}
                />
                <div>
                  <div className="mode-title">Pengguna Dengar</div>
                  <div className="mode-desc">
                    Tampilan memprioritaskan video peserta dan area chat.
                  </div>
                </div>
              </label>
            </div>
          </div>

          <button className="primary-btn full" onClick={onEnterRoom}>
            Masuk Video Call
          </button>

          <div className="login-note">
            Login dipisahkan dari Beranda agar halaman Beranda fokus menjelaskan latar belakang dan konsep UNICALL.
          </div>
        </aside>
      </div>
    </section>
  );
}
