import React from "react";
import "../App.css"; // ✅ On importe le fichier CSS global


function CardGrid({ results }) {
  return (
    <div className="cards-grid">
      {results.map((item) => (
        <div
          key={item.id}
          className={`card ${
            item.theme === "engagé" ? "engage" : "imaginatif"
          }`}
        >
          <h3>{item.title}</h3>
          <p><strong>Auteur :</strong> {item.author}</p>
          <p className="author-genre">{item.genre}</p>
          <p><em>{item.summary}</em></p>

          <div className="card-footer">
            <span className="country">{item.country}</span>
            <span className="theme"><strong>{item.theme}</strong></span>
          </div>
        </div>
      ))}
    </div>
  );
}

export default CardGrid;
