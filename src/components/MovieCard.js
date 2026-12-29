import React from 'react';

function MovieCard({ movie }) {
  return (
    <div
      style={{
        backgroundColor: '#ffffff',
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '0 8px 20px rgba(15, 23, 42, 0.08)',
        display: 'flex',
        flexDirection: 'column'
      }}
    >
      <img
        src={movie.posterURL}
        alt={movie.title}
        style={{
          width: '100%',
          height: '260px',
          objectFit: 'cover'
        }}
      />
      <div style={{ padding: '16px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '8px',
            marginBottom: '8px'
          }}
        >
          <h3 style={{ margin: 0, fontSize: '1.15rem', color: '#0f172a' }}>
            {movie.title}
          </h3>
          <span
            style={{
              backgroundColor: '#fef3c7',
              color: '#92400e',
              fontWeight: '700',
              fontSize: '0.9rem',
              padding: '4px 10px',
              borderRadius: '999px',
              whiteSpace: 'nowrap'
            }}
          >
            ★ {movie.rating}/5
          </span>
        </div>
        <p style={{ margin: 0, color: '#475569', fontSize: '0.95rem', lineHeight: 1.5 }}>
          {movie.description}
        </p>
      </div>
    </div>
  );
}

export default MovieCard;
