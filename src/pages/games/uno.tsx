import { useState } from "react";
import { SEO } from "@/components/SEO";
import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, Bot, Monitor, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { UnoGame } from "@/components/games/UnoGame";

type GameMode = "online" | "offline" | "ai" | null;
type GameStage = "mode-selection" | "setup" | "playing";

export default function UnoPage() {
  const [gameStage, setGameStage] = useState<GameStage>("mode-selection");
  const [selectedMode, setSelectedMode] = useState<GameMode>(null);
  const [playerNames, setPlayerNames] = useState<string[]>([]);
  const [aiCount, setAiCount] = useState(0);

  const handleModeSelect = (mode: GameMode) => {
    setSelectedMode(mode);
    setGameStage("setup");
  };

  const handleStartGame = (names: string[], ai: number) => {
    setPlayerNames(names);
    setAiCount(ai);
    setGameStage("playing");
  };

  const handleExit = () => {
    setGameStage("mode-selection");
    setSelectedMode(null);
    setPlayerNames([]);
    setAiCount(0);
  };

  return (
    <>
      <SEO
        title="Uno - Classic Card Game | GameNight"
        description="Play Uno online with friends or challenge AI opponents"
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
                <span className="text-5xl">🃏</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl font-display font-bold text-foreground">
                Uno
              </h1>
              
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Match colors and numbers, use action cards strategically, and don't forget to call "UNO!" when you're down to one card.
              </p>

              <div className="flex items-center justify-center gap-4 pt-4">
                <Badge variant="secondary" className="font-display text-sm px-4 py-2">
                  2-4 Players
                </Badge>
                <Badge variant="secondary" className="font-display text-sm px-4 py-2">
                  Easy
                </Badge>
                <Badge variant="default" className="font-display text-sm px-4 py-2">
                  5-15 min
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
                      Play with friends online or join public matches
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
                      Offline multiplayer on the same device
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
                      Challenge computer opponents
                    </p>
                  </Card>
                </div>
              </div>
            )}

            {gameStage === "setup" && (
              <div className="animate-fade-in">
                <div className="text-center mb-8">
                  <Button 
                    variant="outline" 
                    onClick={handleExit}
                    className="rounded-xl"
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Change Mode
                  </Button>
                </div>

                {selectedMode === "online" && <OnlineSetup />}
                {selectedMode === "offline" && <OfflineSetup onStart={handleStartGame} />}
                {selectedMode === "ai" && <AISetup onStart={handleStartGame} />}
              </div>
            )}

            {gameStage === "playing" && (
              <UnoGame playerNames={playerNames} aiCount={aiCount} onExit={handleExit} />
            )}

            {gameStage === "mode-selection" && (
              <Card className="mt-12 p-6 border-2 border-border bg-muted/30">
                <h3 className="text-xl font-display font-bold text-foreground mb-4">
                  How to Play Uno
                </h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Match the card in the discard pile by color or number</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Use action cards: Skip (next player loses turn), Reverse (change direction), Draw Two (+2 cards)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Wild cards can be played anytime and you choose the color</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Call "UNO!" when you have one card left or draw 2 penalty cards</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>First player to empty their hand wins the round</span>
                  </li>
                </ul>
              </Card>
            )}
          </div>
        </main>
      </div>
    </>
  );
}

function OnlineSetup() {
  return (
    <Card className="p-8 border-2 border-border">
      <h3 className="text-2xl font-display font-bold text-foreground mb-6 text-center">
        Online Multiplayer Setup
      </h3>
      
      <div className="space-y-6 max-w-md mx-auto">
        <div className="grid grid-cols-2 gap-4">
          <Button size="lg" className="btn-game">
            Create Room
          </Button>
          <Button size="lg" variant="outline" className="rounded-2xl border-2 font-display font-semibold">
            Join Room
          </Button>
        </div>

        <div className="text-center">
          <p className="text-sm text-muted-foreground mb-4">or</p>
          <Button variant="secondary" size="lg" className="rounded-2xl font-display w-full">
            Quick Match
          </Button>
          <p className="text-xs text-muted-foreground mt-2">
            Find players automatically
          </p>
        </div>

        <div className="bg-muted/50 rounded-xl p-4 text-center">
          <p className="text-sm text-muted-foreground">
            💡 <strong>Enable Supabase</strong> in settings to unlock online multiplayer
          </p>
        </div>
      </div>
    </Card>
  );
}

