import styles from './KeyboardHeatmap.module.css';

const KEYBOARD_ROWS = [
  ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
  ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'],
  ['z', 'x', 'c', 'v', 'b', 'n', 'm']
];

export default function KeyboardHeatmap({ keyStats }) {
  const getKeyColor = (key) => {
    const stat = keyStats[key];
    if (!stat || (stat.correct === 0 && stat.incorrect === 0)) return 'var(--surface-color-solid)';
    
    const total = stat.correct + stat.incorrect;
    const errorRate = stat.incorrect / total;
    
    if (errorRate === 0) return 'rgba(76, 175, 80, 0.4)'; // green with opacity
    if (errorRate < 0.2) return 'rgba(255, 193, 7, 0.4)'; // yellow
    if (errorRate < 0.5) return 'rgba(255, 152, 0, 0.5)'; // orange
    return 'rgba(244, 67, 54, 0.6)'; // red
  };

  return (
    <div className={styles.heatmapContainer}>
      <h3 className={styles.title}>🔥 Typing Heatmap</h3>
      <p className={styles.subtitle}>Red keys indicate frequent errors. Green keys are your strong points.</p>
      
      <div className={styles.keyboard}>
        {KEYBOARD_ROWS.map((row, rowIndex) => (
          <div key={rowIndex} className={styles.row}>
            {row.map(key => (
              <div 
                key={key} 
                className={styles.key}
                style={{ backgroundColor: getKeyColor(key) }}
              >
                {key}
                {keyStats[key] && keyStats[key].incorrect > 0 && (
                  <span className={styles.errorCount}>{keyStats[key].incorrect}</span>
                )}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
