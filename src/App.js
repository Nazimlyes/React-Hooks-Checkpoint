import React, { useState, useEffect } from 'react';
import Filter from './components/Filter';
import MovieList from './components/MovieList';

const INITIAL_MOVIES = [
  {
    id: 1,
    title: 'Inception',
    description: 'A skilled thief enters people’s dreams to steal secrets and plant an idea.',
    posterURL: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=800&q=80',
    rating: 5
  },
  {
    id: 2,
    title: 'Dark',
    description: 'A missing child in a German town uncovers a time-travel mystery across four families.',
    posterURL: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80',
    rating: 5
  },
  {
    id: 3,
    title: 'The Matrix',
    description: 'A hacker discovers reality is a simulated world controlled by intelligent machines.',
    posterURL: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=800&q=80',
    rating: 4
  }
];

function App() {
  const [movies, setMovies] = useState(INITIAL_MOVIES);
  const [titleFilter, setTitleFilter] = useState('');
  const [minRating, setMinRating] = useState(0);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [posterURL, setPosterURL] = useState('');
  const [rating, setRating] = useState(5);

  useEffect(() => {
    document.title = `Movies (${movies.length})`;
  }, [movies.length]);

  const handleAddMovie = (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim() || !posterURL.trim()) {
      return;
    }

    const newMovie = {
      id: Date.now(),
      title: title.trim(),
      description: description.trim(),
      posterURL: posterURL.trim(),
      rating: Number(rating)
    };

    setMovies((prev) => [...prev, newMovie]);
    setTitle('');
    setDescription('');
    setPosterURL('');
    setRating(5);
  };

  const filteredMovies = movies.filter((movie) => {
    const matchesTitle = movie.title
      .toLowerCase()
      .includes(titleFilter.trim().toLowerCase());
    const matchesRating = movie.rating >= minRating;
    return matchesTitle && matchesRating;
  });

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: '#f1f5f9',
        padding: '28px 16px',
        fontFamily: 'Arial, sans-serif'
      }}
    >
      <div style={{ maxWidth: '960px', margin: '0 auto' }}>
        <h1 style={{ marginTop: 0, color: '#0f172a', textAlign: 'center' }}>
          Favorite Movies & TV Shows
        </h1>

        <Filter
          titleFilter={titleFilter}
          minRating={minRating}
          onTitleChange={setTitleFilter}
          onRatingChange={setMinRating}
        />

        <form
          onSubmit={handleAddMovie}
          style={{
            marginTop: '20px',
            backgroundColor: '#ffffff',
            padding: '18px',
            borderRadius: '12px',
            boxShadow: '0 4px 12px rgba(15, 23, 42, 0.06)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '12px'
          }}
        >
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            style={{ padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
          />
          <input
            type="text"
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            style={{ padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
          />
          <input
            type="url"
            placeholder="Poster URL (https://...)"
            value={posterURL}
            onChange={(e) => setPosterURL(e.target.value)}
            required
            style={{ padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
          />
          <select
            value={rating}
            onChange={(e) => setRating(Number(e.target.value))}
            style={{
              padding: '10px',
              borderRadius: '8px',
              border: '1px solid #cbd5e1',
              backgroundColor: '#ffffff'
            }}
          >
            <option value={1}>Rating: 1 ★</option>
            <option value={2}>Rating: 2 ★</option>
            <option value={3}>Rating: 3 ★</option>
            <option value={4}>Rating: 4 ★</option>
            <option value={5}>Rating: 5 ★</option>
          </select>
          <button
            type="submit"
            style={{
              backgroundColor: '#2563eb',
              color: '#ffffff',
              border: 'none',
              borderRadius: '8px',
              padding: '10px 16px',
              fontWeight: '600',
              cursor: 'pointer'
            }}
          >
            + Add Movie
          </button>
        </form>

        <MovieList movies={filteredMovies} />
      </div>
    </div>
  );
}

export default App;
