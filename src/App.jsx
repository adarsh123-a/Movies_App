import { useState, useCallback, useEffect } from 'react';
import './App.css';
import Navbar from './Navbar';
import { Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import Movie from './pages/Movies';
import MovieDetails from './pages/Movie_Details';
import About from './pages/About';
import WatchList from './pages/WatchList';
import NotFound from './pages/NotFound';
import { useTheme } from './context/ThemeContext';

function App() {
  const { theme } = useTheme();
  const [savedItems, setSavedItems] = useState(() => {
    const localData = localStorage.getItem('watchlist');
    return localData ? JSON.parse(localData) : [];
  });

  useEffect(() => {
    localStorage.setItem('watchlist', JSON.stringify(savedItems));
  }, [savedItems]);
  const saveItem = useCallback((movie) => {
    setSavedItems((prev) => {
      if (prev.some((item) => item.id === movie.id)) {
        alert('Item already saved!');
        return prev;
      }
      return [...prev, movie];
    });
  }, []);

  const removeItem = useCallback((movieId) => {
    setSavedItems((prev) => prev.filter((item) => item.id !== movieId));
  }, []);

  const appStyle = theme === 'dark' ? styles.darkApp : styles.lightApp;

  return (
    <div style={appStyle}>
      <Navbar savedCount={savedItems.length} />
      <div style={styles.content}>
        <Routes>
          <Route path="/" element={<Home savedCount={savedItems.length} />} />
          <Route
            path="/movies"
            element={<Movie savedItems={savedItems} saveItem={saveItem} />}
          />
          <Route
            path="/movies/:movieId"
            element={<MovieDetails savedItems={savedItems} saveItem={saveItem} />}
          />
          <Route
            path="/watchlist"
            element={<WatchList savedItems={savedItems} removeItem={removeItem} />}
          />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </div>
  );
}

const styles = {
  lightApp: {
    backgroundColor: '#ffffff',
    color: '#333333',
    minHeight: '100vh',
    fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    transition: 'background-color 0.3s, color 0.3s',
  },
  darkApp: {
    backgroundColor: '#181818',
    color: '#f5f5f5',
    minHeight: '100vh',
    fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    transition: 'background-color 0.3s, color 0.3s',
  },
  content: {
    padding: '20px',
    maxWidth: '1200px',
    margin: '0 auto',
  },
};

export default App;
