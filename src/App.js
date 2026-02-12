import React, { useState } from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import CVModal from './components/CVModal';
import Footer from './components/Footer';

import Zanzare from './pages/Zanzare';
import Comune from './pages/Comune';
import Circeo from './pages/Circeo';
import Ponti from './pages/Ponti';
import Home from './pages/Home';
import './styles/app-rationalist.css';

const translations = {
    it: {
        title: "Antonio Taormina",
        viewCV: "Visualizza CV dell'Artista"
    }
};

function App() {
    const [showCV, setShowCV] = useState(false);
    const [lang, setLang] = useState('it');
    const t = translations[lang];

    return (
        <Router>
            <div style={{ display: 'flex' }}>

                {/* Sidebar Navigation */}
                <nav >
                    <ol >
                        <li><Link to="/zanzare" style={{ color: 'white' }}>Zanzare</Link></li>
                        <li><Link to="/comune" style={{ color: 'white' }}>Comune</Link></li>
                        <li><Link to="/circeo" style={{ color: 'white' }}>Circeo</Link></li>
                        <li><Link to="/ponti" style={{ color: 'white' }}>Ponti</Link></li>
                    </ol>
                </nav>

                {/* Main Content Area */}
                <main style={{
                    flexGrow: 1,
                    padding: '20px',
                    backgroundColor: '#000',
                    color: '#fff',
                    borderLeft: '1px solid white'
                }}>
                    <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                    }}>
                        <h1>{t.title}</h1>

                        {/* Home icon link */}
                        <Link to="/" className="home-link" aria-label="Back to Home" style={{ color: 'white' }}>
                            <img src="/Torre.png" alt="Home" width={54} height={54} style={{ filter: 'invert(100%)', align: 'center' }} />
                        </Link>
                    </div>

                    <button onClick={() => setShowCV(true)}>
                        {t.viewCV}
                    </button>

                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/zanzare" element={<Zanzare title="Zanzare" basePath="zanzare" />} />
                        <Route path="/comune" element={<Comune title="Comune" basePath="comune" />} />
                        <Route path="/circeo" element={<Circeo title="Circeo" basePath="circeo" />} />
                        <Route path="/ponti" element={<Ponti title="Ponti" basePath="ponti" />} />
                    </Routes>

                    {showCV && <CVModal onClose={() => setShowCV(false)} lang={lang} />}

                    <Footer lang={lang} />
                </main>
            </div >
        </Router >
    );
}

export default App;