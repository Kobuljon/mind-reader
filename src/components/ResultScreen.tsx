import { motion } from 'framer-motion';

interface ResultScreenProps {
  number: number;
  onReset: () => void;
}

export const ResultScreen = ({ number, onReset }: ResultScreenProps) => {
  return (
    <motion.div
      className="screen result-screen"
      initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ duration: 0.8, type: "spring", bounce: 0.5 }}
    >
      <motion.p
        className="result-subtitle"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.5 }}
      >
        The number you are thinking of is...
      </motion.p>

      <motion.div
        className="result-number-container"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ 
          delay: 1, 
          type: "spring", 
          stiffness: 100, 
          damping: 10 
        }}
      >
        <span className="result-number">{number}</span>
      </motion.div>

      <motion.button
        className="primary-button glass-button mt-8"
        onClick={onReset}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 0.5 }}
      >
        Play Again
      </motion.button>
    </motion.div>
  );
};
