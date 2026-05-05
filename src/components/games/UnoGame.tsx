import { useState, useEffect } from "react";
import { UnoGameState, UnoColor } from "@/types/uno";
import { UnoCard, CardBack } from "./UnoCard";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sparkles, AlertCircle } from "lucide-react";
import { initializeGame, canPlayCard, playCard, drawCard, makeAIMove } from "@/lib/unoGame";

interface UnoGameProps {
  playerNames: string[];
  aiCount: number;
  onExit: () => void;
}

export function UnoGame({ playerNames, aiCount, onExit }: UnoGameProps) {
  const [gameState, setGameState] = useState<UnoGameState>(() => 
    initializeGame(playerNames, aiCount)
  );
  const [selectedColor, setSelectedColor] = useState<UnoColor | null>(null);
  const [showUnoButton, setShowUnoButton] = useState(false);

  const currentPlayer = gameState.players[gameState.currentPlayerIndex];
  const topCard = gameState.discardPile[gameState.discardPile.length - 1];
  const isHumanTurn = !currentPlayer.isAI;

  useEffect(() => {
    if (currentPlayer.hand.length === 1 && !currentPlayer.hasCalledUno) {
      setShowUnoButton(true);
    } else {
      setShowUnoButton(false);
    }
  }, [currentPlayer]);

  useEffect(() => {
    if (currentPlayer.isAI && gameState.gameStatus === "playing") {
      const timer = setTimeout(() => {
        setGameState(makeAIMove(gameState));
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [currentPlayer.isAI, gameState]);

  const handlePlayCard = (cardId: string) => {
    const card = currentPlayer.hand.find((c) => c.id === cardId);
    if (!card) return;

    if (card.color === "wild") {
      setSelectedColor(card.id as any);
      return;
    }

    if (!canPlayCard(card, topCard, gameState.currentColor)) return;

    setGameState(playCard(gameState, cardId));
  };

  const handleColorChoice = (color: UnoColor) => {
    if (!selectedColor) return;
    setGameState(playCard(gameState, selectedColor as string, color));
    setSelectedColor(null);
  };

  const handleDrawCard = () => {
    setGameState(drawCard(gameState));
  };

  const handleCallUno = () => {
    const newPlayers = [...gameState.players];
    newPlayers[gameState.currentPlayerIndex] = {
      ...currentPlayer,
      hasCalledUno: true,
    };
    setGameState({ ...gameState, players: newPlayers });
    setShowUnoButton(false);
  };

  if (gameState.gameStatus === "finished") {
    return (
      <div className="min-h-[600px] flex items-center justify-center">
        <Card className="p-12 border-4 border-primary text-center space-y-6 max-w-md">
          <div className="w-24 h-24 rounded-full bg-primary flex items-center justify-center mx-auto">
            <Sparkles className="w-12 h-12 text-white" />
          </div>
          <h2 className="text-4xl font-display font-bold text-foreground">
            {gameState.winner} Wins!
          </h2>
          <p className="text-muted-foreground">
            Congratulations on a great game!
          </p>
          <div className="flex gap-4 justify-center">
            <Button onClick={() => setGameState(initializeGame(playerNames, aiCount))} className="btn-game">
              Play Again
            </Button>
            <Button onClick={onExit} variant="outline" className="rounded-xl border-2 font-display">
              Exit
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Badge variant="default" className="font-display text-base px-4 py-2">
            {currentPlayer.name}'s Turn
          </Badge>
          <Badge variant="secondary" className="font-display px-4 py-2">
            Direction: {gameState.direction === 1 ? "→" : "←"}
          </Badge>
        </div>
        <Button onClick={onExit} variant="outline" className="rounded-xl">
          Exit Game
        </Button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {gameState.players.map((player, index) => (
          <Card
            key={player.id}
            className={`p-4 border-2 ${
              index === gameState.currentPlayerIndex ? "border-primary bg-primary/5" : "border-border"
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-display font-bold text-foreground">{player.name}</h3>
              {player.isAI && <Badge variant="secondary" className="text-xs">AI</Badge>}
            </div>
            <div className="flex items-center gap-2">
              <CardBack size="sm" />
              <span className="text-2xl font-display font-bold text-primary">
                {player.hand.length}
              </span>
            </div>
            {player.hasCalledUno && (
              <Badge variant="destructive" className="mt-2 text-xs">
                UNO!
              </Badge>
            )}
          </Card>
        ))}
      </div>

      <div className="flex items-center justify-center gap-8 py-8">
        <div className="relative">
          <CardBack size="lg" className="cursor-pointer hover:scale-105 transition-transform" onClick={handleDrawCard} />
          <Badge className="absolute -top-3 -right-3 bg-accent text-accent-foreground font-display">
            {gameState.drawPile.length}
          </Badge>
        </div>

        <div className="relative">
          <UnoCard card={topCard} size="lg" />
          {gameState.currentColor !== topCard.color && (
            <div className={`absolute -bottom-4 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full border-4 border-white shadow-lg ${
              gameState.currentColor === "red" ? "bg-red-500" :
              gameState.currentColor === "yellow" ? "bg-yellow-500" :
              gameState.currentColor === "green" ? "bg-green-500" :
              "bg-blue-500"
            }`} />
          )}
        </div>
      </div>

      {showUnoButton && isHumanTurn && (
        <div className="flex justify-center">
          <Button onClick={handleCallUno} size="lg" className="btn-game gap-2 animate-bounce">
            <AlertCircle className="w-5 h-5" />
            Call UNO!
          </Button>
        </div>
      )}

      {selectedColor && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <Card className="p-8 max-w-md">
            <h3 className="text-2xl font-display font-bold text-foreground mb-6 text-center">
              Choose a Color
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {(["red", "yellow", "green", "blue"] as UnoColor[]).map((color) => (
                <button
                  key={color}
                  onClick={() => handleColorChoice(color)}
                  className={`h-24 rounded-2xl border-4 border-white shadow-xl transition-transform hover:scale-110 ${
                    color === "red" ? "bg-red-500" :
                    color === "yellow" ? "bg-yellow-500" :
                    color === "green" ? "bg-green-500" :
                    "bg-blue-500"
                  }`}
                >
                  <span className="text-white font-display font-bold text-xl capitalize">
                    {color}
                  </span>
                </button>
              ))}
            </div>
          </Card>
        </div>
      )}

      <div className="bg-card rounded-3xl p-6 border-2 border-border">
        <h3 className="font-display font-bold text-foreground mb-4">Your Hand</h3>
        {!isHumanTurn ? (
          <div className="text-center text-muted-foreground py-8">
            Waiting for {currentPlayer.name}...
          </div>
        ) : (
          <div className="flex gap-3 overflow-x-auto pb-4">
            {currentPlayer.hand.map((card) => {
              const isPlayable = canPlayCard(card, topCard, gameState.currentColor);
              return (
                <UnoCard
                  key={card.id}
                  card={card}
                  isPlayable={isPlayable}
                  onClick={() => handlePlayCard(card.id)}
                />
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}