import React, { useState } from 'react';


const NumberGuessingMedium = () => {
  const generateRandomNumber = () => {
    const target = Math.floor(Math.random() * 501);
    console.log(target);
    return target;
  
  }
  

  const [targetNumber, setTargetNumber] = useState(generateRandomNumber);
  const [guess, setGuess] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [message, setMessage] = useState('Guess a number between 1 and 500');
  const [gameOver, setGameOver] = useState(false);
  const maxAttempts = 15;

  const handleInputChange = (e) => setGuess(e.target.value);

  const handleGuess = () => {
    const numericGuess = parseInt(guess, 10);
    if (!numericGuess || numericGuess < 1 || numericGuess > 500) {
      setMessage('❌ Enter a valid number between 1 and 500!');
      setGuess('');
      return;
    }

    const newAttempts = attempts + 1;
    setAttempts(newAttempts);

    if (numericGuess === targetNumber) {
      setMessage(`🎉 Correct! You guessed it in ${newAttempts} tries.`);
      setGameOver(true);
    } else if (newAttempts >= maxAttempts) {
      setMessage(`😢 Game Over! The number was ${targetNumber}.`);
      setGameOver(true);
    } else {
      const diff = Math.abs(numericGuess - targetNumber);
      if (diff <= 20) {
        setMessage("You're very close!");
      } else if (diff <= 50) {
        setMessage("Getting warmer...");
      } else {
        setMessage("Cold guess! Try again.");
      }
    }

    setGuess('');
  };

  const handleRestart = () => {
    setTargetNumber(generateRandomNumber());
    setGuess('');
    setAttempts(0);
    setMessage('Guess a number between 1 and 500');
    setGameOver(false);
  };

  return (
    <div>
      <h2>{message}</h2>

      {!gameOver && (
        <>
          <input
            type="number"
            value={guess}
            onChange={handleInputChange}
            disabled={gameOver}
          />
          <br />
          <br />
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

export default NumberGuessingMedium;
