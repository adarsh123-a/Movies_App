import { useMemo } from 'react';
import { Link } from 'react-router-dom';

function WatchList({ savedItems, removeItem }) {
    const averageRating = useMemo(() => {
        if (savedItems.length === 0) return 0;
        const total = savedItems.reduce((sum, item) => sum + parseFloat(item.rating), 0);
        return (total / savedItems.length).toFixed(1);
    }, [savedItems]);

    if (savedItems.length === 0) {
        return (
            <div style={styles.emptyContainer}>
                <h2 style={styles.emptyText}>No saved items yet</h2>
                <p style={styles.emptySub}>
                    Explore the movies list and add some items to your watchlist!
                </p>
                <Link to="/movies" style={styles.exploreBtn}>
                    Browse Movies
                </Link>
            </div>
        );
    }

    return (
        <div>
            <h2 style={styles.header}>Your Watchlist 🍿</h2>

            <div style={styles.summaryBox}>
                <div style={styles.summaryItem}>
                    <strong>Total Saved Count:</strong> {savedItems.length}
                </div>
                <div style={styles.summaryItem}>
                    <strong>Average Rating of Saved Movies:</strong> {averageRating} ⭐
                </div>
            </div>

            <div style={styles.grid}>
                {savedItems.map((movie) => (
                    <div key={movie.id} style={styles.card}>
                        <div style={styles.cardHeader}>
                            <h3 style={styles.title}>{movie.title}</h3>
                            <span style={styles.badge}>{movie.genre}</span>
                        </div>
                        <p style={styles.info}>
                            <strong>Rating:</strong> {movie.rating} ⭐
                        </p>
                        <p style={styles.info}>
                            <strong>Duration:</strong> {movie.duration}
                        </p>
                        <p style={styles.info}>
                            <strong>Year:</strong> {movie.releaseYear}
                        </p>
                        <div style={styles.btnGroup}>
                            <Link to={`/movies/${movie.id}`} style={styles.detailsLink}>
                                View Details
                            </Link>
                            <button
                                onClick={() => removeItem(movie.id)}
                                style={styles.removeBtn}
                            >
                                Remove
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

const styles = {
    header: {
        fontSize: '2rem',
        marginBottom: '20px',
        textAlign: 'center',
    },
    summaryBox: {
        display: 'flex',
        justifyContent: 'space-around',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.05)',
        padding: '16px',
        borderRadius: '8px',
        marginBottom: '30px',
        flexWrap: 'wrap',
        gap: '15px',
    },
    summaryItem: {
        fontSize: '1.1rem',
    },
    grid: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: '20px',
        justifyContent: 'flex-start',
    },
    card: {
        border: '1px solid #ccc',
        borderRadius: '8px',
        padding: '16px',
        width: '280px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
    },
    cardHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: '10px',
    },
    title: {
        margin: 0,
        fontSize: '1.2rem',
        flex: '1',
    },
    badge: {
        backgroundColor: '#6c757d',
        color: '#fff',
        padding: '2px 8px',
        borderRadius: '10px',
        fontSize: '0.75rem',
        fontWeight: 'bold',
        marginLeft: '10px',
    },
    info: {
        margin: '4px 0',
        fontSize: '0.9rem',
    },
    btnGroup: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: '15px',
    },
    detailsLink: {
        color: '#007bff',
        textDecoration: 'none',
        fontWeight: 'bold',
        fontSize: '0.9rem',
    },
    removeBtn: {
        backgroundColor: '#dc3545',
        color: '#fff',
        border: 'none',
        borderRadius: '4px',
        padding: '6px 12px',
        cursor: 'pointer',
        fontSize: '0.9rem',
        fontWeight: 'bold',
    },
    emptyContainer: {
        textAlign: 'center',
        padding: '60px 20px',
    },
    emptyText: {
        fontSize: '2.2rem',
        color: '#888',
        marginBottom: '10px',
    },
    emptySub: {
        fontSize: '1.1rem',
        color: '#666',
        marginBottom: '20px',
    },
    exploreBtn: {
        display: 'inline-block',
        backgroundColor: '#007bff',
        color: '#fff',
        textDecoration: 'none',
        padding: '10px 20px',
        borderRadius: '4px',
        fontWeight: 'bold',
    },
};

export default WatchList;