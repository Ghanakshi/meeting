import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function JoinMeeting() {
  const [roomId, setRoomId] = useState("");
  const navigate = useNavigate();
<h1 className="text-2xl font-bold">MEETING ROOM TEST</h1>

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-6 rounded-xl shadow w-full max-w-sm">
        <h2 className="text-xl font-bold mb-4 text-center">Join Meeting</h2>

        <input
          className="w-full border p-2 rounded"
          placeholder="Enter Meeting ID"
          value={roomId}
          onChange={(e) => setRoomId(e.target.value)}
        />

        <button
          onClick={() => navigate(`/meeting/${roomId}`)}
          className="w-full mt-4 bg-blue-600 text-white py-2 rounded"
        >
          Join
        </button>
      </div>
    </div>
  );
}
