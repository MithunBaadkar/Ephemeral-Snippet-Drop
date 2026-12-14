import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api/snippets';

export default function ViewSnippet() {
  const { slug } = useParams();
  const fetchedRef = useRef(false);
  const [snippet, setSnippet] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (fetchedRef.current) return;
    fetchedRef.current = true;

    axios
      .get(`${API_URL}/${slug}`)
      .then((res) => setSnippet(res.data))
      .catch((err) => setError(err.response?.data?.error || 'Snippet not found or expired'))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <p style={{ maxWidth: 680, margin: '2rem auto' }}>Loading snippet...</p>;

  return (
    <div style={{ maxWidth: 680, margin: '2rem auto', fontFamily: 'sans-serif' }}>
      <p><Link to="/">+ Create another snippet</Link></p>
      {error ? (
        <p style={{ color: 'crimson' }}>{error}</p>
      ) : (
        <>
          <h2>{snippet.title}</h2>
          {snippet.burnAfterRead && (
            <p style={{ color: '#b45309' }}>
              Burn-after-read was enabled: this snippet has been deleted from the database.
            </p>
          )}
          <pre style={{ background: '#f4f4f5', padding: '1rem', overflowX: 'auto' }}>
            {snippet.content}
          </pre>
        </>
      )}
    </div>
  );
}