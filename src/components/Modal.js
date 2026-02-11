
import React from 'react';

function Modal({ item, onClose }) {
    return (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.5)' }}>
            <div style={{ backgroundColor: 'white', margin: '10% auto', padding: '20px', width: '50%' }}>
                <h2>{item.title}</h2>
                <img src={item.image} alt={item.title} width="100%" />
                <p>{item.description}</p>
                <button onClick={onClose}>Close</button>
            </div>
        </div>
    );
}

export default Modal;
