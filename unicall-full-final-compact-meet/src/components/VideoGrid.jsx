import { participants } from "../data/participants";

export default function VideoGrid({ currentMode }) {
  return (
    <div className="card video-panel">
      <div className="video-panel-head">
        <h2>Video Peserta yang Bergabung</h2>
        <span className="badge green">Aktif</span>
      </div>

      <div className="video-grid">
        {participants.map((participant) => {
          const isCurrent =
            (currentMode === "deaf" && participant.role === "Pengguna Tunarungu") ||
            (currentMode === "hearing" && participant.role === "Pengguna Dengar");

          return (
            <div className="video-box" key={participant.id}>
              <span className={`video-tag ${isCurrent ? "green" : participant.status === "Berbicara" ? "orange" : ""}`}>
                {isCurrent ? "Anda" : participant.status}
              </span>
              <div className="video-initial">{participant.initial}</div>
              <div className="video-name">
                <div>
                  <strong>{participant.name}</strong>
                  <small>{participant.role}</small>
                </div>
                <span>{participant.role === "Pengguna Tunarungu" ? "SIBI" : "VID"}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
