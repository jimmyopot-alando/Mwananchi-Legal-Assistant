// frontend/src/pages/Home.jsx
import { Link } from "react-router-dom";
import React from "react";
import ChatBox from "../components/ChatBox";
import VoiceChat from "../components/VoiceChat";
import RightsLibrary from "../components/RightsLibrary";
import CourtFinder from "../components/CourtFinder";
import FeeBreakdown from "../components/FeeBreakdown";
import "../styles/main.css";

function Home() {
  return (
    <div className="home-container">
      <h1 className="home-title">Welcome to Mwananchi Legal Assistant</h1>
      <p className="home-subtitle">
        Your trusted companion for legal guidance, document drafting, and court
        information. Explore the tools below to get started.
      </p>

      {/* Chat with Assistant */}
      <section className="home-section chat-section">
        <h2>💬 Chat with Assistant</h2>
        <ChatBox />
      </section>

      {/* Voice Interaction */}
      <section className="home-section voice-section">
        <h2>🎤 Voice Interaction</h2>
        <VoiceChat />
      </section>

      {/* Know Your Rights */}
      <section className="home-section rights-section">
        <h2>📚 Know Your Rights</h2>
        <div className="rights-buttons">
  <Link className="rights-link" to="/rights/employment">
    Employment Rights
  </Link>

  <Link className="rights-link" to="/rights/family">
    Family Law
  </Link>

  <Link className="rights-link" to="/rights/property">
    Property Law
  </Link>

  <Link className="rights-link" to="/rights/business">
    Business Law
  </Link>
</div>
        <p>Learn more about your legal rights and protections.</p>
      </section>

      {/* Find Courts */}
      <section className="home-section courts-section">
        <h2>🏛️ Find Courts</h2>
        <CourtFinder />
      </section>

      {/* Legal Fees */}
      <section className="home-section fees-section">
        <h2>💰 Legal Fees</h2>
        <FeeBreakdown />
      </section>

      <footer className="home-footer">
        <p>&copy; {new Date().getFullYear()} Mwananchi Legal Assistant</p>
      </footer>
    </div>
  );
}

export default Home;