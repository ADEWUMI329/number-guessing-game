import React, { useState, useEffect } from 'react';

const NumberGuessingHard = () => {
  const generateRandomNumber = () => {
     const target = Math.floor(Math.random() * 1001);
     console.log(target);
     return target;
  }

  const [targetNumber, setTargetNumber] = useState(generateRandomNumber);
  const [guess, setGuess] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [message, setMessage] = useState('🎯 Guess a number between 1 and 1000');
  const [gameOver, setGameOver] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60);
  const maxAttempts = 7;

  useEffect(() => {
    if (gameOver) return;

    if (timeLeft === 0) {
      setMessage(`⏰ Time's up! The number was ${targetNumber}.`);
      setGameOver(true);
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, gameOver]);

  const handleInputChange = (e) => setGuess(e.target.value);

  const handleGuess = () => {
    const numericGuess = parseInt(guess, 10);
    if (!numericGuess || numericGuess < 1 || numericGuess > 1000) {
      setMessage('❌ Enter a valid number between 1 and 1000!');
      setGuess('');
      return;
    }

    const newAttempts = attempts + 1;
    setAttempts(newAttempts);

    if (numericGuess === targetNumber) {
      setMessage(`🏆 You guessed it in ${newAttempts} tries!`);
      setGameOver(true);
    } else if (newAttempts >= maxAttempts) {
      setMessage(`💥 Out of attempts! The number was ${targetNumber}.`);
      setGameOver(true);
    } else {
      setMessage(numericGuess < targetNumber ? '📉 Too low!' : '📈 Too high!');
    }

    setGuess('');
  };

  const handleRestart = () => {
    setTargetNumber(generateRandomNumber());
    setGuess('');
    setAttempts(0);
    setMessage('🎯 Guess a number between 1 and 100');
    setGameOver(false);
    setTimeLeft(60);
  };

  return (
    <div>
      <h2>{message}</h2>
      <p>🕒 Time Left: {timeLeft}s</p>
      <p>🔢 Attempts Left: {maxAttempts - attempts}</p>

      {!gameOver && (
        <>
          <input
            type="number"
            value={guess}
            onChange={handleInputChange}
            disabled={gameOver}
          />
          <br /><br />
          <button onClick={handleGuess}>Guess</button>
        </>
      )}

      {gameOver && (
        <>
          <br />
          <button onClick={handleRestart}>🔄 Play Again</button>
        </>
      )}
    </div>
  );
};

export default NumberGuessingHard;
