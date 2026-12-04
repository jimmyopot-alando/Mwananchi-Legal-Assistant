// frontend/src/pages/KnowYourRights.jsx

import React from "react";
import { useNavigate } from "react-router-dom";
import RightsLibrary from "../components/RightsLibrary";
import "../styles/main.css";

function KnowYourRights() {
  const navigate = useNavigate();

  return (
    <div className="knowyourrights-container">
      <h1>Know Your Rights</h1>
      <p>
        Explore the library of legal rights available to citizens. Use the search
        tool to quickly find information relevant to your situation.
      </p>

      <section className="knowyourrights-section">
        <RightsLibrary />
      </section>

      <div className="rights-buttons">
        <button onClick={() => navigate("/rights/employment")}>Employment Rights</button>
        <button onClick={() => navigate("/rights/family")}>Family Law</button>
        <button onClick={() => navigate("/rights/property")}>Property Law</button>
      </div>
    </div>
  );
}

export default KnowYourRights;
