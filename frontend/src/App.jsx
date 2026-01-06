import { useEffect, useRef, useState } from "react";

export default function App() {
  const recogRef = useRef(null);

  const [micOn, setMicOn] = useState(false);
  const [speechText, setSpeechText] = useState("");

  const [chatInput, setChatInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [warning, setWarning] = useState("");

  /* ================= MIC → SPEECH ================= */
  useEffect(() => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      alert("Speech Recognition not supported in this browser");
      return;
    }

    const r = new SR();
    r.lang = "en-IN";
    r.continuous = true;
    r.interimResults = false;

    r.onresult = async (e) => {
      const last = e.results[e.results.length - 1];
      if (!last.isFinal) return;

      const text = last[0].transcript.toLowerCase();
      setSpeechText(text);

      try {
        const res = await fetch("http://127.0.0.1:5001/ai/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text }),
        });

        const data = await res.json();

        if (data.profanity_detected) {
          r.stop();
          setMicOn(false);
          setWarning("🚨 Profanity detected in speech. Mic muted.");
        }
      } catch {
        setWarning("⚠️ AI service not reachable");
      }
    };

    recogRef.current = r;
  }, []);

  const toggleMic = () => {
    setWarning("");
    if (micOn) {
      recogRef.current.stop();
      setMicOn(false);
    } else {
      recogRef.current.start();
      setMicOn(true);
    }
  };

  /* ================= CHAT ================= */
  const sendMessage = async () => {
    if (!chatInput.trim()) return;

    const msg = chatInput;
    setChatInput("");
    setWarning("");

    // optimistic UI (message shows first)
    setMessages((prev) => [...prev, msg]);

    try {
      const res = await fetch("http://127.0.0.1:5001/ai/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: msg }),
      });

      const data = await res.json();

      if (data.profanity_detected) {
        // rollback last message
        setMessages((prev) => prev.slice(0, -1));
        setWarning("🚫 Abusive message blocked by AI.");
      }
    } catch {
      setWarning("⚠️ AI check failed, message shown.");
    }
  };

  /* ================= UI ================= */
  return (
    <div style={{ padding: 30, fontFamily: "Arial" }}>
      <h2>SAFE CHAT + SPEECH MODERATION (FINAL DEMO)</h2>

      {/* MIC */}
      <button type="button" onClick={toggleMic}>
        {micOn ? "Mic OFF" : "Mic ON"}
      </button>

      <p>
        <b>Heard:</b> {speechText || "—"}
      </p>

      <hr />

      {/* CHAT */}
      <div style={{ width: 350 }}>
        <strong>Chat</strong>

        <div
          style={{
            border: "2px solid green",
            height: 150,
            padding: 8,
            overflowY: "auto",
            margin: "10px 0",
          }}
        >
          {messages.map((m, i) => (
            <div key={i}>• {m}</div>
          ))}
        </div>

        <input
          value={chatInput}
          onChange={(e) => setChatInput(e.target.value)}
          placeholder="Type message"
          style={{ width: "100%", marginBottom: 8 }}
        />

        <button type="button" onClick={sendMessage} style={{ width: "100%" }}>
          Send
        </button>
      </div>

      {warning && (
        <div style={{ marginTop: 12, color: "red", fontWeight: "bold" }}>
          {warning}
        </div>
      )}
    </div>
  );
}
