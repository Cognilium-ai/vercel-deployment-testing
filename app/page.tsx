export default function Home() {
  return (
    <main style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      <h1 style={{ fontSize: '3rem', margin: '0' }}>Hello World</h1>
      <p style={{ fontSize: '1.5rem', color: '#666' }}>Welcome to Next.js!</p>
    </main>
  )
}