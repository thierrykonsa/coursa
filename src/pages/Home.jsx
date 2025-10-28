import React, { useState } from "react";
import summaries from "../data/summaries.json"; // ton fichier JSON

export default function Home() {
  const [genre, setGenre] = useState("");
  const [theme, setTheme] = useState("");
  const [results, setResults] = useState([]);
  const [searchPerformed, setSearchPerformed] = useState(false);

  const handleSearch = () => {
    let filtered = summaries.filter((item) => {
      const matchGenre = genre === "litterature" ? true : genre ? item.genre === genre : true;
      const matchTheme = theme ? item.theme === theme : true;
      return matchGenre && matchTheme;
    });

    const engaged = filtered.filter((f) => f.theme === "engagé");
    const imaginatif = filtered.filter((f) => f.theme === "imaginatif");

    const pickRandom = (arr, n) => arr.sort(() => 0.5 - Math.random()).slice(0, n);

    setResults([...pickRandom(engaged, 5), ...pickRandom(imaginatif, 5)]);
    setSearchPerformed(true);
  };

  return (
    <div>
      {/* INTRO */}
      {!searchPerformed && (
        <section className="intro">
          <p>
            Bienvenue sur <strong>CoursCI</strong> – Études Côte d’Ivoire. 
            Ici, tu trouveras des résumés clairs et concis des œuvres littéraires,
            poétiques et théâtrales étudiées au lycée.
          </p>
        </section>
      )}

      {/* BARRE DE RECHERCHE */}
      <section className="search-bar">
        <div className="filters">
          <select onChange={(e) => setGenre(e.target.value)}>
            <option value="">-- Choisir un genre --</option>
            <option value="roman">📚 Roman</option>
            <option value="poesie">📚 Poésie</option>
            <option value="theatre">🎭 Théâtre</option>
            <option value="litterature">📖 Littérature</option>
          </select>

          <select onChange={(e) => setTheme(e.target.value)}>
            <option value="">-- Choisir un thème --</option>
            <option value="engagé">💪 Engagé</option>
            <option value="imaginatif">✨ Imaginatif</option>
          </select>

          <button onClick={handleSearch}>🔍 Rechercher</button>
        </div>
      </section>

      {/* RESULTATS */}
      <div className="cards-grid">
        {results.map((item) => (
          <div key={item.id} className={`card ${item.theme === "engagé" ? "engage" : "imaginatif"}`}>
            <h3>{item.title}</h3>
            <p>✍️ <strong>Auteur :</strong> {item.author}</p>
            <p className="author-genre">🎨 {item.genre}</p>
            <p><em>{item.summary}</em></p>

            <div className="card-footer">
              <span className="country">🌍 {item.country}</span>
              <span className="theme"><strong>{item.theme}</strong></span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
