export default function RoomHeader({ mode, roomCode, onExit, participantCount = 1 }) {
  const title = mode === "deaf" ? "Mode Pengguna Tunarungu" : "Mode Pengguna Dengar";

  return (
    <header className="room-header">
      <div className="room-title">
        <div className="logo">UC</div>
        <div>
          <h1>Room UNICALL - {title}</h1>
          {/* Ini yang bikin angka 4-nya hilang dan jadi dinamis */}
          <p>Room: {roomCode} • {participantCount} peserta terhubung</p>
        </div>
      </div>

      <div className="room-actions">
        <span className="badge green">Terhubung</span>
        {/* Ini juga kita ubah jadi dinamis */}
        <span className="badge">{participantCount} Peserta</span>
        <button className="small-btn" onClick={onExit}>
          Keluar
        </button>
      </div>
    </header>
  );
}