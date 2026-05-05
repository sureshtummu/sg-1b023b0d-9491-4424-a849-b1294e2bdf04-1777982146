import { useState } from "react";
import { SEO } from "@/components/SEO";
import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Users, Bot, Monitor, ArrowLeft, Play, Trophy } from "lucide-react";
import Link from "next/link";
import { TambolaTicketDisplay, CalledNumbersDisplay } from "@/components/games/TambolaTicket";
import { initializeTambolaGame, callNextNumber, markNumber, claimWin, autoMarkTicket } from "@/lib/tambolaGame";
import { TambolaGameState, TambolaWinType } from "@/types/tambola";

type GameMode = "online" | "offline" | "ai" | null;
type GameStage = "mode-selection" | "setup" | "playing";

export default function TambolaPage() {
  const [gameStage, setGameStage] = useState<GameStage>("mode-selection");
  const [selectedMode, setSelectedMode] = useState<GameMode>(null);
  const [gameState, setGameState] = useState<TambolaGameState | null>(null);
  const [playerName, setPlayerName] = useState("Player 1");
  const [numTickets, setNumTickets] = useState(1);
  const [autoCall, setAutoCall] = useState(false);

  const handleModeSelect = (mode: GameMode) => {
    setSelectedMode(mode);
    setGameStage("setup");
  };

  const handleStartGame = () => {
    const players = selectedMode === "ai" 
      ? [playerName, "Computer"] 
      : selectedMode === "offline"
      ? [playerName, "Player 2"]
      : [playerName];
    
    setGameState(initializeTambolaGame(players, numTickets));
    setGameStage("playing");
  };

  const handleCallNumber = () => {
    if (!gameState) return;
    setGameState(callNextNumber(gameState));
  };

  const handleMarkNumber = (playerId: string, ticketId: string, number: number) => {
    if (!gameState) return;
    setGameState(markNumber(gameState, playerId, ticketId, number));
  };

  const handleClaim = (playerId: string, ticketId: string, winType: TambolaWinType) => {
    if (!gameState) return;
    setGameState(claimWin(gameState, playerId, ticketId, winType));
  };

  const handleAutoMark = (playerId: string, ticketId: string) => {
    if (!gameState) return;
    setGameState(autoMarkTicket(gameState, playerId, ticketId));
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

  return (
    <>
      <SEO
        title="Tambola (Housie) - Classic Bingo Game | GameNight"
        description="Play Tambola online with friends or family. Mark numbers and claim wins!"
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
                Tambola
              </h1>
              
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Also known as Housie or Bingo. Mark your ticket as numbers are called and claim your wins!
              </p>

              <div className="flex items-center justify-center gap-4 pt-4">
                <Badge variant="secondary" className="font-display text-sm px-4 py-2">
                  2+ Players
                </Badge>
                <Badge variant="secondary" className="font-display text-sm px-4 py-2">
                  Easy
                </Badge>
                <Badge variant="default" className="font-display text-sm px-4 py-2">
                  15-30 min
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
                    How to Play Tambola
                  </h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Each player gets one or more tickets with 15 random numbers (1-90)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Numbers are called randomly - mark them on your ticket when called</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Claim wins: Top Line (top row complete), Middle Line, Bottom Line, or Full House (all numbers)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>First player to complete each pattern wins that prize!</span>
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
                      Your Name
                    </label>
                    <Input
                      value={playerName}
                      onChange={(e) => setPlayerName(e.target.value)}
                      placeholder="Enter your name"
                      className="rounded-xl"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-display font-bold text-foreground">
                      Tickets per Player (1-3)
                    </label>
                    <Input
                      type="number"
                      min={1}
                      max={3}
                      value={numTickets}
                      onChange={(e) => setNumTickets(Math.min(3, Math.max(1, parseInt(e.target.value) || 1)))}
                      className="rounded-xl"
                    />
                  </div>

                  <Button 
                    onClick={handleStartGame} 
                    disabled={!playerName.trim()}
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
                  <div className="flex gap-3 flex-wrap">
                    {Object.entries(gameState.winners).map(([type, winner]) => (
                      winner && (
                        <Badge key={type} variant="default" className="font-display text-sm px-4 py-2">
                          <Trophy className="w-3 h-3 mr-1" />
                          {type.replace(/([A-Z])/g, ' $1').trim()}: {winner}
                        </Badge>
                      )
                    ))}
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

                {!gameState.isGameActive && (
                  <div className="bg-primary/10 border-2 border-primary rounded-xl p-6 text-center">
                    <h3 className="text-2xl font-display font-bold text-primary mb-2">
                      Game Over!
                    </h3>
                    <p className="text-muted-foreground">All prizes claimed!</p>
                  </div>
                )}

                <div className="grid lg:grid-cols-[1fr,auto] gap-6">
                  <div className="space-y-6">
                    {gameState.players.map((player, playerIndex) => (
                      <div key={player.id} className="space-y-4">
                        <div className="flex items-center justify-between">
                          <h3 className="text-xl font-display font-bold text-foreground">
                            {player.name}'s Tickets
                          </h3>
                          {player.id === gameState.players[0].id && (
                            <Button
                              onClick={() => player.tickets.forEach(t => handleAutoMark(player.id, t.id))}
                              variant="outline"
                              size="sm"
                              className="rounded-xl"
                            >
                              Auto Mark All
                            </Button>
                          )}
                        </div>

                        <div className="grid gap-4">
                          {player.tickets.map((ticket) => (
                            <TambolaTicketDisplay
                              key={ticket.id}
                              ticket={ticket}
                              calledNumbers={gameState.calledNumbers}
                              onMarkNumber={(num) => handleMarkNumber(player.id, ticket.id, num)}
                              onClaim={(winType) => handleClaim(player.id, ticket.id, winType)}
                              canClaim={player.id === gameState.players[0].id}
                            />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="lg:w-80 space-y-4">
                    <CalledNumbersDisplay 
                      calledNumbers={gameState.calledNumbers}
                      lastCalled={gameState.lastCalledNumber}
                    />

                    <Button
                      onClick={handleCallNumber}
                      disabled={!gameState.isGameActive || gameState.remainingNumbers.length === 0}
                      className="btn-game w-full"
                      size="lg"
                    >
                      <Play className="w-5 h-5 mr-2" />
                      Call Next Number
                    </Button>

                    <Card className="p-4 border-2 border-border bg-muted/20">
                      <p className="text-sm text-center text-muted-foreground">
                        {gameState.remainingNumbers.length} numbers remaining
                      </p>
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