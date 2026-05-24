import { NavLink } from 'react-router-dom';
import { useTheme } from './context/ThemeContext';

function Navbar({ savedCount }) {
  const { theme, toggleTheme } = useTheme();

  return (
    <div style={styles.navContainer}>
      <div style={styles.brand}>MovieHub 🎬</div>
      <div style={styles.links}>
        <NavLink
          to="/"
          style={({ isActive }) => ({
            ...styles.text,
            color: isActive ? '#ffd700' : 'white',
            fontWeight: isActive ? 'bold' : 'normal',
          })}
        >
          Home
        </NavLink>
        <NavLink
          to="/movies"
          style={({ isActive }) => ({
            ...styles.text,
            color: isActive ? '#ffd700' : 'white',
            fontWeight: isActive ? 'bold' : 'normal',
          })}
        >
          Explore Movies
        </NavLink>
        <NavLink
          to="/watchlist"
          style={({ isActive }) => ({
            ...styles.text,
            color: isActive ? '#ffd700' : 'white',
            fontWeight: isActive ? 'bold' : 'normal',
          })}
        >
          Watchlist ({savedCount})
        </NavLink>
        <NavLink
          to="/about"
          style={({ isActive }) => ({
            ...styles.text,
            color: isActive ? '#ffd700' : 'white',
            fontWeight: isActive ? 'bold' : 'normal',
          })}
        >
          About
        </NavLink>
      </div>
      <div>
        <button onClick={toggleTheme} style={styles.themeBtn}>
          {theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
        </button>
      </div>
    </div>
  );
}

const styles = {
  navContainer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#111',
    padding: '15px 30px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
  },
  brand: {
    color: '#fff',
    fontSize: '1.4rem',
    fontWeight: 'bold',
  },
  links: {
    display: 'flex',
    gap: '24px',
  },
  text: {
    textDecoration: 'none',
    fontSize: '1rem',
    transition: 'color 0.2s',
  },
  themeBtn: {
    backgroundColor: '#fff',
    color: '#111',
    border: 'none',
    borderRadius: '4px',
    padding: '8px 12px',
    cursor: 'pointer',
    fontWeight: 'bold',
    fontSize: '0.85rem',
  },
};

export default Navbar;