import React from "react";
import "./CardSummary.css";

export default function CardSummary({ summary }) {
  const borderColor = summary.theme === "engagé" ? "green-border" : "blue-border";

  return (
    <div className={`card ${borderColor}`}>
      <h3>{summary.title}</h3>
      <p className="author">✍️ {summary.author} ({summary.country})</p>
      <p className="text">{summary.summary}</p>
      <span className={`tag ${summary.theme === "engagé" ? "green-tag" : "blue-tag"}`}>
        {summary.theme.toUpperCase()}
      </span>
    </div>
  );
}
