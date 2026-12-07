// src/QuoteApp.jsx
import { useState, useEffect } from 'react';

function QuoteApp() {
  const [quoteData, setQuoteData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  async function fetchQuote() {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('https://dummyjson.com/quotes/random', {
        cache: 'no-store', // Prevents browser caching the same quote
      });
      if (!response.ok) {
        throw new Error('Failed to fetch quote');
      }
      const data = await response.json();
      setQuoteData(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  // Automatically load a quote when the component first mounts
  useEffect(() => {
    fetchQuote();
  }, []);

  return (
    <div className="quote-app" style={{ maxWidth: '500px', margin: '40px auto', padding: '24px', border: '1px solid #ddd', borderRadius: '12px', fontFamily: 'sans-serif' }}>
      <h2>Random Quote Generator</h2>

      {loading && <p>Loading quote...</p>}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}

      {!loading && !error && quoteData && (
        <div style={{ margin: '20px 0' }}>
          <p style={{ fontSize: '1.2rem', fontStyle: 'italic' }}>&ldquo;{quoteData.quote}&rdquo;</p>
          <p style={{ textAlign: 'right', fontWeight: 'bold' }}>— {quoteData.author}</p>
        </div>
      )}

      <button 
        onClick={fetchQuote} 
        disabled={loading}
        style={{ padding: '10px 16px', cursor: 'pointer', backgroundColor: '#007bff', color: '#fff', border: 'none', borderRadius: '6px' }}
      >
        {loading ? 'Fetching...' : 'New Quote'}
      </button>
    </div>
  );
}

export default QuoteApp;