//VideoCall.jsx
import { useEffect, useRef, useState } from "react";
import { socket } from "../services/socket";
import SibiOverlay from "./SibiOverlay";

const rtcConfig = {
  iceServers: [
    { urls: "stun:stun.l.google.com:19302" },
    { urls: "stun:stun1.l.google.com:19302" }
  ]
};

function VideoTile({ stream, name, role, mode, isLocal, sibiText }) {
  const videoRef = useRef(null);
  const shouldShowSibiOverlay = mode === "hearing" && Boolean(sibiText);

  useEffect(() => {
    if (videoRef.current && stream) videoRef.current.srcObject = stream;
  }, [stream]);

  return (
    <div className="meet-video-tile">
      <video ref={videoRef} autoPlay playsInline muted={isLocal} className="meet-video" />

      {!stream && (
        <div className="meet-video-placeholder">
          {(name || "U").slice(0, 1).toUpperCase()}
        </div>
      )}

      {shouldShowSibiOverlay && <SibiOverlay text={sibiText} />}

      <div className="meet-namebar">
        <div>
          <strong>{name}</strong>
          <small>{role}</small>
        </div>
        <span>{isLocal ? "Anda" : "Live"}</span>
      </div>
    </div>
  );
}

export default function VideoCall({ user, latestHearingMessage = "", onParticipantCountChange }) {
  const localStreamRef = useRef(null);
  const peersRef = useRef({});
  const remoteInfoRef = useRef({});

  const [localStream, setLocalStream] = useState(null);
  const [remoteStreams, setRemoteStreams] = useState([]);
  const [status, setStatus] = useState("Menyiapkan kamera...");
  const [cameraOn, setCameraOn] = useState(true);
  const [micOn, setMicOn] = useState(true);

  function upsertRemoteStream(socketId, stream) {
    setRemoteStreams((current) => {
      const info = remoteInfoRef.current[socketId] || {};
      const exists = current.some((item) => item.socketId === socketId);

      if (exists) {
        return current.map((item) =>
          item.socketId === socketId
            ? { ...item, stream, name: info.name || item.name, mode: info.mode || item.mode }
            : item
        );
      }

      return [
        ...current,
        {
          socketId,
          stream,
          name: info.name || "Peserta",
          mode: info.mode || "unknown"
        }
      ];
    });
  }

  function removeRemoteStream(socketId) {
    setRemoteStreams((current) => current.filter((item) => item.socketId !== socketId));
  }

  function createPeerConnection(remoteSocketId) {
    if (peersRef.current[remoteSocketId]) return peersRef.current[remoteSocketId];

    const peer = new RTCPeerConnection(rtcConfig);
    const localStream = localStreamRef.current;

    if (localStream) {
      localStream.getTracks().forEach((track) => peer.addTrack(track, localStream));
    }

    peer.onicecandidate = (event) => {
      if (event.candidate) {
        socket.emit("ice-candidate", {
          to: remoteSocketId,
          candidate: event.candidate
        });
      }
    };

    peer.ontrack = (event) => {
      const [remoteStream] = event.streams;
      upsertRemoteStream(remoteSocketId, remoteStream);
    };

    peer.onconnectionstatechange = () => {
      if (["failed", "disconnected", "closed"].includes(peer.connectionState)) {
        peer.close();
        delete peersRef.current[remoteSocketId];
        removeRemoteStream(remoteSocketId);
      }
    };

    peersRef.current[remoteSocketId] = peer;
    return peer;
  }

  async function callUser(remoteUser) {
    remoteInfoRef.current[remoteUser.socketId] = {
      name: remoteUser.name,
      mode: remoteUser.mode
    };

    const peer = createPeerConnection(remoteUser.socketId);
    const offer = await peer.createOffer();
    await peer.setLocalDescription(offer);

    socket.emit("offer", {
      to: remoteUser.socketId,
      offer
    });
  }

  useEffect(() => {
    let active = true;

    async function start() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: true
        });

        if (!active) return;

        localStreamRef.current = stream;
        setLocalStream(stream);

        if (!socket.connected) socket.connect();

        socket.emit("join-room", {
          roomId: user.roomCode,
          name: user.name,
          mode: user.mode
        });

        setStatus("Terhubung");
      } catch (error) {
        console.error(error);
        setStatus("Kamera/mikrofon belum diizinkan.");
      }
    }

    start();

    socket.on("existing-users", async (users) => {
      for (const remoteUser of users) await callUser(remoteUser);
    });

    socket.on("user-joined", (remoteUser) => {
      remoteInfoRef.current[remoteUser.socketId] = {
        name: remoteUser.name,
        mode: remoteUser.mode
      };
      setStatus(`${remoteUser.name} bergabung`);
    });

    socket.on("offer", async ({ from, offer, name, mode }) => {
      remoteInfoRef.current[from] = { name, mode };

      const peer = createPeerConnection(from);
      await peer.setRemoteDescription(new RTCSessionDescription(offer));

      const answer = await peer.createAnswer();
      await peer.setLocalDescription(answer);

      socket.emit("answer", { to: from, answer });
    });

    socket.on("answer", async ({ from, answer }) => {
      const peer = peersRef.current[from];
      if (peer) await peer.setRemoteDescription(new RTCSessionDescription(answer));
    });

    socket.on("ice-candidate", async ({ from, candidate }) => {
      const peer = peersRef.current[from];
      if (peer && candidate) {
        try {
          await peer.addIceCandidate(new RTCIceCandidate(candidate));
        } catch (error) {
          console.error("ICE error:", error);
        }
      }
    });

    socket.on("user-left", ({ socketId }) => {
      if (peersRef.current[socketId]) {
        peersRef.current[socketId].close();
        delete peersRef.current[socketId];
      }
      removeRemoteStream(socketId);
    });

    return () => {
      active = false;
      Object.values(peersRef.current).forEach((peer) => peer.close());
      peersRef.current = {};
      localStreamRef.current?.getTracks().forEach((track) => track.stop());

      socket.off("existing-users");
      socket.off("user-joined");
      socket.off("offer");
      socket.off("answer");
      socket.off("ice-candidate");
      socket.off("user-left");
      socket.disconnect();
    };
  }, [user.roomCode, user.name, user.mode]);

  useEffect(() => {
    if (onParticipantCountChange) {
      onParticipantCountChange(remoteStreams.length + 1);
    }
  }, [remoteStreams.length, onParticipantCountChange]);

  function toggleCamera() {
    const next = !cameraOn;
    setCameraOn(next);
    localStreamRef.current?.getVideoTracks().forEach((track) => (track.enabled = next));
  }

  function toggleMic() {
    const next = !micOn;
    setMicOn(next);
    localStreamRef.current?.getAudioTracks().forEach((track) => (track.enabled = next));
  }

  const localRole = user.mode === "deaf" ? "Pengguna Tunarungu" : "Pengguna Dengar";

  return (
    <div className="meet-stage">
      <div className="meet-stage-header">
        <div>
          <h2>UNICALL Room</h2>
          <p>{status} • {remoteStreams.length + 1} peserta</p>
        </div>
      </div>

      <div className={`meet-grid count-${remoteStreams.length + 1}`}>
        <VideoTile
          stream={localStream}
          name={user.name || "Anda"}
          role={localRole}
          mode={user.mode}
          isLocal
          sibiText={user.mode === "hearing" ? latestHearingMessage : ""}
        />

        {remoteStreams.map((item) => (
          <VideoTile
            key={item.socketId}
            stream={item.stream}
            name={item.name}
            role={item.mode === "deaf" ? "Pengguna Tunarungu" : "Pengguna Dengar"}
            mode={item.mode}
            sibiText={item.mode === "hearing" ? latestHearingMessage : ""}
          />
        ))}
      </div>

      <div className="meet-controls">
        <button onClick={toggleMic}>{micOn ? "Matikan Mikrofon" : "Nyalakan Mikrofon"}</button>
        <button onClick={toggleCamera}>{cameraOn ? "Matikan Kamera" : "Nyalakan Kamera"}</button>
      </div>
    </div>
  );
}
