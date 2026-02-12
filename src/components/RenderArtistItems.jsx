import React, { useEffect, useMemo, useState } from 'react';

const PAGE_SIZE = 10;

function RenderArtistItems({ title, basePath }) {
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(0);

  // Load items dynamically from public/<basePath>/index.json
  useEffect(() => {
    const loadItems = async () => {
      try {
        const res = await fetch(`/${basePath}/index.json`);
        const data = await res.json();
        setItems(data);
      } catch (err) {
        console.error("Could not load items:", err);
      }
    };
    loadItems();
  }, [basePath]);

  const totalPages = useMemo(
    () => Math.max(1, Math.ceil(items.length / PAGE_SIZE)),
    [items.length]
  );

  const start = page * PAGE_SIZE;
  const end = start + PAGE_SIZE;
  const pageItems = items.slice(start, end);

  const handlePrev = () => setPage((p) => Math.max(0, p - 1));
  const handleNext = () =>
    setPage((p) => Math.min(totalPages - 1, p + 1));

  return (
    <div>
      <h2>{title}</h2>

      <ol start={start + 1}>
        {pageItems.map((filename, index) => {
          const absoluteIndex = start + index;
          const src = `/${basePath}/${filename}`;

          return (
            <li key={absoluteIndex} style={{ marginBottom: 16 }}>
              <img
                src={src}
                alt={`${title} ${absoluteIndex + 1}`}
                width="500"
              />
              <div style={{ marginTop: 8 }}>
                <strong>Item {absoluteIndex + 1}</strong>
                <p>Brief description of item {absoluteIndex + 1}.</p>
              </div>
            </li>
          );
        })}
      </ol>

      <div
        style={{
          display: 'flex',
          gap: 8,
          alignItems: 'center',
          marginBottom: 12,
        }}
      >
        <button onClick={handlePrev} disabled={page === 0}>
          ← Prev
        </button>

        <span>
          Page <strong>{page + 1}</strong> of{' '}
          <strong>{totalPages}</strong>
        </span>

        <button
          onClick={handleNext}
          disabled={page >= totalPages - 1}
        >
          Next →
        </button>
      </div>
    </div>
  );
}

export default  RenderArtistItems;