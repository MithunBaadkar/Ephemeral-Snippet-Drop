import { useState } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api/snippets';

export default function CreateSnippet() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [ttlMinutes, setTtlMinutes] = useState(60);
  const [burnAfterRead, setBurnAfterRead] = useState(false);
  const [shareUrl, setShareUrl] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setShareUrl('');
    setLoading(true);
    try {
      const res = await axios.post(API_URL, {
        title,
        content,
        ttlMinutes: Number(ttlMinutes),
        burnAfterRead,
      });
      setShareUrl(`${window.location.origin}/s/${res.data.slug}`);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create snippet');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ maxWidth: 680, margin: '2rem auto', fontFamily: 'sans-serif' }}>
      <h1>EnvDrop</h1>
      <p>Share ephemeral config / snippet links with automatic expiry or burn-after-read.</p>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '0.75rem' }}>
          <input
            type="text"
            placeholder="Title (optional, e.g., staging .env)"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{ width: '100%', padding: '0.5rem' }}
          />
        </div>
        <div style={{ marginBottom: '0.75rem' }}>
          <textarea
            rows={10}
            placeholder="Paste snippet or config content..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            style={{ width: '100%', padding: '0.5rem', fontFamily: 'monospace' }}
          />
        </div>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1rem' }}>
          <label>
            Expires in:{' '}
            <select value={ttlMinutes} onChange={(e) => setTtlMinutes(e.target.value)}>
              <option value={1}>1 minute</option>
              <option value={15}>15 minutes</option>
              <option value={60}>1 hour</option>
              <option value={1440}>24 hours</option>
            </select>
          </label>
          <label>
            <input
              type="checkbox"
              checked={burnAfterRead}
              onChange={(e) => setBurnAfterRead(e.target.checked)}
            />{' '}
            Burn after reading
          </label>
        </div>
        <button type="submit" disabled={loading}>
          {loading ? 'Creating...' : 'Create Snippet'}
        </button>
      </form>

      {error && <p style={{ color: 'crimson', marginTop: '1rem' }}>{error}</p>}

      {shareUrl && (
        <div style={{ marginTop: '1rem', padding: '0.75rem', border: '1px solid #ccc' }}>
          <strong>Shareable Link:</strong>{' '}
          <a href={shareUrl} target="_blank" rel="noreferrer">
            {shareUrl}
          </a>
        </div>
      )}
    </div>
  );
}