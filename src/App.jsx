import React, { useState, useEffect, useRef } from 'react';
import SearchBar from './components/SearchBar';
import CountryList from './components/CountryList';

function App() {
  const [countries, setCountries] = useState([]);
  const [filteredCountries, setFilteredCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // useRef — Persistence without re-render (holding the timeout ID)
  const debounceTimeout = useRef(null);

  // Initial Fetch: useEffect in depth
  useEffect(() => {
    const fetchCountries = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch('https://restcountries.com/v3.1/all?fields=name,capital,currencies,flags,population,region');
        if (!response.ok) {
          throw new Error('Failed to fetch countries');
        }
        const data = await response.json();
        setCountries(data);
        setFilteredCountries(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCountries();
  }, []);

  // Search Logic with Debounce
  const handleSearch = (query) => {
    // Clear previous timeout if it exists
    if (debounceTimeout.current) {
      clearTimeout(debounceTimeout.current);
    }

    // Set a new timeout (Debouncing)
    debounceTimeout.current = setTimeout(() => {
      const filtered = countries.filter((country) =>
        country.name.common.toLowerCase().includes(query.toLowerCase())
      );
      setFilteredCountries(filtered);
    }, 500); // 500ms delay
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #4a4e69 0%, #9a8c98 100%)',
      color: '#f2e9e4',
      fontFamily: 'Segoe UI, Arial, Helvetica, sans-serif',
      fontSize: '20px',
      padding: '40px',
    }}>
      <header style={{ borderBottom: '1px solid #c9ada7' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', padding: '32px 16px', textAlign: 'center' }}>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 700, color: '#c9ada7', marginBottom: '16px', textShadow: '0 2px 8px #22223b' }}>
            Explore Countries of the World
          </h1>
        </div>
      </header>

      <main style={{ maxWidth: '900px', margin: '0 auto', padding: '16px' }}>
        <SearchBar onSearch={handleSearch} />

        {loading && (
          <div style={{ textAlign: 'center', padding: '60px 0', color: '#f2e9e4', fontSize: '1.2rem' }}>
            <p style={{ opacity: 0.7 }}>Loading countries...</p>
          </div>
        )}

        {error && (
          <div style={{ textAlign: 'center', padding: '60px 0', color: '#e63946', fontSize: '1.2rem' }}>
            <p>{error}</p>
          </div>
        )}

        {!loading && !error && (
          <CountryList countries={filteredCountries} />
        )}
      </main>
    </div>
  );
}

export default App;
