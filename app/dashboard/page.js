import Link from 'next/link';
import Leaderboard from '@/components/Leaderboard';

export default function DashboardPage() {
  return (
    <main className="container" style={{ padding: '40px 20px', minHeight: '100vh' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
        <Link href="/" style={{ textDecoration: 'none', color: 'var(--primary-color)', fontSize: '1.5rem', fontWeight: 'bold', fontFamily: 'var(--font-heading)' }}>
          TypeAI
        </Link>
        <Link href="/test" className="btn-primary" style={{ padding: '8px 16px', fontSize: '1rem', background: 'transparent', border: '1px solid var(--secondary-color)', color: 'var(--text-highlight)' }}>
          Take a Test
        </Link>
      </div>

      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <h2 style={{ marginBottom: '32px', fontSize: '2rem' }}>Your Progress Dashboard</h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px', marginBottom: '40px' }}>
          <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <span style={{ fontSize: '0.9rem', color: 'var(--text-main)', textTransform: 'uppercase', letterSpacing: '1px' }}>Average WPM</span>
            <span style={{ fontSize: '3rem', fontWeight: 'bold', color: 'var(--primary-color)', fontFamily: 'var(--font-heading)' }}>85</span>
          </div>
          <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <span style={{ fontSize: '0.9rem', color: 'var(--text-main)', textTransform: 'uppercase', letterSpacing: '1px' }}>Average Accuracy</span>
            <span style={{ fontSize: '3rem', fontWeight: 'bold', color: 'var(--primary-color)', fontFamily: 'var(--font-heading)' }}>94%</span>
          </div>
          <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <span style={{ fontSize: '0.9rem', color: 'var(--text-main)', textTransform: 'uppercase', letterSpacing: '1px' }}>AI Lessons Completed</span>
            <span style={{ fontSize: '3rem', fontWeight: 'bold', color: 'var(--primary-color)', fontFamily: 'var(--font-heading)' }}>12</span>
          </div>
        </div>

        <div style={{ marginBottom: '40px' }}>
          <h3 style={{ marginBottom: '16px', color: 'var(--text-highlight)', fontSize: '1.2rem' }}>Recent Performance Trend</h3>
          <div className="glass-panel" style={{ height: '250px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-around', padding: '24px 24px 0 24px' }}>
            {[65, 70, 72, 68, 75, 80, 85].map((wpm, i) => (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '40px' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-main)', marginBottom: '8px' }}>{wpm}</span>
                <div style={{ 
                  width: '100%', 
                  height: `${wpm * 1.5}px`, 
                  background: 'linear-gradient(to top, var(--secondary-color), var(--primary-color))',
                  borderRadius: '4px 4px 0 0',
                  opacity: i === 6 ? 1 : 0.6
                }}></div>
              </div>
            ))}
          </div>
        </div>

        <Leaderboard />
      </div>
    </main>
  );
}
