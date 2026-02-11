import React from 'react';

const texts = {
  it: 'Seguici sui social media:',
  en: 'Follow us on social media:'
};

function Footer({ lang }) {
  return (
    <footer style={{ marginTop: '40px' }}>
      <p>{texts[lang]}</p>
      <a href='https://instagram.com' target='_blank' rel='noopener noreferrer'>Instagram</a> |{' '}
      <a href='https://facebook.com' target='_blank' rel='noopener noreferrer'>Facebook</a> |{' '}
      <a href='https://twitter.com' target='_blank' rel='noopener noreferrer'>Twitter</a>
    </footer>
  );
}

export default Footer;
