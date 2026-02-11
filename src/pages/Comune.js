import React from 'react';

const images = [
    'zanzare/zanzare_1.jpg'
    // 'zanzare/zanzare_2.jpg',
    // 'zanzare/zanzare_3.jpg'
  ];
  
  function Comune() {
    return (
      <div>
        <h2>Comune</h2>
        <ol>
          {images.map((src, index) => (
            <li key={index}>
              {console.log(`Rendering item ${src}`)}
              <img src={`/${src}`} alt={`Item ${index + 1}`} width="50" />
              <strong>Item {index + 1}</strong>
              <p>Brief description of item {index + 1}.</p>
            </li>
          ))}
        </ol>
      </div>
    );
  }
  

  export default Comune;