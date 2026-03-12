import { motion } from 'framer-motion';

interface CardScreenProps {
  step: number;
  numbers: number[];
  onAnswer: (yes: boolean) => void;
}

export const CardScreen = ({ step, numbers, onAnswer }: CardScreenProps) => {
  return (
    <motion.div
      className="screen card-screen"
      key={`step-${step}`} // Ensure fresh animation on each step change
      initial={{ opacity: 0, x: 300, scale: 0.9 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: -300, scale: 0.9 }}
      transition={{ duration: 0.4, type: "spring", stiffness: 200, damping: 20 }}
    >
      <div className="card-header">
        <span className="step-indicator">Card {step} of 6</span>
        <h2>Is your number here?</h2>
      </div>

      <motion.div 
        className="numbers-grid glass-panel"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        {numbers.map((num, i) => (
          <motion.div 
            key={num} 
            className="number-cell"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + (i * 0.01) }} // Stagger children slightly
            whileHover={{ scale: 1.1, backgroundColor: "rgba(255, 255, 255, 0.2)" }}
          >
            {num}
          </motion.div>
        ))}
      </motion.div>

      <div className="action-buttons">
        <motion.button
          className="danger-button glass-button"
          onClick={() => onAnswer(false)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          No
        </motion.button>
        <motion.button
          className="success-button glass-button"
          onClick={() => onAnswer(true)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Yes
        </motion.button>
      </div>
    </motion.div>
  );
};
