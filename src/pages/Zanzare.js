
import React, { useMemo, useState } from 'react';

const images = [
  // Add as many as you like; this will paginate in chunks of 10
  'zanzare/zanzare1.jpeg',
  'zanzare/zanzare2.jpeg',
  // 'zanzare/zanzare3.jpeg',
  // ...
];

const PAGE_SIZE = 10;

function Zanzare() {
  const [page, setPage] = useState(0);

  const totalPages = useMemo(
    () => Math.max(1, Math.ceil(images.length / PAGE_SIZE)),
    []
  );

  const start = page * PAGE_SIZE;
  const end = start + PAGE_SIZE;
  const pageItems = images.slice(start, end);

  const handlePrev = () => setPage((p) => Math.max(0, p - 1));
  const handleNext = () => setPage((p) => Math.min(totalPages - 1, p + 1));

  // Optional: enable Left/Right arrow keyboard navigation
  // React.useEffect(() => {
  //   const onKeyDown = (e) => {
  //     if (e.key === 'ArrowLeft') handlePrev();
  //     if (e.key === 'ArrowRight') handleNext();
  //   };
  //   window.addEventListener('keydown', onKeyDown);
  //   return () => window.removeEventListener('keydown', onKeyDown);
  // }, [totalPages]);

  return (
    <div>
      <h2>Zanzare</h2>

      <ol start={start + 1}>
        {pageItems.map((src, index) => {
          const absoluteIndex = start + index;
          // Keep console log only in dev
          if (process.env.NODE_ENV !== 'production') {
            // eslint-disable-next-line no-console
            console.log(`Rendering item ${src}`);
          }
          return (
            <li key={absoluteIndex} style={{ marginBottom: 16 }}>
              <img src={`/${src}`} alt={`Item ${absoluteIndex + 1}`} width="500" />
              <div style={{ marginTop: 8 }}>
                <strong>Item {absoluteIndex + 1}</strong>
                <p>Brief description of item {absoluteIndex + 1}.</p>
              </div>
            </li>
          );
        })}
      </ol>

            <div style={{ display: 'center', gap: 8, alignItems: 'center', marginBottom: 12 }}>
        <button onClick={handlePrev} disabled={page === 0} aria-label="Previous page">
          ← Prev
        </button>
        <span>
          Page <strong>{page + 1}</strong> of <strong>{totalPages}</strong>
        </span>
        <button
          onClick={handleNext}
          disabled={page >= totalPages - 1}
          aria-label="Next page"
        >
          Next →
        </button>
      </div>
    </div>
  );
}

export default Zanzare;
