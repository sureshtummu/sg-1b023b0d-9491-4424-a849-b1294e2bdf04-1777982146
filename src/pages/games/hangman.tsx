import { useState } from "react";
import { SEO } from "@/components/SEO";
import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, Bot, Monitor, ArrowLeft, Lightbulb } from "lucide-react";
import Link from "next/link";
import { initializeHangmanGame, guessLetter, getDisplayWord, getAvailableLetters } from "@/lib/hangmanGame";
import { HangmanGameState, WORD_CATEGORIES } from "@/types/hangman";
import { HangmanDisplay, LetterButton } from "@/components/games/HangmanDisplay";

type GameMode = "online" | "offline" | "ai" | null;
type GameStage = "mode-selection" | "setup" | "playing";

export default function HangmanPage() {
  const [gameStage, setGameStage] = useState<GameStage>("mode-selection");
  const [selectedMode, setSelectedMode] = useState<GameMode>(null);
  const [gameState, setGameState] = useState<HangmanGameState | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);

  const handleModeSelect = (mode: GameMode) => {
    setSelectedMode(mode);
    setGameStage("setup");
  };

  const handleStartGame = () => {
    setGameState(initializeHangmanGame(selectedCategory || undefined));
    setGameStage("playing");
    setShowHint(false);
  };

  const handleGuess = (letter: string) => {
    if (!gameState) return;
    setGameState(guessLetter(gameState, letter));
  };

  const handleExit = () => {
    setGameStage("mode-selection");
    setSelectedMode(null);
    setGameState(null);
    setSelectedCategory(null);
  };

  const handleNewGame = () => {
    setGameStage("setup");
    setGameState(null);
    setShowHint(false);
  };

  const availableLetters = gameState ? getAvailableLetters(gameState) : [];
  const displayWord = gameState ? getDisplayWord(gameState) : "";

  return (
    <>
      <SEO
        title="Hangman - Word Guessing Game | GameNight"
        description="Play Hangman online! Guess the word before the hangman is complete."
      />
      
      <div className="min-h-screen flex flex-col bg-background">
        <Header />

        <main className="flex-1 container mx-auto px-4 py-12">
          <Link href="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8">
            <ArrowLeft className="w-4 h-4" />
            Back to Games
          </Link>

          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12 space-y-4 animate-fade-in">
              <div className="w-20 h-20 rounded-3xl bg-primary/20 flex items-center justify-center mx-auto mb-4">
                <span className="text-5xl">🎯</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl font-display font-bold text-foreground">
                Hangman
              </h1>
              
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Classic word guessing game. Guess letters to reveal the hidden word before the hangman is complete!
              </p>

              <div className="flex items-center justify-center gap-4 pt-4">
                <Badge variant="secondary" className="font-display text-sm px-4 py-2">
                  1-2 Players
                </Badge>
                <Badge variant="secondary" className="font-display text-sm px-4 py-2">
                  Easy
                </Badge>
                <Badge variant="default" className="font-display text-sm px-4 py-2">
                  5-10 min
                </Badge>
              </div>
            </div>

            {gameStage === "mode-selection" && (
              <div className="space-y-6 animate-fade-in" style={{ animationDelay: "100ms" }}>
                <h2 className="text-2xl font-display font-bold text-center text-foreground mb-8">
                  Choose Your Game Mode
                </h2>

                <div className="grid md:grid-cols-3 gap-6">
                  <Card 
                    className="p-8 border-2 border-border hover:border-primary transition-all cursor-pointer group game-card-hover"
                    onClick={() => handleModeSelect("online")}
                  >
                    <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                      <Users className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-display font-bold text-center mb-3 text-foreground">
                      Online Multiplayer
                    </h3>
                    <p className="text-center text-sm text-muted-foreground">
                      Play with friends online
                    </p>
                  </Card>

                  <Card 
                    className="p-8 border-2 border-border hover:border-primary transition-all cursor-pointer group game-card-hover"
                    onClick={() => handleModeSelect("offline")}
                  >
                    <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-accent/20 transition-colors">
                      <Monitor className="w-8 h-8 text-accent" />
                    </div>
                    <h3 className="text-xl font-display font-bold text-center mb-3 text-foreground">
                      Pass & Play
                    </h3>
                    <p className="text-center text-sm text-muted-foreground">
                      Play together on one device
                    </p>
                  </Card>

                  <Card 
                    className="p-8 border-2 border-border hover:border-primary transition-all cursor-pointer group game-card-hover"
                    onClick={() => handleModeSelect("ai")}
                  >
                    <div className="w-16 h-16 rounded-2xl bg-secondary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-secondary/20 transition-colors">
                      <Bot className="w-8 h-8 text-secondary" />
                    </div>
                    <h3 className="text-xl font-display font-bold text-center mb-3 text-foreground">
                      Solo Play
                    </h3>
                    <p className="text-center text-sm text-muted-foreground">
                      Play by yourself
                    </p>
                  </Card>
                </div>

                <Card className="mt-12 p-6 border-2 border-border bg-muted/30">
                  <h3 className="text-xl font-display font-bold text-foreground mb-4">
                    How to Play Hangman
                  </h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>A word is chosen from a category and displayed as blank spaces</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Guess letters one at a time to reveal the word</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Each wrong guess adds a part to the hangman</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Win by guessing the word before the hangman is complete (6 wrong guesses)</span>
                    </li>
                  </ul>
                </Card>
              </div>
            )}

            {gameStage === "setup" && (
              <Card className="max-w-md mx-auto p-8 border-2 border-border animate-fade-in">
                <h2 className="text-2xl font-display font-bold text-center text-foreground mb-6">
                  Choose Category
                </h2>

                <div className="space-y-4 mb-6">
                  <Button
                    onClick={() => setSelectedCategory(null)}
                    variant={selectedCategory === null ? "default" : "outline"}
                    className="w-full rounded-xl justify-start"
                  >
                    Random Category
                  </Button>
                  
                  {WORD_CATEGORIES.map(category => (
                    <Button
                      key={category.name}
                      onClick={() => setSelectedCategory(category.name)}
                      variant={selectedCategory === category.name ? "default" : "outline"}
                      className="w-full rounded-xl justify-start"
                    >
                      {category.name}
                    </Button>
                  ))}
                </div>

                <Button 
                  onClick={handleStartGame}
                  className="btn-game w-full"
                >
                  Start Game
                </Button>
              </Card>
            )}

            {gameStage === "playing" && gameState && (
              <div className="space-y-6 animate-fade-in">
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <Badge variant="secondary" className="font-display text-base px-4 py-2">
                    Category: {gameState.category}
                  </Badge>
                  <div className="flex gap-3">
                    <Button onClick={handleNewGame} variant="outline" className="rounded-xl">
                      New Game
                    </Button>
                    <Button onClick={handleExit} variant="outline" className="rounded-xl">
                      Exit
                    </Button>
                  </div>
                </div>

                {gameState.isGameOver && (
                  <div className={`${gameState.isWon ? "bg-primary/10 border-primary" : "bg-destructive/10 border-destructive"} border-2 rounded-xl p-6 text-center`}>
                    <h3 className={`text-2xl font-display font-bold mb-2 ${gameState.isWon ? "text-primary" : "text-destructive"}`}>
                      {gameState.isWon ? "🎉 You Won!" : "Game Over"}
                    </h3>
                    <p className="text-muted-foreground mb-2">
                      The word was: <span className="font-display font-bold text-foreground">{gameState.word}</span>
                    </p>
                  </div>
                )}

                <div className="grid lg:grid-cols-2 gap-6">
                  <HangmanDisplay 
                    wrongGuesses={gameState.wrongGuesses}
                    maxWrongGuesses={gameState.maxWrongGuesses}
                  />

                  <div className="space-y-6">
                    <Card className="p-8 border-2 border-border text-center">
                      <p className="text-4xl md:text-5xl font-display font-bold tracking-widest text-foreground mb-4">
                        {displayWord}
                      </p>
                      
                      {gameState.hint && (
                        <div className="mt-4">
                          <Button
                            onClick={() => setShowHint(!showHint)}
                            variant="outline"
                            size="sm"
                            className="rounded-xl"
                          >
                            <Lightbulb className="w-4 h-4 mr-2" />
                            {showHint ? "Hide Hint" : "Show Hint"}
                          </Button>
                          {showHint && (
                            <p className="text-sm text-muted-foreground mt-3 animate-fade-in">
                              💡 {gameState.hint}
                            </p>
                          )}
                        </div>
                      )}
                    </Card>

                    <Card className="p-6 border-2 border-border">
                      <h3 className="font-display font-bold text-foreground mb-4 text-center">
                        Select a Letter
                      </h3>
                      <div className="grid grid-cols-7 sm:grid-cols-9 gap-2">
                        {"ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map(letter => (
                          <LetterButton
                            key={letter}
                            letter={letter}
                            onClick={handleGuess}
                            disabled={!availableLetters.includes(letter) || gameState.isGameOver}
                          />
                        ))}
                      </div>
                    </Card>
                  </div>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </>
  );
}