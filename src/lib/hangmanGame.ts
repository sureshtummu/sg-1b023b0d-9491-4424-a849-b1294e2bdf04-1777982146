import { HangmanGameState, WORD_CATEGORIES } from "@/types/hangman";

export function initializeHangmanGame(categoryName?: string): HangmanGameState {
  const category = categoryName 
    ? WORD_CATEGORIES.find(c => c.name === categoryName) || WORD_CATEGORIES[0]
    : WORD_CATEGORIES[Math.floor(Math.random() * WORD_CATEGORIES.length)];
  
  const wordData = category.words[Math.floor(Math.random() * category.words.length)];
  
  return {
    word: wordData.word,
    guessedLetters: new Set(),
    wrongGuesses: 0,
    maxWrongGuesses: 6,
    category: category.name,
    isGameOver: false,
    isWon: false,
    hint: wordData.hint,
  };
}

export function guessLetter(gameState: HangmanGameState, letter: string): HangmanGameState {
  if (gameState.isGameOver) return gameState;
  
  const upperLetter = letter.toUpperCase();
  
  if (gameState.guessedLetters.has(upperLetter)) {
    return gameState;
  }
  
  const newGuessedLetters = new Set(gameState.guessedLetters);
  newGuessedLetters.add(upperLetter);
  
  const isCorrectGuess = gameState.word.includes(upperLetter);
  const newWrongGuesses = isCorrectGuess ? gameState.wrongGuesses : gameState.wrongGuesses + 1;
  
  const allLettersGuessed = gameState.word.split("").every(letter => 
    newGuessedLetters.has(letter)
  );
  
  const isGameOver = newWrongGuesses >= gameState.maxWrongGuesses || allLettersGuessed;
  const isWon = allLettersGuessed && newWrongGuesses < gameState.maxWrongGuesses;
  
  return {
    ...gameState,
    guessedLetters: newGuessedLetters,
    wrongGuesses: newWrongGuesses,
    isGameOver,
    isWon,
  };
}

export function getDisplayWord(gameState: HangmanGameState): string {
  return gameState.word
    .split("")
    .map(letter => (gameState.guessedLetters.has(letter) ? letter : "_"))
    .join(" ");
}

export function getAvailableLetters(gameState: HangmanGameState): string[] {
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  return alphabet.filter(letter => !gameState.guessedLetters.has(letter));
}

export function getHangmanParts(wrongGuesses: number): string[] {
  const parts = [
    "head",
    "body",
    "left-arm",
    "right-arm",
    "left-leg",
    "right-leg",
  ];
  return parts.slice(0, wrongGuesses);
}