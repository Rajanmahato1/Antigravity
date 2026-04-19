"use client";

import Link from "next/link";
import TypingTest from "@/components/TypingTest";
import KeyboardHeatmap from "@/components/KeyboardHeatmap";
import { useState } from "react";

export default function TestPage() {
  const [results, setResults] = useState(null);
  const [keyStats, setKeyStats] = useState({});
  const [duration, setDuration] = useState(30);
  const [testId, setTestId] = useState(0);

  const handleComplete = (stats) => {
    setResults(stats);
  };

  const handleKeyPress = (char, isCorrect) => {
    const key = char.toLowerCase();
    if (!/^[a-z]$/.test(key)) return;

    setKeyStats(prev => {
      const currentStat = prev[key] || { correct: 0, incorrect: 0 };
      return {
        ...prev,
        [key]: {
          correct: currentStat.correct + (isCorrect ? 1 : 0),
          incorrect: currentStat.incorrect + (isCorrect ? 0 : 1)
        }
      };
    });
  };

  const restartTest = () => {
    setResults(null);
    setKeyStats({});
    setTestId(prev => prev + 1);
  };

  return (
    <main className="container" style={{ padding: '40px 20px', minHeight: '100vh' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
        <Link href="/" style={{ textDecoration: 'none', color: 'var(--primary-color)', fontSize: '1.5rem', fontWeight: 'bold', fontFamily: 'var(--font-heading)' }}>
          TypeAI
        </Link>
        <Link href="/dashboard" className="btn-primary" style={{ padding: '8px 16px', fontSize: '1rem', background: 'transparent', border: '1px solid var(--secondary-color)', color: 'var(--text-highlight)' }}>
          Dashboard
        </Link>
      </div>

      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
          <h2 style={{ fontSize: '2rem' }}>Typing Test</h2>
          {!results && (
            <div style={{ display: 'flex', gap: '8px', background: 'var(--surface-color-solid)', padding: '4px', borderRadius: '8px' }}>
              {[15, 30, 60, 120].map(time => (
                <button
                  key={time}
                  onClick={() => { setDuration(time); restartTest(); }}
                  style={{
                    background: duration === time ? 'var(--primary-color)' : 'transparent',
                    color: duration === time ? '#000' : 'var(--text-main)',
                    border: 'none',
                    padding: '8px 16px',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontWeight: 'bold',
                    fontFamily: 'var(--font-heading)'
                  }}
                >
                  {time}s
                </button>
              ))}
            </div>
          )}
        </div>

        <TypingTest key={testId} duration={duration} onComplete={handleComplete} onKeyPress={handleKeyPress} />
        
        <KeyboardHeatmap keyStats={keyStats} />

        {results && (
          <div className="glass-panel" style={{ marginTop: '40px', background: 'rgba(76, 175, 80, 0.1)', borderColor: 'var(--success-color)' }}>
            <h3 style={{ color: 'var(--success-color)', marginBottom: '16px' }}>Test Complete! 🎉</h3>
            <p style={{ fontSize: '1.2rem', marginBottom: '8px' }}>You typed at <strong>{results.wpm} WPM</strong> with <strong>{results.accuracy}%</strong> accuracy.</p>
            <p style={{ color: 'var(--text-main)' }}>Duration: {results.time} seconds.</p>
            <p style={{ marginTop: '16px', fontSize: '0.95rem', lineHeight: '1.5' }}><strong>AI Lesson:</strong> Great job! Focus on maintaining your rhythm. You had a few hesitations, but overall great accuracy. Next time, try to keep a consistent pace to increase your WPM even further.</p>
            
            <button className="btn-primary" onClick={restartTest} style={{ marginTop: '24px' }}>
              Test Again 🔄
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
