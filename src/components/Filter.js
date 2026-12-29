import React from 'react';

function Filter({ titleFilter, minRating, onTitleChange, onRatingChange }) {
  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '12px',
        backgroundColor: '#ffffff',
        padding: '16px',
        borderRadius: '12px',
        boxShadow: '0 4px 12px rgba(15, 23, 42, 0.06)'
      }}
    >
      <input
        type="text"
        placeholder="Search by title..."
        value={titleFilter}
        onChange={(e) => onTitleChange(e.target.value)}
        style={{
          flex: '1 1 220px',
          padding: '10px 12px',
          borderRadius: '8px',
          border: '1px solid #cbd5e1',
          fontSize: '1rem'
        }}
      />

      <select
        value={minRating}
        onChange={(e) => onRatingChange(Number(e.target.value))}
        style={{
          padding: '10px 12px',
          borderRadius: '8px',
          border: '1px solid #cbd5e1',
          fontSize: '1rem',
          backgroundColor: '#ffffff'
        }}
      >
        <option value={0}>All ratings (0+)</option>
        <option value={1}>1+ ★</option>
        <option value={2}>2+ ★</option>
        <option value={3}>3+ ★</option>
        <option value={4}>4+ ★</option>
        <option value={5}>5 ★</option>
      </select>
    </div>
  );
}

export default Filter;
