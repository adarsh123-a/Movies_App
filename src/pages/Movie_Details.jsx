import { useParams, Link } from 'react-router-dom';
import movies from '../Data';

function MovieDetails({ savedItems, saveItem }) {
  // useParams requirement: Read the dynamic movieId from the URL
  const { movieId } = useParams();

  // Find the specific movie details
  const movie = movies.find((item) => item.id === movieId);

  // If the movie id does not exist
  if (!movie) {
    return (
      <div style={styles.notFoundContainer}>
        <h2 style={styles.notFoundText}>Item not found</h2>
        <p>The movie you are looking for does not exist in our system.</p>
        <Link to="/movies" style={styles.backBtn}>
          Back to list
        </Link>
      </div>
    );
  }

  // Check if this movie is already saved in watchlist
  const isSaved = savedItems.some((saved) => saved.id === movie.id);

  return (
    <div style={styles.container}>
      <Link to="/movies" style={styles.backLink}>
        &larr; Back to list
      </Link>

      <div style={styles.detailsCard}>
        <h1 style={styles.title}>{movie.title}</h1>
        <div style={styles.badgeGroup}>
          <span style={styles.badge}>{movie.genre}</span>
          <span style={styles.badge}>{movie.releaseYear}</span>
        </div>

        <div style={styles.infoSection}>
          <p style={styles.infoText}>
            <strong>Rating:</strong> {movie.rating} ⭐
          </p>
          <p style={styles.infoText}>
            <strong>Duration:</strong> {movie.duration}
          </p>
        </div>

        <div style={styles.descSection}>
          <h3>Synopsis</h3>
          <p style={styles.description}>{movie.description}</p>
        </div>

        <div style={styles.actionSection}>
          <button
            onClick={() => saveItem(movie)}
            disabled={isSaved}
            style={isSaved ? styles.savedBtn : styles.saveBtn}
          >
            {isSaved ? 'Saved' : 'Save to Watchlist'}
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '700px',
    margin: '30px auto',
    padding: '0 15px',
  },
  backLink: {
    display: 'inline-block',
    marginBottom: '20px',
    color: '#007bff',
    textDecoration: 'none',
    fontWeight: 'bold',
  },
  detailsCard: {
    border: '1px solid #ddd',
    borderRadius: '10px',
    padding: '30px',
    backgroundColor: 'rgba(0, 0, 0, 0.02)',
    boxShadow: '0 4px 10px rgba(0, 0, 0, 0.05)',
  },
  title: {
    margin: '0 0 10px 0',
    fontSize: '2.2rem',
  },
  badgeGroup: {
    display: 'flex',
    gap: '10px',
    marginBottom: '20px',
  },
  badge: {
    backgroundColor: '#007bff',
    color: '#fff',
    padding: '4px 10px',
    borderRadius: '15px',
    fontSize: '0.85rem',
    fontWeight: 'bold',
  },
  infoSection: {
    display: 'flex',
    gap: '30px',
    borderTop: '1px solid #eee',
    borderBottom: '1px solid #eee',
    padding: '12px 0',
    margin: '15px 0',
  },
  infoText: {
    margin: 0,
    fontSize: '1.05rem',
  },
  descSection: {
    margin: '25px 0',
  },
  description: {
    lineHeight: '1.6',
    fontSize: '1.1rem',
    color: '#555',
  },
  actionSection: {
    marginTop: '30px',
    textAlign: 'right',
  },
  saveBtn: {
    backgroundColor: '#28a745',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    padding: '12px 24px',
    fontSize: '1.05rem',
    fontWeight: 'bold',
    cursor: 'pointer',
    boxShadow: '0 3px 6px rgba(40, 167, 69, 0.2)',
  },
  savedBtn: {
    backgroundColor: '#6c757d',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    padding: '12px 24px',
    fontSize: '1.05rem',
    fontWeight: 'bold',
    cursor: 'not-allowed',
  },
  notFoundContainer: {
    textAlign: 'center',
    padding: '60px 20px',
  },
  notFoundText: {
    fontSize: '2.5rem',
    color: '#dc3545',
    marginBottom: '15px',
  },
  backBtn: {
    display: 'inline-block',
    marginTop: '20px',
    backgroundColor: '#007bff',
    color: '#fff',
    textDecoration: 'none',
    padding: '10px 20px',
    borderRadius: '4px',
    fontWeight: 'bold',
  },
};

export default MovieDetails;
