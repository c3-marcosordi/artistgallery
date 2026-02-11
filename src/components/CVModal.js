
import React from 'react';

function CVModal({ onClose }) {
    return (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.5)' }}>
            <div style={{ backgroundColor: 'black', margin: '10% auto', padding: '20px', width: '50%' }}>
                <h2>Antonio Taormina</h2>
                <p>This modal would contain the artist's CV details or a link to download/view the CV.</p>
                <button onClick={onClose}>Close</button>
            </div>
        </div>
    );
}

export default CVModal;
