import React from 'react';

const images = [
    'zanzare/zanzare_1.jpg'

  ];

function Circeo() {
  return (
    <div>
      <h2>Circeo</h2>
      <ol>
        <li>
          <img src="/sample.jpg" alt="Item 1" width="50" />
          <strong>Item 1</strong>
          <p>Brief description of item 1.</p>
        </li>
        <li>
          <img src="/sample.jpg" alt="Item 2" width="50" />
          <strong>Item 2</strong>
          <p>Brief description of item 2.</p>
        </li>
      </ol>
    </div>
  );
}

export default Circeo;
