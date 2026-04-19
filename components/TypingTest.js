"use client";

import { useState, useEffect, useRef } from "react";
import styles from "./TypingTest.module.css";

const RAW_TEXT = "TypeAI is a next-gen, AI-powered typing coach designed to improve your typing skills by providing real-time feedback, personalized challenges, and AI-driven lessons. Whether you're a beginner or a pro, TypeAI adapts to your typing style and helps you increase both your speed and accuracy. The quick brown fox jumps over the lazy dog. Programming is the art of telling another human what one wants the computer to do. Code is like humor. When you have to explain it, it's bad. A good programmer is someone who always looks both ways before crossing a one-way street. Truth can only be found in one place: the code. You might not think that programmers are artists, but programming is an extremely creative profession. It's logic-based creativity.";
const SAMPLE_TEXT = RAW_TEXT.repeat(5).trim();

export default function TypingTest({ duration = 30, onComplete, onKeyPress }) {
  const [text] = useState(SAMPLE_TEXT);
  const [userInput, setUserInput] = useState("");
  const [startTime, setStartTime] = useState(null);
  const [wpm, setWpm] = useState(0);
  const [accuracy, setAccuracy] = useState(100);
  const [isFinished, setIsFinished] = useState(false);
  const [timeLeft, setTimeLeft] = useState(duration);
  const inputRef = useRef(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  // Timer effect
  useEffect(() => {
    let interval;
    if (startTime && timeLeft > 0 && !isFinished) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [startTime, timeLeft, isFinished]);

  // Finish test when time runs out
  useEffect(() => {
    if (timeLeft === 0 && !isFinished) {
      finishTest(userInput);
    }
  }, [timeLeft, isFinished, userInput]);

  const finishTest = (finalInput) => {
    setIsFinished(true);
    let correctCount = 0;
    for (let i = 0; i < finalInput.length; i++) {
      if (finalInput[i] === text[i]) {
        correctCount++;
      }
    }
    const acc = finalInput.length > 0 ? Math.floor((correctCount / finalInput.length) * 100) : 100;
    const timeElapsedSec = duration - timeLeft;
    const finalWpm = timeElapsedSec > 0 ? Math.floor((finalInput.length / 5) / (timeElapsedSec / 60)) : 0;
    
    setWpm(finalWpm);
    setAccuracy(acc);

    if (onComplete) {
      onComplete({
        wpm: finalWpm,
        accuracy: acc,
        time: duration
      });
    }
  };

  const handleInputChange = (e) => {
    if (isFinished || timeLeft <= 0) return;
    
    const value = e.target.value;
    
    if (!startTime) {
      setStartTime(Date.now());
    }

    setUserInput(value);

    // Track key press for heatmap
    if (onKeyPress && value.length > userInput.length) {
      const charTyped = value[value.length - 1];
      const expectedChar = text[value.length - 1];
      const isCorrect = charTyped === expectedChar;
      onKeyPress(expectedChar, isCorrect);
    }

    // Calculate accuracy real-time
    let correctCount = 0;
    for (let i = 0; i < value.length; i++) {
      if (value[i] === text[i]) {
        correctCount++;
      }
    }
    const acc = value.length > 0 ? Math.floor((correctCount / value.length) * 100) : 100;
    setAccuracy(acc);

    // Calculate WPM real-time
    if (startTime) {
      const timeElapsed = (Date.now() - startTime) / 60000;
      if (timeElapsed > 0) {
        const wordsTyped = value.length / 5;
        setWpm(Math.floor(wordsTyped / timeElapsed));
      }
    }

    if (value.length === text.length) {
      finishTest(value);
    }
  };

  const handleContainerClick = () => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  const windowStart = Math.max(0, userInput.length - 40);
  const windowEnd = Math.min(text.length, windowStart + 160);

  return (
    <div className="glass-panel" onClick={handleContainerClick} style={{ cursor: "text" }}>
      <div className={styles.statsContainer}>
        <div className={styles.statItem}>
          <span className={styles.statLabel}>Time Left</span>
          <span className={styles.statValue} style={{ color: timeLeft <= 10 ? 'var(--error-color)' : 'var(--primary-color)' }}>{timeLeft}s</span>
        </div>
        <div className={styles.statItem}>
          <span className={styles.statLabel}>WPM</span>
          <span className={styles.statValue}>{wpm}</span>
        </div>
        <div className={styles.statItem}>
          <span className={styles.statLabel}>Accuracy</span>
          <span className={styles.statValue}>{accuracy}%</span>
        </div>
      </div>

      <input
        ref={inputRef}
        type="text"
        className={styles.hiddenInput}
        value={userInput}
        onChange={handleInputChange}
        disabled={isFinished}
      />

      <div className={styles.typingContainer} style={{ maxHeight: '160px', overflow: 'hidden', position: 'relative' }}>
        {text.split("").slice(windowStart, windowEnd).map((char, index) => {
          const globalIndex = windowStart + index;
          let charClass = styles.character;
          
          if (globalIndex < userInput.length) {
            charClass = userInput[globalIndex] === char ? styles.correct : styles.incorrect;
          }
          
          const isCaret = globalIndex === userInput.length;

          return (
            <span 
              key={globalIndex} 
              className={`${charClass} ${isCaret ? styles.caret : ""}`}
            >
              {char}
            </span>
          );
        })}
      </div>
    </div>
  );
}
