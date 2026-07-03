export default function RoomHeader({ mode, roomCode, onExit }) {
  const title = mode === "deaf" ? "Mode Pengguna Tunarungu" : "Mode Pengguna Dengar";

  return (
    <header className="room-header">
      <div className="room-title">
        <div className="logo">UC</div>
        <div>
          <h1>Room UNICALL - {title}</h1>
          <p>Room: {roomCode} • 4 peserta terhubung</p>
        </div>
      </div>

      <div className="room-actions">
        <span className="badge green">Terhubung</span>
        <span className="badge">4 Peserta</span>
        <button className="small-btn" onClick={onExit}>
          Keluar
        </button>
      </div>
    </header>
  );
}
