import React from "react";
import CardSummary from "./CardSummary";
import "../App.css"; // ✅ On importe le fichier CSS global


export default function SummaryList({ summaries }) {
  const engages = summaries.filter((s) => s.theme === "engagé").slice(0, 5);
  const imaginatifs = summaries.filter((s) => s.theme === "imaginatif").slice(0, 5);

  return (
    <div>
      <h2 className="engage-title">🟩 Œuvres engagées</h2>
      <div className="grid">
        {engages.map((s) => (
          <CardSummary key={s.id} summary={s} />
        ))}
      </div>

      <h2 className="imaginatif-title">🟦 Œuvres imaginatives</h2>
      <div className="grid">
        {imaginatifs.map((s) => (
          <CardSummary key={s.id} summary={s} />
        ))}
      </div>
    </div>
  );
}
