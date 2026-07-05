//DeafRoom.jsx

import { useState } from "react";
import RoomHeader from "../components/RoomHeader";
import VideoCall from "../components/VideoCall";
import ChatPanel from "../components/ChatPanel";
import QuickPhrasePanel from "../components/QuickPhrasePanel";
import "../quickPhraseStyles.css";
import "../uiRoomCompact.css";

export default function DeafRoom({ user, onExit }) {
  const [latestHearingMessage, setLatestHearingMessage] = useState("");
  const [participantCount, setParticipantCount] = useState(1);

  return (
    <section className="meet-room-page">
      <div className="meet-room-shell">
        <RoomHeader 
          mode="deaf" 
          roomCode={user.roomCode} 
          onExit={onExit} 
          participantCount={participantCount}
        />
        <div className="meet-room-note">
          <strong>Mode Tunarungu</strong>
          <span>Pesan pengguna dengar menjadi video SIBI. Kalimat cepat akan dibacakan sebagai suara.</span>
        </div>

        <main className="meet-layout">
          
          <VideoCall 
            user={user} 
            latestHearingMessage={latestHearingMessage} 
            onParticipantCountChange={setParticipantCount}
          />
          <aside className="meet-side deaf-side-stack">
            <QuickPhrasePanel user={user} />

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
