import { Link } from 'react-router-dom';

function Home({ savedCount }) {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Welcome to MovieHub 🎬</h1>
      <p style={styles.subtitle}>
        Your ultimate destination to explore blockbusters, view deep details, and craft your personal cinematic watchlist.
      </p>
      
      <div style={styles.summaryCard}>
        <h3>Your Watchlist Summary</h3>
        <p style={styles.summaryText}>
          You currently have <strong>{savedCount}</strong> {savedCount === 1 ? 'movie' : 'movies'} saved in your watchlist.
        </p>
        <Link to="/watchlist" style={styles.watchlistLink}>
          View My Watchlist
        </Link>
      </div>

      <div style={styles.exploreSection}>
        <Link to="/movies" style={styles.exploreBtn}>
          Explore Movies Now 🚀
        </Link>
      </div>
    </div>
  );
}

const styles = {
  container: {
    textAlign: 'center',
    padding: '40px 20px',
    maxWidth: '800px',
    margin: '0 auto',
  },
  title: {
    fontSize: '2.5rem',
    marginBottom: '16px',
  },
  subtitle: {
    fontSize: '1.2rem',
    color: '#666',
    marginBottom: '30px',
    lineHeight: '1.6',
  },
  summaryCard: {
    border: '1px dashed #bbb',
    borderRadius: '8px',
    padding: '20px',
    margin: '20px auto 40px auto',
    maxWidth: '400px',
    backgroundColor: 'rgba(0, 0, 0, 0.03)',
  },
  summaryText: {
    fontSize: '1.1rem',
    margin: '10px 0',
  },
  watchlistLink: {
    color: '#007bff',
    textDecoration: 'none',
    fontWeight: 'bold',
    fontSize: '0.95rem',
  },
  exploreSection: {
    marginTop: '20px',
  },
  exploreBtn: {
    display: 'inline-block',
    backgroundColor: '#007bff',
    color: '#fff',
    textDecoration: 'none',
    padding: '12px 28px',
    borderRadius: '30px',
    fontSize: '1.1rem',
    fontWeight: 'bold',
    boxShadow: '0 4px 6px rgba(0, 123, 255, 0.25)',
    transition: 'transform 0.2s',
  },
};

export default Home;