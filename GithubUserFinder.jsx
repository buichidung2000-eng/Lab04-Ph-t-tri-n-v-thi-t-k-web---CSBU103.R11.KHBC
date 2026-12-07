// src/GithubUserFinder.jsx
import { useState } from 'react';

function GithubUserFinder() {
  const [username, setUsername] = useState('');
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function handleSearch(e) {
    e.preventDefault();
    const trimmedUsername = username.trim();
    if (!trimmedUsername) return;

    setLoading(true);
    setError(null);
    setProfile(null);

    try {
      const response = await fetch(`https://api.github.com/users/${encodeURIComponent(trimmedUsername)}`);

      if (response.status === 404) {
        throw new Error('User not found. Please check the username and try again.');
      }
      
      if (response.status === 403 || response.status === 429) {
        throw new Error('Rate limit reached, try again later.');
      }

      if (!response.ok) {
        throw new Error(`GitHub service error (status ${response.status})`);
      }

      const data = await response.json();
      setProfile(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="github-finder" style={{ maxWidth: '500px', margin: '40px auto', padding: '24px', border: '1px solid #ddd', borderRadius: '12px', fontFamily: 'sans-serif' }}>
      <h2>GitHub Profile Lookup</h2>
      
      <form onSubmit={handleSearch} style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Enter GitHub username..."
          style={{ flex: 1, padding: '8px 12px', borderRadius: '6px', border: '1px solid #ccc' }}
        />
        <button 
          type="submit" 
          disabled={loading}
          style={{ padding: '8px 16px', cursor: 'pointer', backgroundColor: '#24292e', color: '#fff', border: 'none', borderRadius: '6px' }}
        >
          {loading ? 'Searching...' : 'Search'}
        </button>
      </form>

      {loading && <p>Loading profile...</p>}
      {error && <p style={{ color: 'red', fontWeight: 'bold' }}>{error}</p>}

      {profile && (
        <div className="profile-card" style={{ display: 'flex', gap: '16px', alignItems: 'flex-start', marginTop: '20px', padding: '16px', background: '#f6f8fa', borderRadius: '8px' }}>
          <img 
            src={profile.avatar_url} 
            alt={`${profile.login} avatar`} 
            style={{ width: '80px', height: '80px', borderRadius: '50%' }}
          />
          <div>
            <h3>{profile.name || profile.login}</h3>
            <p style={{ color: '#586069', margin: '4px 0 12px' }}>@{profile.login}</p>
            <p style={{ margin: '0 0 12px' }}>{profile.bio || 'No bio available'}</p>
            <div style={{ display: 'flex', gap: '16px', fontSize: '0.9rem', color: '#24292e' }}>
              <span><strong>Repos:</strong> {profile.public_repos}</span>
              <span><strong>Followers:</strong> {profile.followers}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default GithubUserFinder;