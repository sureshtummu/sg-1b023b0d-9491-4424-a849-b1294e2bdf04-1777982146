import { useState } from "react";
import { SEO } from "@/components/SEO";
import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, Bot, Monitor, ArrowLeft, Trophy } from "lucide-react";
import Link from "next/link";
import { ChessBoard, CapturedPieces } from "@/components/games/ChessBoard";
import { initializeChessGame, getAllValidMoves, makeMove } from "@/lib/chessGame";
import { ChessGameState } from "@/types/chess";

type GameMode = "online" | "offline" | "ai" | null;
type GameStage = "mode-selection" | "playing";

export default function ChessPage() {
  const [gameStage, setGameStage] = useState<GameStage>("mode-selection");
  const [selectedMode, setSelectedMode] = useState<GameMode>(null);
  const [gameState, setGameState] = useState<ChessGameState>(initializeChessGame());

  const handleModeSelect = (mode: GameMode) => {
    setSelectedMode(mode);
    setGameState(initializeChessGame());
    setGameStage("playing");
  };

  const handleSquareClick = (row: number, col: number) => {
    const clickedPiece = gameState.board[row][col];
    
    if (gameState.selectedSquare) {
      const isValidMove = gameState.validMoves.some(([r, c]) => r === row && c === col);
      
      if (isValidMove) {
        const newState = makeMove(gameState, gameState.selectedSquare, [row, col]);
        setGameState(newState);
      } else if (clickedPiece && clickedPiece.color === gameState.currentTurn) {
        const validMoves = getAllValidMoves(gameState.board, [row, col]);
        setGameState({
          ...gameState,
          selectedSquare: [row, col],
          validMoves,
        });
      } else {
        setGameState({
          ...gameState,
          selectedSquare: null,
          validMoves: [],
        });
      }
    } else if (clickedPiece && clickedPiece.color === gameState.currentTurn) {
      const validMoves = getAllValidMoves(gameState.board, [row, col]);
      setGameState({
        ...gameState,
        selectedSquare: [row, col],
        validMoves,
      });
    }
  };

  const handleExit = () => {
    setGameStage("mode-selection");
    setSelectedMode(null);
    setGameState(initializeChessGame());
  };

  const handleNewGame = () => {
    setGameState(initializeChessGame());
  };

  return (
    <>
      <SEO
        title="Chess - Strategy Board Game | GameNight"
        description="Play chess online with friends or challenge AI opponents"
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
                <span className="text-5xl">♟️</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl font-display font-bold text-foreground">
                Chess
              </h1>
              
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                The timeless game of strategy. Outmaneuver your opponent and checkmate their king.
              </p>

              <div className="flex items-center justify-center gap-4 pt-4">
                <Badge variant="secondary" className="font-display text-sm px-4 py-2">
                  2 Players
                </Badge>
                <Badge variant="secondary" className="font-display text-sm px-4 py-2">
                  Hard
                </Badge>
                <Badge variant="default" className="font-display text-sm px-4 py-2">
                  15-60 min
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
                      Challenge friends online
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
                      Play with someone next to you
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
                    How to Play Chess
                  </h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Each piece moves differently: King (1 square any direction), Queen (any direction), Rook (straight lines), Bishop (diagonals), Knight (L-shape), Pawn (forward)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Capture opponent pieces by moving to their square</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Protect your King - if it's in "check", you must move it to safety</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Checkmate (king cannot escape check) wins the game</span>
                    </li>
                  </ul>
                </Card>
              </div>
            )}

            {gameStage === "playing" && (
              <div className="space-y-6 animate-fade-in">
                <div className="flex items-center justify-between">
                  <Badge variant="default" className="font-display text-base px-4 py-2">
                    {gameState.currentTurn === "white" ? "White" : "Black"}'s Turn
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

                {gameState.isCheck && (
                  <div className="bg-destructive/10 border-2 border-destructive rounded-xl p-4 text-center">
                    <p className="font-display font-bold text-destructive">
                      Check! The {gameState.currentTurn} king is under attack!
                    </p>
                  </div>
                )}

                <div className="grid lg:grid-cols-[1fr,auto,1fr] gap-6 items-start">
                  <div className="space-y-4">
                    <Card className="p-4 border-2 border-border">
                      <h3 className="font-display font-bold text-foreground mb-3">
                        Captured by White
                      </h3>
                      <CapturedPieces pieces={gameState.capturedPieces.white} color="white" />
                    </Card>
                  </div>

                  <div className="flex justify-center">
                    <ChessBoard gameState={gameState} onSquareClick={handleSquareClick} />
                  </div>

                  <div className="space-y-4">
                    <Card className="p-4 border-2 border-border">
                      <h3 className="font-display font-bold text-foreground mb-3">
                        Captured by Black
                      </h3>
                      <CapturedPieces pieces={gameState.capturedPieces.black} color="black" />
                    </Card>

                    <Card className="p-4 border-2 border-border">
                      <h3 className="font-display font-bold text-foreground mb-3">
                        Move History
                      </h3>
                      <div className="max-h-64 overflow-y-auto space-y-1">
                        {gameState.moveHistory.length === 0 ? (
                          <p className="text-sm text-muted-foreground">No moves yet</p>
                        ) : (
                          gameState.moveHistory.map((move, i) => (
                            <div key={i} className="text-sm font-mono">
                              {i + 1}. {String.fromCharCode(97 + move.from[1])}{8 - move.from[0]} → {String.fromCharCode(97 + move.to[1])}{8 - move.to[0]}
                            </div>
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