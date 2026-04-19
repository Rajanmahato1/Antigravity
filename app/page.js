import Link from 'next/link';

export default function Home() {
  return (
    <main className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', textAlign: 'center', padding: '40px 20px' }}>
      <div className="glass-panel" style={{ maxWidth: '800px', padding: '48px' }}>
        <h1 style={{ fontSize: '3.5rem', marginBottom: '16px' }}>
          Welcome to <span style={{ color: 'var(--primary-color)' }}>TypeAI</span>
        </h1>
        <p style={{ fontSize: '1.2rem', marginBottom: '40px', color: 'var(--text-main)', lineHeight: '1.6' }}>
          Your Smart Typing Coach! Improve your typing skills with real-time feedback, personalized challenges, and AI-driven lessons.
        </p>
        
        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/test" className="btn-primary" style={{ padding: '16px 36px', fontSize: '1.2rem' }}>
            Start Test 🚀
          </Link>
          <Link href="/dashboard" className="btn-primary" style={{ background: 'var(--surface-color-solid)', border: '1px solid var(--secondary-color)', color: 'var(--text-highlight)' }}>
            View Dashboard
          </Link>
        </div>
        
        <div style={{ marginTop: '64px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '24px', textAlign: 'left' }}>
          <div className="glass-panel" style={{ padding: '24px' }}>
            <h3 style={{ marginBottom: '12px', color: 'var(--primary-color)' }}>⚡ Real-Time Feedback</h3>
            <p style={{ fontSize: '0.95rem', lineHeight: '1.5' }}>Instant corrections, WPM, and accuracy tracking as you type.</p>
          </div>
          <div className="glass-panel" style={{ padding: '24px' }}>
            <h3 style={{ marginBottom: '12px', color: 'var(--primary-color)' }}>🧠 AI Lessons</h3>
            <p style={{ fontSize: '0.95rem', lineHeight: '1.5' }}>Personalized practice sessions based on your weak spots.</p>
          </div>
          <div className="glass-panel" style={{ padding: '24px' }}>
            <h3 style={{ marginBottom: '12px', color: 'var(--primary-color)' }}>🔥 Heatmap</h3>
            <p style={{ fontSize: '0.95rem', lineHeight: '1.5' }}>Visual tool to track key usage, speed, and error rates.</p>
          </div>
        </div>
      </div>
    </main>
  );
}
