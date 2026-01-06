import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import io from "socket.io-client";
import Peer from "simple-peer";

const socket = io("http://localhost:5001");

function MeetingRoom() {
  const { roomId } = useParams();

  const localVideoRef = useRef(null);
  const remoteVideoRef = useRef(null);
  const peerRef = useRef(null);
  const streamRef = useRef(null);

  const [cameraOn, setCameraOn] = useState(false);
  const [micOn, setMicOn] = useState(false);

  // 🎥 CAMERA ON
  const startCamera = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: true,
      audio: true,
    });

    streamRef.current = stream;
    localVideoRef.current.srcObject = stream;
    setCameraOn(true);
    setMicOn(true);

    socket.emit("join-room", roomId);

    socket.on("user-joined", () => {
      createPeer(stream, true);
    });

    socket.on("signal", ({ signal }) => {
      if (!peerRef.current) {
        createPeer(stream, false);
      }
      peerRef.current.signal(signal);
    });
  };

  // 🎥 CAMERA OFF
  const stopCamera = () => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    peerRef.current?.destroy();
    peerRef.current = null;
    setCameraOn(false);
    setMicOn(false);
  };

  // 🎤 MIC TOGGLE
  const toggleMic = () => {
    if (!streamRef.current) return;
    streamRef.current.getAudioTracks().forEach((t) => {
      t.enabled = !micOn;
    });
    setMicOn(!micOn);
  };

  // 🔗 CREATE PEER
  const createPeer = (stream, initiator) => {
    const peer = new Peer({
      initiator,
      trickle: false,
      stream,
    });

    peer.on("signal", (signal) => {
      socket.emit("signal", signal);
    });

    peer.on("stream", (remoteStream) => {
      remoteVideoRef.current.srcObject = remoteStream;
    });

    peerRef.current = peer;
  };

  useEffect(() => {
    return () => stopCamera();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Meeting Room: {roomId}</h2>

      {/* VIDEO GRID */}
      <div style={{ display: "flex", gap: 10, marginBottom: 12 }}>
        <video
          ref={localVideoRef}
          autoPlay
          muted
          style={{ width: 300, background: "black" }}
        />
        <video
          ref={remoteVideoRef}
          autoPlay
          style={{ width: 300, background: "black" }}
        />
      </div>

      {/* CONTROLS */}
      <div style={{ display: "flex", gap: 10 }}>
        {!cameraOn ? (
          <button onClick={startCamera}>Camera ON</button>
        ) : (
          <button onClick={stopCamera}>Camera OFF</button>
        )}

        <button onClick={toggleMic} disabled={!cameraOn}>
          {micOn ? "Mic OFF" : "Mic ON"}
        </button>
      </div>
    </div>
  );
}

export default MeetingRoom;