function OfflineSetup({ onStart }: { onStart: (names: string[], ai: number) => void }) {
  const [playerCount, setPlayerCount] = useState(2);
  const [names, setNames] = useState<string[]>(["Player 1", "Player 2"]);

  const handlePlayerCountChange = (count: number) => {
    setPlayerCount(count);
    const newNames = Array.from({ length: count }, (_, i) => names[i] || `Player ${i + 1}`);
    setNames(newNames);
  };

  const handleNameChange = (index: number, name: string) => {
    const newNames = [...names];
    newNames[index] = name;
    setNames(newNames);
  };

  return (
    <Card className="p-8 border-2 border-border">
      <h3 className="text-2xl font-display font-bold text-foreground mb-6 text-center">
        Offline Multiplayer Setup
      </h3>
      
      <div className="space-y-6 max-w-md mx-auto">
        <div>
          <label className="block text-sm font-semibold text-foreground mb-3">
            Number of Players
          </label>
          <div className="grid grid-cols-3 gap-3">
            {[2, 3, 4].map((count) => (
              <Button
                key={count}
                variant={playerCount === count ? "default" : "outline"}
                onClick={() => handlePlayerCountChange(count)}
                className="rounded-xl font-display"
              >
                {count} Players
              </Button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {names.map((name, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center font-display font-bold text-primary">
                P{i + 1}
              </div>
              <input
                type="text"
                value={name}
                onChange={(e) => handleNameChange(i, e.target.value)}
                placeholder={`Player ${i + 1} name`}
                className="flex-1 px-4 py-2 rounded-xl border-2 border-border bg-background focus:border-primary outline-none transition-colors"
              />
            </div>
          ))}
        </div>

        <Button size="lg" className="btn-game w-full" onClick={() => onStart(names, 0)}>
          Start Game
        </Button>
      </div>
    </Card>
  );
}

function AISetup({ onStart }: { onStart: (names: string[], ai: number) => void }) {
  const [playerName, setPlayerName] = useState("Player 1");
  const [aiCount, setAiCount] = useState(1);
  const [difficulty, setDifficulty] = useState<"easy" | "medium" | "hard">("medium");

  return (
    <Card className="p-8 border-2 border-border">
      <h3 className="text-2xl font-display font-bold text-foreground mb-6 text-center">
        Play vs AI
      </h3>
      
      <div className="space-y-6 max-w-md mx-auto">
        <div>
          <label className="block text-sm font-semibold text-foreground mb-3">
            Your Name
          </label>
          <input
            type="text"
            value={playerName}
            onChange={(e) => setPlayerName(e.target.value)}
            placeholder="Enter your name"
            className="w-full px-4 py-2 rounded-xl border-2 border-border bg-background focus:border-primary outline-none transition-colors"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-foreground mb-3">
            Number of AI Opponents
          </label>
          <div className="grid grid-cols-3 gap-3">
            {[1, 2, 3].map((count) => (
              <Button
                key={count}
                variant={aiCount === count ? "default" : "outline"}
                onClick={() => setAiCount(count)}
                className="rounded-xl font-display"
              >
                {count} AI
              </Button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-foreground mb-3">
            AI Difficulty
          </label>
          <div className="grid grid-cols-3 gap-3">
            {(["easy", "medium", "hard"] as const).map((level) => (
              <Button
                key={level}
                variant={difficulty === level ? "default" : "outline"}
                onClick={() => setDifficulty(level)}
                className="rounded-xl font-display capitalize"
              >
                {level}
              </Button>
            ))}
          </div>
        </div>

        <Button size="lg" className="btn-game w-full" onClick={() => onStart([playerName], aiCount)}>
          Start Game
        </Button>
      </div>
    </Card>
  );
}