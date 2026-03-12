import { useState, useMemo } from 'react';
import { AnimatePresence } from 'framer-motion';
import { StartScreen } from './components/StartScreen';
import { CardScreen } from './components/CardScreen';
import { ResultScreen } from './components/ResultScreen';
import { generateCards, CARD_VALUES } from './utils/cards';

function App() {
  // 0: Start Screen, 1-6: Cards, 7: Result
  const [step, setStep] = useState(0);
  const [guessedNumber, setGuessedNumber] = useState(0);

  // Memoize the cards so they are only generated once
  const allCards = useMemo(() => generateCards(), []);

  const handleStart = () => {
    setStep(1);
    setGuessedNumber(0);
  };

  const handleAnswer = (yes: boolean) => {
    if (yes) {
      // Add the value of the current card's bit position to the running total
      setGuessedNumber((prev) => prev + CARD_VALUES[step - 1]);
    }
    setStep((prev) => prev + 1);
  };

  const handleReset = () => {
    setStep(0);
    setGuessedNumber(0);
  };

  return (
    <div className="app-container">
      <AnimatePresence mode="wait">
        {step === 0 && (
          <StartScreen key="start" onStart={handleStart} />
        )}

        {step > 0 && step <= 6 && (
          <CardScreen
            key={`card-${step}`}
            step={step}
            numbers={allCards[step - 1]}
            onAnswer={handleAnswer}
          />
        )}

        {step === 7 && (
          <ResultScreen key="result" number={guessedNumber} onReset={handleReset} />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
