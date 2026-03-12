/**
 * Generates the 6 cards for the Mind Reader slider game.
 * The game is based on binary representation of numbers from 0 to 63.
 * Each card corresponds to a bit position (0 to 5) in the binary representation.
 * If a number has a '1' in the n-th bit position, it appears on the n-th card.
 */

export const generateCards = (): number[][] => {
  const cards: number[][] = Array.from({ length: 6 }, () => []);

  for (let num = 1; num <= 63; num++) {
    for (let bit = 0; bit < 6; bit++) {
      // Check if the n-th bit is set (e.g., bit 0 for the 1s place, bit 1 for 2s, etc.)
      const isBitSet = (num & (1 << bit)) !== 0;
      if (isBitSet) {
        cards[bit].push(num);
      }
    }
  }

  return cards;
};

// Represents the powers of 2 for each card (1, 2, 4, 8, 16, 32)
// This is used to add to the guessed number when the user clicks 'Yes'
export const CARD_VALUES = [1, 2, 4, 8, 16, 32];
