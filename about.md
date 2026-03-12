# About Mind Reader

## Purpose
Mind Reader is an interactive React-based web application designed to demonstrate a fun and classic mathematical "magic" trick. The app seemingly reads your mind by guessing a secret number you have chosen, simply by asking you a short series of yes/no questions.

## How to Use
1. **Think of a number**: You will be asked to think of any number between 1 and 63. Keep it a secret!
2. **Answer the questions**: The app will show you a series of 6 screens (or "cards"), each containing a grid of various numbers. For each card, you just need to confirm whether your secret number appears on the screen by clicking **"Yes"** or **"No"**.
3. **The Reveal**: After you've answered the question for all 6 cards, the app will instantly "read your mind" and reveal the exact number you were thinking of.

## What it is Based On
This trick is fundamentally based on **binary mathematics** (the base-2 number system). 

Every number from 1 to 63 can be represented as a unique sum of the first six powers of 2: **1, 2, 4, 8, 16, and 32**. 

Each of the 6 cards in the game corresponds to one of these powers of 2:
- The first card contains all numbers whose binary representation has a `1` in the 1s place (e.g., 1, 3, 5, 7...).
- The second card contains all numbers with a `1` in the 2s place (e.g., 2, 3, 6, 7...).
- This pattern continues up to the sixth card, which corresponds to the 32s place (e.g., 32-63).

When you answer **"Yes"** to a card, the app simply takes the corresponding power of 2 for that card and adds it to a running total behind the scenes. Because of how binary numbers work, by the end of the 6 cards, the sum of those values will exactly equal your chosen number!
