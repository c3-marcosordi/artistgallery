// src/pages/Home.js
import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
    return (
        <div style={{ color: "#fff" }}>
            <h2 style={{ marginBottom: "20px" }}>Benvenuto</h2>

            <p style={{ marginBottom: "30px" }}>
                Seleziona una delle collezioni per esplorare le opere dell'artista Antonio Taormina. Clicca sui link a sinistra per visualizzare le gallerie dedicate a ciascuna serie di opere.:
            </p>
            <ol style={{ listStyle: "none", paddingLeft: 0 }}>
                <li><Link to="/zanzare" style={{ color: "red" }}>Zanzare</Link></li>
                <li><Link to="/comune" style={{ color: "white" }}>Comune</Link></li>
                <li><Link to="/circeo" style={{ color: "green" }}>Circeo</Link></li>
                {/* <li><Link to="/ponti" style={{ color: "white" }}>Ponti</Link></li> */}
            </ol>
        </div>
    );
}