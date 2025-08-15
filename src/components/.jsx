import React, {useState, useEffect} from 'react';
import Heading from './Heading';

const NumberGuessing = () => {

    
    const generateRandomNumber = () => {
        const target = Math.floor(Math.random() * 101);
        console.log(target);
        return target;
    };

  

    const [targetNumber, setTargetNumber] = useState(generateRandomNumber);
    const [guess, setGuess] = useState("");
    const [attempts, setAttempts] = useState(0);
    const messages = [
        "Guess a number from 1 - 100",
        "Please, enter a valid number!",
        `💐 Congratulations, you guessed correctly at ${attempts + 1} tries.`,
        "Too low! Guess again.",
        "Too high! Guess again.",
        "You're very close!"
    ]
  
    const [message, setMessage] = useState(messages[0]);


    const handleInputChange = (e) => {
        setGuess(e.target.value);
    }

     const handleGuess = () => {
      const numericGuess = parseInt(guess, 10);
      if (!numericGuess || numericGuess < 1 || numericGuess > 500) {
        setMessage('❌ Enter a valid number between 1 and 500!');
        setGuess('');
        return;
      }
    

        setAttempts(attempts + 1);
        

        if (numericGuess === targetNumber) {
            setMessage(messages[2]);
        } else if (numericGuess < targetNumber) {
            setMessage(messages[3]);
        } else {setMessage(messages[messages.length - 1])

        } 
        setGuess("")


    }

  return (
    <div>

      <div>
        {/* <Heading/> */}

        <h2>{message}</h2>

        <input type="number" onChange={handleInputChange} value={guess} />
        
        <br /> <br />

        <button type='button' onClick={handleGuess}>Guess</button>
      </div>
    </div>
  )
}

export default NumberGuessing
