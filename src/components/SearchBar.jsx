import React from "react";
import "../App.css"; // ✅ On importe le fichier CSS global

function SearchBar({ setGenre, setTheme, handleSearch }) {
  return (
    <section className="search-bar">
      <div className="filters">
        <select onChange={(e) => setGenre(e.target.value)}>
          <option value="">-- Choisir un genre --</option>
          <option value="roman">Roman</option>
          <option value="poesie">Poésie</option>
          <option value="theatre">Théâtre</option>
          <option value="litterature">Littérature</option>
        </select>

        <select onChange={(e) => setTheme(e.target.value)}>
          <option value="">-- Choisir un thème --</option>
          <option value="engagé">Engagé</option>
          <option value="imaginatif">Imaginatif</option>
        </select>

        <button onClick={handleSearch}>Rechercher</button>
      </div>
    </section>
  );
}

export default SearchBar;
