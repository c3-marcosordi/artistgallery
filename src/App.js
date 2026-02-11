import React, { useState } from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import CVModal from './components/CVModal';
import Footer from './components/Footer';
import Zanzare from './pages/Zanzare';
import Comune from './pages/Comune';
import Circeo from './pages/Circeo';
import Ponti from './pages/Ponti';

const translations = {
    it: {
        title: "Antonio Taormina",
        viewCV: "Visualizza CV dell'Artista"
    },
    en: {
        title: "Artist Gallery",
        viewCV: "View Artist CV"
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
                <nav style={{
                    width: '150px',
                    padding: '20px',
                    backgroundColor: '#000',
                    color: '#fff',
                    borderRight: '2px solid white'
                }}>
                    <ul style={{ listStyleType: 'none', padding: 0 }}>
                        <li><Link to="/zanzare" style={{ color: 'white' }}>Zanzare</Link></li>
                        <li><Link to="/comune" style={{ color: 'white' }}>Comune</Link></li>
                        <li><Link to="/circeo" style={{ color: 'white' }}>Circeo</Link></li>
                        <li><Link to="/ponti" style={{ color: 'white' }}>Ponti</Link></li>
                    </ul>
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
                        <img
                            src="/uk_flag.png"
                            alt="Switch to English"
                            style={{ cursor: 'pointer', width: '30px', height: '20px' }}
                            onClick={() => setLang(lang === 'it' ? 'en' : 'it')}
                        />
                                            {/* Home icon link */}
                        <Link to="/">
                            <img
                                src="/home_icon.png"
                                alt="Back to Home"
                                style={{ cursor: 'pointer', width: '30px', height: '30px' }}
                            />
                        </Link>
                    </div>

                    <button onClick={() => setShowCV(true)}>{t.viewCV}</button>

                    <Routes>
                        <Route path="/zanzare" element={<Zanzare />} />
                        <Route path="/comune" element={<Comune />} />
                        <Route path="/circeo" element={<Circeo />} />
                        <Route path="/ponti" element={<Ponti />} />
                        <Route path="/" element={<Circeo />} />
                    </Routes>



                    {showCV && <CVModal onClose={() => setShowCV(false)} lang={lang} />}
                    <Footer lang={lang} />
                </main>
            </div>
        </Router>
    );
}

export default App;
