import { useState } from "react";
import { SEO } from "@/components/SEO";
import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, Bot, Monitor, ArrowLeft, Dices } from "lucide-react";
import Link from "next/link";
import { initializeLudoGame, rollDice, getMovableTokens, moveToken, getTokenColor } from "@/lib/ludoGame";
import { LudoGameState, LudoColor } from "@/types/ludo";
import { cn } from "@/lib/utils";

type GameMode = "online" | "offline" | "ai" | null;
type GameStage = "mode-selection" | "setup" | "playing";

const PLAYER_COLORS: LudoColor[] = ["red", "blue", "green", "yellow"];

export default function LudoPage() {
  const [gameStage, setGameStage] = useState<GameStage>("mode-selection");
  const [selectedMode, setSelectedMode] = useState<GameMode>(null);
  const [gameState, setGameState] = useState<LudoGameState | null>(null);
  const [numPlayers, setNumPlayers] = useState(2);

  const handleModeSelect = (mode: GameMode) => {
    setSelectedMode(mode);
    setGameStage("setup");
  };

  const handleStartGame = () => {
    const playerConfigs = Array.from({ length: numPlayers }, (_, i) => ({
      name: selectedMode === "ai" && i > 0 ? `Computer ${i}` : `Player ${i + 1}`,
      color: PLAYER_COLORS[i],
      isAI: selectedMode === "ai" && i > 0,
    }));
    
    setGameState(initializeLudoGame(playerConfigs));
    setGameStage("playing");
  };

  const handleRollDice = () => {
    if (!gameState || !gameState.canRoll) return;
    
    const value = rollDice();
    setGameState({
      ...gameState,
      diceValue: value,
      canRoll: false,
    });
  };

  const handleTokenClick = (tokenId: string) => {
    if (!gameState || !gameState.diceValue) return;
    
    const currentPlayer = gameState.players[gameState.currentPlayerIndex];
    const movableTokens = getMovableTokens(currentPlayer, gameState.diceValue, gameState.players);
    
    if (movableTokens.some(t => t.id === tokenId)) {
      const newState = moveToken(gameState, tokenId, gameState.diceValue);
      setGameState(newState);
    }
  };

  const handleExit = () => {
    setGameStage("mode-selection");
    setSelectedMode(null);
    setGameState(null);
  };

  const handleNewGame = () => {
    setGameStage("setup");
    setGameState(null);
  };

  const currentPlayer = gameState ? gameState.players[gameState.currentPlayerIndex] : null;
  const movableTokens = gameState && gameState.diceValue && currentPlayer
    ? getMovableTokens(currentPlayer, gameState.diceValue, gameState.players)
    : [];

  return (
    <>
      <SEO
        title="Ludo - Classic Board Game | GameNight"
        description="Play Ludo online with friends. Roll dice, race to finish!"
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
                <span className="text-5xl">🎲</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl font-display font-bold text-foreground">
                Ludo
              </h1>
              
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Classic board game of racing and strategy. Roll the dice and be the first to get all tokens home!
              </p>

              <div className="flex items-center justify-center gap-4 pt-4">
                <Badge variant="secondary" className="font-display text-sm px-4 py-2">
                  2-4 Players
                </Badge>
                <Badge variant="secondary" className="font-display text-sm px-4 py-2">
                  Easy
                </Badge>
                <Badge variant="default" className="font-display text-sm px-4 py-2">
                  20-40 min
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
                      Play vs AI
                    </h3>
                    <p className="text-center text-sm text-muted-foreground">
                      Challenge the computer
                    </p>
                  </Card>
                </div>

                <Card className="mt-12 p-6 border-2 border-border bg-muted/30">
                  <h3 className="text-xl font-display font-bold text-foreground mb-4">
                    How to Play Ludo
                  </h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Roll a 6 to bring a token out of home base</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Move tokens clockwise around the board based on dice roll</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Capture opponent tokens by landing on their position (except safe zones)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Get all 4 tokens to the finish line to win! Rolling a 6 gives you another turn.</span>
                    </li>
                  </ul>
                </Card>
              </div>
            )}

            {gameStage === "setup" && (
              <Card className="max-w-md mx-auto p-8 border-2 border-border animate-fade-in">
                <h2 className="text-2xl font-display font-bold text-center text-foreground mb-6">
                  Game Setup
                </h2>

                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-sm font-display font-bold text-foreground">
                      Number of Players (2-4)
                    </label>
                    <div className="grid grid-cols-3 gap-3">
                      {[2, 3, 4].map(num => (
                        <Button
                          key={num}
                          onClick={() => setNumPlayers(num)}
                          variant={numPlayers === num ? "default" : "outline"}
                          className="rounded-xl"
                        >
                          {num} Players
                        </Button>
                      ))}
                    </div>
                  </div>

                  <Button 
                    onClick={handleStartGame}
                    className="btn-game w-full"
                  >
                    Start Game
                  </Button>
                </div>
              </Card>
            )}

            {gameStage === "playing" && gameState && (
              <div className="space-y-6 animate-fade-in">
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div className="flex items-center gap-4">
                    {currentPlayer && (
                      <Badge variant="default" className="font-display text-base px-4 py-2">
                        <div className={cn("w-3 h-3 rounded-full mr-2", getTokenColor(currentPlayer.color))} />
                        {currentPlayer.name}'s Turn
                      </Badge>
                    )}
                    {gameState.diceValue && (
                      <Badge variant="secondary" className="font-display text-base px-4 py-2">
                        Rolled: {gameState.diceValue}
                      </Badge>
                    )}
                  </div>
                  <div className="flex gap-3">
                    <Button onClick={handleNewGame} variant="outline" className="rounded-xl">
                      New Game
                    </Button>
                    <Button onClick={handleExit} variant="outline" className="rounded-xl">
                      Exit
                    </Button>
                  </div>
                </div>

                {gameState.winner && (
                  <div className="bg-primary/10 border-2 border-primary rounded-xl p-6 text-center">
                    <h3 className="text-2xl font-display font-bold text-primary mb-2">
                      🎉 {gameState.winner.name} Wins!
                    </h3>
                    <p className="text-muted-foreground">All tokens reached home!</p>
                  </div>
                )}

                <div className="grid lg:grid-cols-[1fr,auto] gap-6">
                  <div className="flex justify-center">
                    <div className="relative w-full max-w-2xl aspect-square bg-cream border-8 border-foreground rounded-3xl shadow-2xl p-4">
                      <div className="absolute inset-0 grid grid-cols-15 grid-rows-15 gap-1 p-4">
                        {gameState.players.map(player => (
                          <div key={player.id}>
                            {player.tokens.map(token => (
                              <div
                                key={token.id}
                                onClick={() => handleTokenClick(token.id)}
                                className={cn(
                                  "w-8 h-8 rounded-full border-4 border-white shadow-lg transition-all",
                                  getTokenColor(token.color),
                                  movableTokens.some(t => t.id === token.id) && "ring-4 ring-accent animate-pulse cursor-pointer scale-110",
                                  "hover:scale-110"
                                )}
                              />
                            ))}
                          </div>
                        ))}
                      </div>

                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="w-32 h-32 rounded-2xl bg-white border-4 border-foreground shadow-xl flex items-center justify-center">
                          <span className="text-4xl font-display font-bold text-foreground">🏁</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="lg:w-80 space-y-4">
                    <Card className="p-6 border-2 border-border">
                      <Button
                        onClick={handleRollDice}
                        disabled={!gameState.canRoll || !!gameState.winner}
                        className="btn-game w-full"
                        size="lg"
                      >
                        <Dices className="w-5 h-5 mr-2" />
                        Roll Dice
                      </Button>
                    </Card>

                    <Card className="p-4 border-2 border-border">
                      <h3 className="font-display font-bold text-foreground mb-3">
                        Players
                      </h3>
                      <div className="space-y-2">
                        {gameState.players.map((player, index) => (
                          <div
                            key={player.id}
                            className={cn(
                              "flex items-center justify-between p-3 rounded-xl transition-all",
                              index === gameState.currentPlayerIndex ? "bg-primary/10 border-2 border-primary" : "bg-muted/30"
                            )}
                          >
                            <div className="flex items-center gap-2">
                              <div className={cn("w-4 h-4 rounded-full", getTokenColor(player.color))} />
                              <span className="font-display font-bold text-sm">{player.name}</span>
                            </div>
                            <span className="text-xs text-muted-foreground">
                              {player.tokens.filter(t => t.isFinished).length}/4
                            </span>
                          </div>
                        ))}
                      </div>
                    </Card>

                    <Card className="p-4 border-2 border-border bg-muted/20">
                      <h3 className="font-display font-bold text-foreground mb-3 text-sm">
                        Move History
                      </h3>
                      <div className="max-h-48 overflow-y-auto space-y-1">
                        {gameState.moveHistory.length === 0 ? (
                          <p className="text-xs text-muted-foreground">No moves yet</p>
                        ) : (
                          gameState.moveHistory.slice(-10).reverse().map((move, i) => (
                            <p key={i} className="text-xs text-muted-foreground">
                              {move}
                            </p>
                          ))
                        )}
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