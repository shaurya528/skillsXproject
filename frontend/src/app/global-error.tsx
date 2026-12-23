'use client';

// The last safety net: it replaces the whole page when even the main layout fails,
// so it cannot use the design tokens and styles itself
export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          fontFamily: 'system-ui, sans-serif',
          background: '#fbfaf7',
          color: '#1b1b2f',
        }}
      >
        <main
          style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 24,
            textAlign: 'center',
          }}
        >
          <h1>Something went wrong</h1>
          <p style={{ color: '#5e5e73', maxWidth: 420 }}>
            We hit an unexpected problem. Please try again in a moment.
          </p>
          <button
            onClick={reset}
            style={{
              marginTop: 16,
              height: 44,
              padding: '0 20px',
              border: 0,
              borderRadius: 8,
              background: '#0f766e',
              color: '#fff',
              fontSize: 16,
              cursor: 'pointer',
            }}
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
