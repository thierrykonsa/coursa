import React from "react";
import "../App.css"; // ✅ On importe le fichier CSS global

function About() {
  return (
    <div className="about-container">
      <h1>À propos d’Études Côte d’Ivoire</h1>
      <p>
        Bienvenue sur <strong>Études Côte d’Ivoire</strong>, une plateforme
        dédiée aux élèves de terminale et passionnés de littérature.
      </p>
      <p>
        Notre objectif est de faciliter vos révisions en mettant à disposition
        des <strong>résumés clairs et concis</strong> d’œuvres poétiques,
        romanesques et théâtrales, principalement issues de la littérature
        africaine et francophone.
      </p>
      <p>
        Vous trouverez ici une sélection variée d’œuvres{" "}
        <span className="engage">engagées</span> et{" "}
        <span className="imaginatif">imaginatives</span>, accompagnées
        d’informations sur leurs auteurs, genres et thèmes.
      </p>

      <h2>Pourquoi ce site ?</h2>
      <ul>
        <li>Offrir un accès rapide à des résumés de qualité</li>
        <li>Aider les élèves dans leurs dissertations et analyses littéraires</li>
        <li>Valoriser les auteurs africains et francophones</li>
      </ul>

      <h2>Contact</h2>
      <p>
        Pour toute question ou suggestion, vous pouvez nous écrire à :{" "}
        <a href="mailto:contact@coursci.com">contact@coursci.com</a>
      </p>
    </div>
  );
}

export default About;
