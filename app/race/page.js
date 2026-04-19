import Link from 'next/link';

export default function RaceArenaPage() {
  return (
    <main className="container" style={{ padding: '40px 20px', minHeight: '100vh', textAlign: 'center' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
        <Link href="/" style={{ textDecoration: 'none', color: 'var(--primary-color)', fontSize: '1.5rem', fontWeight: 'bold', fontFamily: 'var(--font-heading)' }}>
          TypeAI
        </Link>
        <Link href="/dashboard" className="btn-primary" style={{ padding: '8px 16px', fontSize: '1rem', background: 'transparent', border: '1px solid var(--secondary-color)', color: 'var(--text-highlight)' }}>
          Dashboard
        </Link>
      </div>

      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h2 style={{ marginBottom: '24px', fontSize: '2.5rem', color: 'var(--primary-color)' }}>🏎️ Typing Race Arena</h2>
        <p style={{ marginBottom: '40px', color: 'var(--text-main)', fontSize: '1.2rem' }}>
          Compete against other typists in real-time. Finding a match...
        </p>

        <div className="glass-panel" style={{ padding: '48px', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '4px', background: 'var(--surface-color-solid)' }}>
             <div style={{ width: '45%', height: '100%', background: 'var(--primary-color)', animation: 'progress 2s infinite' }}></div>
          </div>
          
          <h3 style={{ marginBottom: '24px', fontSize: '1.5rem' }}>Waiting for players...</h3>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', marginBottom: '32px' }}>
            <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'var(--primary-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: 'bold', color: '#000' }}>You</div>
            <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'var(--surface-color-solid)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', opacity: 0.5 }}>?</div>
            <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'var(--surface-color-solid)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', opacity: 0.5 }}>?</div>
          </div>

          <p style={{ color: 'var(--text-main)' }}>Estimated wait time: 0:12</p>
          
          <style dangerouslySetInnerHTML={{__html: `
            @keyframes progress {
              0% { transform: translateX(-100%); }
              100% { transform: translateX(250%); }
            }
          `}} />
        </div>
      </div>
    </main>
  );
}
