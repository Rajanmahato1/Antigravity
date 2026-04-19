export default function Leaderboard() {
  const dummyData = [
    { rank: 1, name: "TypingGod99", wpm: 145, accuracy: 99.8 },
    { rank: 2, name: "Speedster", wpm: 132, accuracy: 98.5 },
    { rank: 3, name: "NinjaKeys", wpm: 128, accuracy: 97.2 },
    { rank: 4, name: "You (Guest)", wpm: 85, accuracy: 94.0 },
    { rank: 5, name: "Beginner123", wpm: 45, accuracy: 88.0 },
  ];

  return (
    <div className="glass-panel" style={{ padding: '32px' }}>
      <h3 style={{ marginBottom: '24px', fontSize: '1.5rem', color: 'var(--primary-color)' }}>🏆 Global Leaderboard</h3>
      
      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
        <thead>
          <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', color: 'var(--text-main)' }}>
            <th style={{ padding: '12px 8px' }}>Rank</th>
            <th style={{ padding: '12px 8px' }}>Name</th>
            <th style={{ padding: '12px 8px' }}>WPM</th>
            <th style={{ padding: '12px 8px' }}>Accuracy</th>
          </tr>
        </thead>
        <tbody>
          {dummyData.map((user) => (
            <tr key={user.rank} style={{ 
              borderBottom: '1px solid rgba(255,255,255,0.05)',
              backgroundColor: user.name.includes("You") ? 'rgba(102, 252, 241, 0.1)' : 'transparent',
              fontWeight: user.name.includes("You") ? 'bold' : 'normal'
            }}>
              <td style={{ padding: '16px 8px' }}>#{user.rank}</td>
              <td style={{ padding: '16px 8px', color: 'var(--text-highlight)' }}>{user.name}</td>
              <td style={{ padding: '16px 8px', color: 'var(--primary-color)' }}>{user.wpm}</td>
              <td style={{ padding: '16px 8px' }}>{user.accuracy}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
