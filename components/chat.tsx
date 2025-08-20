"use client";

import { useState, useRef, useEffect } from "react";

interface Message {
  text: string;
  sender: "user" | "bot";
  timestamp: string;
}

export function Chat() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  // Scroll to bottom when a new message arrives
  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Send message to API
  const sendMessage = async () => {
    if (!message.trim()) return;

    const userMessage: Message = {
      text: message,
      sender: "user",
      timestamp: new Date().toLocaleTimeString(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setMessage("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });

      const data = await res.json();

      if (res.ok) {
        const botMessage: Message = {
          text: data.message,
          sender: "bot",
          timestamp: new Date().toLocaleTimeString(),
        };
        setMessages((prev) => [...prev, botMessage]);
        setError("");
      } else {
        setError(data.error);
      }
    } catch {
      setError("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "15px",
        background: "rgba(255, 255, 255, 0.05)",
        backdropFilter: "blur(12px)",
        borderRadius: "25px",
        padding: "25px",
        boxShadow: "0 12px 48px rgba(0,0,0,0.4)",
        flex: 1,
        minHeight: "500px",
      }}
    >
      {/* Chat History */}
      <div
        style={{
          flex: 1,
          overflowY: "auto",
          display: "flex",
          flexDirection: "column",
          gap: "15px",
          paddingRight: "10px",
        }}
      >
        {messages.map((msg, idx) => (
          <div
            key={idx}
            style={{
              alignSelf: msg.sender === "user" ? "flex-end" : "flex-start",
              background:
                msg.sender === "user"
                  ? "linear-gradient(135deg, #6c63ff, #574fff)"
                  : "linear-gradient(135deg, #ff7e5f, #feb47b)",
              color: "#fff",
              padding: "12px 18px",
              borderRadius: "20px",
              maxWidth: "70%",
              wordBreak: "break-word",
              boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
              position: "relative",
              animation: "fadeIn 0.3s ease-in",
            }}
          >
            <span>{msg.text}</span>
            <span
              style={{
                fontSize: "0.7rem",
                opacity: 0.7,
                display: "block",
                marginTop: "3px",
                textAlign: "right",
              }}
            >
              {msg.timestamp}
            </span>
          </div>
        ))}
        <div ref={chatEndRef}></div>
      </div>

      {/* Error Message */}
      {error && (
        <span style={{ color: "red", textAlign: "center" }}>{error}</span>
      )}

      {/* Input Section */}
      <div style={{ display: "flex", gap: "15px" }}>
        <input
          type="text"
          disabled={loading}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type your message..."
          style={{
            flex: 1,
            padding: "15px 20px",
            borderRadius: "15px",
            border: "none",
            outline: "none",
            background: "rgba(255,255,255,0.2)",
            color: "#fff",
            fontSize: "1rem",
          }}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button
          disabled={loading}
          onClick={sendMessage}
          style={{
            padding: "15px 25px",
            borderRadius: "15px",
            border: "none",
            background: "#6c63ff",
            color: "#fff",
            fontSize: "1rem",
            cursor: loading ? "not-allowed" : "pointer",
            transition: "0.2s all ease",
          }}
        >
          {loading ? "Sending..." : "Send"}
        </button>
      </div>

      {/* Animations */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px);}
          to { opacity: 1; transform: translateY(0);}
        }

        button:hover {
          background: #574fff;
        }

        input:focus {
          background: rgba(255,255,255,0.3);
        }
      `}</style>
    </div>
  );
}
