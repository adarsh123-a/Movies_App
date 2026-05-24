function About() {
  return (
    <div style={styles.container}>
      <h2 style={styles.header}>About MovieHub 🎬</h2>
      <p style={styles.lead}>
        This is a movie watchlist app where users can explore movies, view details, and save their favourite movies.
      </p>

      <div style={styles.section}>
        <h3>Selected Theme / Flavour</h3>
        <p style={styles.text}>
          We selected the <strong>Movie Watchlist</strong> theme for this application. It provides an intuitive interface for cinephiles to manage their favorite films.
        </p>
      </div>

      <div style={styles.section}>
        <h3>Key Application Features</h3>
        <ul style={styles.list}>
          <li style={styles.listItem}>
            <strong>Navbar & Multi-page Routing:</strong> Clean client-side page routing using React Router's <code>NavLink</code>, highlighting the active page.
          </li>
          <li style={styles.listItem}>
            <strong>Interactive Listing:</strong> Search films by title and filter them by specific genres (Action, Romance, Sci-Fi, Drama, Animation, Horror, Comedy).
          </li>
          <li style={styles.listItem}>
            <strong>Dynamic Movie Details:</strong> Access deep film descriptions, ratings, and release details dynamically using URL parameters (<code>useParams</code>).
          </li>
          <li style={styles.listItem}>
            <strong>Personalized Watchlist:</strong> Save preferred items to a favorites list, persistent via local storage, with quick average-rating and total-count analytics.
          </li>
          <li style={styles.listItem}>
            <strong>Theme Customization (Context API):</strong> Switch instantly between Light Mode and Dark Mode via a responsive toggle button in the Navbar.
          </li>
          <li style={styles.listItem}>
            <strong>Performance Optimization:</strong> Uses <code>useMemo</code>, <code>useCallback</code>, and <code>React.memo</code> to reduce unnecessary re-renders.
          </li>
        </ul>
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '800px',
    margin: '30px auto',
    padding: '0 15px',
    lineHeight: '1.6',
  },
  header: {
    fontSize: '2.2rem',
    marginBottom: '15px',
    textAlign: 'center',
  },
  lead: {
    fontSize: '1.25rem',
    color: '#555',
    textAlign: 'center',
    marginBottom: '35px',
  },
  section: {
    marginBottom: '30px',
    borderBottom: '1px solid #eee',
    paddingBottom: '20px',
  },
  text: {
    fontSize: '1.05rem',
  },
  list: {
    paddingLeft: '20px',
  },
  listItem: {
    fontSize: '1.05rem',
    marginBottom: '10px',
  },
};

export default About;