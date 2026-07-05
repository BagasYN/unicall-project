// HearingRoom.jsx

import { useState } from "react";
import RoomHeader from "../components/RoomHeader";
import VideoCall from "../components/VideoCall";
import ChatPanel from "../components/ChatPanel";
import "../uiRoomCompact.css";

export default function HearingRoom({ user, onExit }) {
  const [latestHearingMessage, setLatestHearingMessage] = useState("");
  const [participantCount, setParticipantCount] = useState(1);
  

  return (
    <section className="meet-room-page">
      <div className="meet-room-shell">
                <RoomHeader 
          mode="hearing" 
          roomCode={user.roomCode} 
          onExit={onExit} 
          participantCount={participantCount} 
        />

        <div className="meet-room-note">
          <strong>Mode Pengguna Dengar</strong>
          <span>Suara yang terdeteksi akan dikirim ke chat dan tampil sebagai video SIBI kecil.</span>
        </div>

        <main className="meet-layout">
          <VideoCall 
            user={user} 
            latestHearingMessage={latestHearingMessage} 
            onParticipantCountChange={setParticipantCount} 
          />

          <aside className="meet-side">
            <ChatPanel
              title="Chat"
              user={user}
              onLatestHearingMessage={setLatestHearingMessage}
            />
          </aside>
        </main>
      </div>
    </section>
  );
}