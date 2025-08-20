import { Chat } from "@/components/chat";
import React from "react";

export default function IndexPage() {
  return (
    <div
      style={{
        display: "flex",
        width: "100%",
        maxWidth: "1200px",
        height: "90vh",
        gap: "20px",
        padding: "20px",
      }}
    >
      {/* Sidebar Panel */}
      <aside
        style={{
          width: "250px",
          background: "rgba(255,255,255,0.05)",
          backdropFilter: "blur(12px)",
          borderRadius: "20px",
          padding: "20px",
          color: "#fff",
          display: "flex",
          flexDirection: "column",
          gap: "15px",
        }}
      >
        <h2 style={{ textAlign: "center" }}>🤖 AI ChatBot</h2>
        <p style={{ fontSize: "0.9rem", opacity: 0.8 }}>
          Your interactive desktop assistant
        </p>

        <nav style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <button
            style={{
              padding: "10px",
              borderRadius: "12px",
              border: "none",
              background: "rgba(255,255,255,0.1)",
              color: "#fff",
              cursor: "pointer",
              transition: "0.2s",
            }}
          >
            📝 About
          </button>
          <button
            style={{
              padding: "10px",
              borderRadius: "12px",
              border: "none",
              background: "rgba(255,255,255,0.1)",
              color: "#fff",
              cursor: "pointer",
              transition: "0.2s",
            }}
          >
            💾 Saved Chats
          </button>
          <button
            style={{
              padding: "10px",
              borderRadius: "12px",
              border: "none",
              background: "rgba(255,255,255,0.1)",
              color: "#fff",
              cursor: "pointer",
              transition: "0.2s",
            }}
          >
            ⚙️ Settings
          </button>
        </nav>

        <footer style={{ marginTop: "auto", fontSize: "0.8rem", opacity: 0.7 }}>
          © 2025 ChatApp
        </footer>
      </aside>

      {/* Main Chat Panel */}
      <main
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          gap: "20px",
        }}
      >
        <Chat />

        {/* Info Panel */}
        <div
          style={{
            background: "rgba(255,255,255,0.05)",
            backdropFilter: "blur(10px)",
            borderRadius: "20px",
            padding: "15px",
            color: "#fff",
          }}
        >
          <h3 style={{ marginBottom: "10px" }}>💡 Tips & Info</h3>
          <ul style={{ listStyle: "disc", paddingLeft: "20px", opacity: 0.8 }}>
            <li>Type your question and press Enter or Send.</li>
            <li>The bot responds instantly with AI-generated answers.</li>
            <li>Check saved chats for previous conversations.</li>
            <li>Use Settings to change themes or notifications.</li>
          </ul>
        </div>
      </main>
    </div>
  );
}
