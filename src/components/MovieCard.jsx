import React from 'react';
import { Link } from 'react-router-dom';

const MovieCard = React.memo(function MovieCard({ movie, isSaved, onSave }) {
  return (
    <div style={styles.card}>
      <h3 style={styles.title}>{movie.title}</h3>
      <p style={styles.info}><strong>Genre:</strong> {movie.genre}</p>
      <p style={styles.info}><strong>Rating:</strong> {movie.rating} ⭐</p>
      <p style={styles.info}><strong>Duration:</strong> {movie.duration}</p>
      <p style={styles.info}><strong>Year:</strong> {movie.releaseYear}</p>
      <div style={styles.buttonGroup}>
        <Link to={`/movies/${movie.id}`} style={styles.detailsLink}>
          View Details
        </Link>
        <button
          onClick={() => onSave(movie)}
          disabled={isSaved}
          style={isSaved ? styles.savedBtn : styles.saveBtn}
        >
          {isSaved ? 'Saved' : 'Save'}
        </button>
      </div>
    </div>
  );
});

const styles = {
  card: {
    border: '1px solid #ccc',
    borderRadius: '8px',
    padding: '16px',
    margin: '12px',
    width: '260px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
  },
  title: {
    margin: '0 0 8px 0',
    fontSize: '1.2rem',
  },
  info: {
    margin: '4px 0',
    fontSize: '0.9rem',
  },
  buttonGroup: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: '12px',
  },
  detailsLink: {
    textDecoration: 'none',
    color: '#007bff',
    fontWeight: 'bold',
    fontSize: '0.9rem',
  },
  saveBtn: {
    backgroundColor: '#28a745',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    padding: '6px 12px',
    cursor: 'pointer',
    fontSize: '0.9rem',
  },
  savedBtn: {
    backgroundColor: '#6c757d',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    padding: '6px 12px',
    cursor: 'not-allowed',
    fontSize: '0.9rem',
  },
};

export default MovieCard;
