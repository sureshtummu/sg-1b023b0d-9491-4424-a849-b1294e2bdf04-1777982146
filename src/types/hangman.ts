export interface HangmanGameState {
  word: string;
  guessedLetters: Set<string>;
  wrongGuesses: number;
  maxWrongGuesses: number;
  category: string;
  isGameOver: boolean;
  isWon: boolean;
  hint?: string;
}

export interface WordCategory {
  name: string;
  words: Array<{ word: string; hint?: string }>;
}

export const WORD_CATEGORIES: WordCategory[] = [
  {
    name: "Animals",
    words: [
      { word: "ELEPHANT", hint: "Large mammal with a trunk" },
      { word: "GIRAFFE", hint: "Tallest land animal" },
      { word: "PENGUIN", hint: "Flightless bird from Antarctica" },
      { word: "DOLPHIN", hint: "Intelligent marine mammal" },
      { word: "KANGAROO", hint: "Jumps and has a pouch" },
    ],
  },
  {
    name: "Countries",
    words: [
      { word: "AUSTRALIA", hint: "Land down under" },
      { word: "CANADA", hint: "Known for maple syrup" },
      { word: "BRAZIL", hint: "Largest country in South America" },
      { word: "JAPAN", hint: "Land of the rising sun" },
      { word: "EGYPT", hint: "Home of the pyramids" },
    ],
  },
  {
    name: "Sports",
    words: [
      { word: "BASKETBALL", hint: "Played with a hoop and ball" },
      { word: "CRICKET", hint: "Popular in India and England" },
      { word: "TENNIS", hint: "Uses a racket and ball" },
      { word: "SWIMMING", hint: "Done in water" },
      { word: "VOLLEYBALL", hint: "Played over a net on a beach or court" },
    ],
  },
  {
    name: "Foods",
    words: [
      { word: "PIZZA", hint: "Italian dish with cheese" },
      { word: "CHOCOLATE", hint: "Sweet brown treat" },
      { word: "HAMBURGER", hint: "American fast food classic" },
      { word: "SUSHI", hint: "Japanese rice dish" },
      { word: "PASTA", hint: "Italian noodles" },
    ],
  },
];