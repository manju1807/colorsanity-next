'use client';

import { useEffect } from 'react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Optionally log error to an error reporting service
    // console.error(error);
  }, []);

  return (
    <html lang="en">
      <body style={{ fontFamily: 'sans-serif', padding: 32, background: '#fff', color: '#c00' }}>
        <h1>Application Error</h1>
        <p>
          <strong>Message:</strong> {error.message}
        </p>
        {error.stack && (
          <details
            style={{
              margin: '16px 0',
              whiteSpace: 'pre-wrap',
              background: '#f9f9f9',
              color: '#333',
              padding: 16,
              borderRadius: 8,
            }}
          >
            <summary>Stack Trace</summary>
            {error.stack}
          </details>
        )}
        {error.digest && (
          <p>
            <strong>Digest:</strong> {error.digest}
          </p>
        )}
        <button
          type="button"
          style={{
            marginTop: 24,
            padding: '8px 16px',
            fontSize: 16,
            borderRadius: 4,
            background: '#222',
            color: '#fff',
            border: 'none',
            cursor: 'pointer',
          }}
          onClick={() => reset()}
        >
          Try Again
        </button>
      </body>
    </html>
  );
}
