import { useState, useRef, useMemo } from 'react';
import movies from '../Data';
import MovieCard from '../components/MovieCard';

function Movie({ savedItems, saveItem }) {
  const [searchText, setSearchText] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('All');

  // useRef requirement: Focus Search Input
  const searchInputRef = useRef(null);

  const handleFocusSearch = () => {
    if (searchInputRef.current) {
      searchInputRef.current.focus();
    }
  };

  // useMemo requirement: Filtered list depending on items, search text, selected filter
  const filteredMovies = useMemo(() => {
    return movies.filter((movie) => {
      const matchesSearch = movie.title
        .toLowerCase()
        .includes(searchText.toLowerCase());
      const matchesGenre =
        selectedGenre === 'All' || movie.genre === selectedGenre;
      return matchesSearch && matchesGenre;
    });
  }, [searchText, selectedGenre]);

  // Unique genres for the dropdown
  const genres = ['All', 'Action', 'Romance', 'Sci-Fi', 'Drama', 'Animation', 'Horror', 'Comedy'];

  return (
    <div>
      <h2 style={styles.header}>Explore Cinematic Wonders 🎥</h2>

      {/* Control Panel: Search & Filter */}
      <div style={styles.controls}>
        <div style={styles.searchGroup}>
          <input
            ref={searchInputRef}
            type="text"
            placeholder="Search movies..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            style={styles.searchInput}
          />
          <button onClick={handleFocusSearch} style={styles.focusBtn}>
            Focus Search
          </button>
        </div>

        <div style={styles.filterGroup}>
          <label htmlFor="genre-select" style={styles.label}>Genre: </label>
          <select
            id="genre-select"
            value={selectedGenre}
            onChange={(e) => setSelectedGenre(e.target.value)}
            style={styles.selectInput}
          >
            {genres.map((genre) => (
              <option key={genre} value={genre}>
                {genre}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Result Counter (useMemo filtered count) */}
      <p style={styles.counter}>
        Showing <strong>{filteredMovies.length}</strong> {filteredMovies.length === 1 ? 'result' : 'results'}
      </p>

      {/* Movie Grid */}
      <div style={styles.grid}>
        {filteredMovies.map((movie) => {
          const isSaved = savedItems.some((saved) => saved.id === movie.id);
          return (
            <MovieCard
              key={movie.id}
              movie={movie}
              isSaved={isSaved}
              onSave={saveItem}
            />
          );
        })}
      </div>

      {filteredMovies.length === 0 && (
        <div style={styles.noResults}>
          <p>No movies matched your search or filter criteria.</p>
        </div>
      )}
    </div>
  );
}

const styles = {
  header: {
    fontSize: '2rem',
    marginBottom: '20px',
    textAlign: 'center',
  },
  controls: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '15px',
    backgroundColor: 'rgba(0, 0, 0, 0.05)',
    padding: '16px',
    borderRadius: '8px',
    marginBottom: '20px',
  },
  searchGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    flex: '1 1 300px',
  },
  searchInput: {
    padding: '10px 14px',
    fontSize: '1rem',
    borderRadius: '4px',
    border: '1px solid #ccc',
    flex: '1',
  },
  focusBtn: {
    padding: '10px 16px',
    fontSize: '0.9rem',
    backgroundColor: '#007bff',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: 'bold',
  },
  filterGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  label: {
    fontWeight: 'bold',
    fontSize: '1rem',
  },
  selectInput: {
    padding: '10px 14px',
    fontSize: '1rem',
    borderRadius: '4px',
    border: '1px solid #ccc',
    backgroundColor: '#fff',
    color: '#333',
  },
  counter: {
    fontSize: '1.1rem',
    marginBottom: '20px',
    color: '#555',
  },
  grid: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
    gap: '10px',
  },
  noResults: {
    textAlign: 'center',
    padding: '40px 0',
    fontSize: '1.2rem',
    color: '#888',
  },
};

export default Movie;