import React, { useState } from 'react';
import Heading from './Heading';
import NumberGuessing from './NumberGuessing'; // Easy
import NumberGuessingMedium from './NumberGuessingMedium';
import NumberGuessingHard from './NumberGuessingHard';

const LandingPage = () => {
  const [level, setLevel] = useState(null);

  const handleLevelSelect = (selectedLevel) => {
    setLevel(selectedLevel);
  };

  return (
    <div>
      <Heading />

      <p className='subtitle'> 
        Welcome to the number guessing game. How well can you guess the correct
        number? Let's see — pick a level and try your luck.
      </p>

      {level === 'easy' && <NumberGuessing />}
      {level === 'medium' && <NumberGuessingMedium />}
      {level === 'hard' && <NumberGuessingHard />}

      {!level && (
        <div className="btn-container">
          <button className="btn easy" onClick={() => handleLevelSelect('easy')}>Easy</button>
          <button className="btn medium" onClick={() => handleLevelSelect('medium')}>Medium</button>
          <button className="btn hard" onClick={() => handleLevelSelect('hard')}>Hard</button>
        </div>
      )}

      {level && (
        <div style={{ marginTop: '20px' }}>
          <button onClick={() => setLevel(null)}>🔙 Back to Level Select</button>
        </div>
      )}
    </div>
  );
};

export default LandingPage;
