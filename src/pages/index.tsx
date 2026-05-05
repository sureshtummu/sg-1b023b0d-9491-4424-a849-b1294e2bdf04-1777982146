import { SEO } from "@/components/SEO";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { GameCard } from "@/components/GameCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Users, Zap, Trophy, Dices, Crown } from "lucide-react";

export default function Home() {
  const games = [
    {
      title: "Uno",
      description: "Classic card game with colorful strategy",
      href: "/games/uno",
      icon: <Crown className="w-8 h-8" />,
      minPlayers: 2,
      maxPlayers: 4,
      difficulty: "Easy" as const,
      available: true,
    },
    {
      title: "Chess",
      description: "Timeless strategy board game",
      href: "/games/chess",
      icon: <Trophy className="w-8 h-8" />,
      minPlayers: 2,
      maxPlayers: 2,
      difficulty: "Hard" as const,
      available: false,
    },
    {
      title: "Tambola",
      description: "Indian Bingo with exciting prizes",
      href: "/games/tambola",
      icon: <Sparkles className="w-8 h-8" />,
      minPlayers: 2,
      maxPlayers: 10,
      difficulty: "Easy" as const,
      available: false,
    },
    {
      title: "Ludo",
      description: "Race your tokens to victory",
      href: "/games/ludo",
      icon: <Dices className="w-8 h-8" />,
      minPlayers: 2,
      maxPlayers: 4,
      difficulty: "Medium" as const,
      available: false,
    },
    {
      title: "Hangman",
      description: "Guess the word before time runs out",
      href: "/games/hangman",
      icon: <Zap className="w-8 h-8" />,
      minPlayers: 1,
      maxPlayers: 2,
      difficulty: "Easy" as const,
      available: false,
    },
    {
      title: "Guess My Number",
      description: "Find the secret number with hints",
      href: "/games/guess-number",
      icon: <Users className="w-8 h-8" />,
      minPlayers: 1,
      maxPlayers: 2,
      difficulty: "Easy" as const,
      available: false,
    },
  ];

  return (
    <>
      <SEO
        title="GameNight - Classic Multiplayer Games"
        description="Play nostalgic games like Uno, Chess, Tambola, Ludo online with friends or challenge AI opponents"
      />
      
      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1">
          <section className="relative overflow-hidden bg-gradient-to-br from-cream via-background to-muted py-20 md:py-32">
            <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5" />
            <div className="absolute top-20 left-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
            
            <div className="container mx-auto px-4 relative z-10">
              <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in">
                <Badge className="bg-primary/10 text-primary border-primary/20 px-6 py-2 font-display text-base">
                  6 Classic Games • Online & Offline
                </Badge>

                <h1 className="text-5xl md:text-7xl font-display font-bold text-foreground leading-tight">
                  Rediscover the Joy of{" "}
                  <span className="text-primary">Game Night</span>
                </h1>

                <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
                  Play timeless classics with friends online, challenge AI opponents, or enjoy offline multiplayer. No downloads, just pure fun.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                  <Button size="lg" className="btn-game">
                    <Sparkles className="w-5 h-5 mr-2" />
                    Start Playing
                  </Button>
                  
                  <Button size="lg" variant="outline" className="rounded-2xl border-2 font-display font-semibold text-lg px-8 py-4">
                    View All Games
                  </Button>
                </div>

                <div className="flex flex-wrap gap-6 justify-center pt-8">
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Users className="w-6 h-6 text-primary" />
                    </div>
                    <div className="text-left">
                      <div className="font-display font-bold text-foreground text-lg">5,000+</div>
                      <div className="text-sm">Active Players</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-muted-foreground">
                    <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                      <Zap className="w-6 h-6 text-accent" />
                    </div>
                    <div className="text-left">
                      <div className="font-display font-bold text-foreground text-lg">Real-time</div>
                      <div className="text-sm">Multiplayer</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-muted-foreground">
                    <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center">
                      <Trophy className="w-6 h-6 text-secondary" />
                    </div>
                    <div className="text-left">
                      <div className="font-display font-bold text-foreground text-lg">6 Games</div>
                      <div className="text-sm">& Growing</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="py-20 bg-background">
            <div className="container mx-auto px-4">
              <div className="text-center mb-12 space-y-4">
                <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground">
                  Choose Your Game
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  From quick 5-minute rounds to strategic marathons, there's something for everyone
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
                {games.map((game, index) => (
                  <div 
                    key={game.title}
                    className="animate-fade-in"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <GameCard {...game} />
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="py-20 bg-muted/30">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto text-center space-y-8">
                <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground">
                  Play Your Way
                </h2>
                
                <div className="grid md:grid-cols-3 gap-8 mt-12">
                  <div className="bg-card rounded-3xl p-8 border-2 border-border hover:border-primary transition-colors">
                    <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <Users className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-display font-bold mb-3 text-foreground">Online Multiplayer</h3>
                    <p className="text-muted-foreground">
                      Play with friends anywhere in the world. Create private rooms or join public matches.
                    </p>
                  </div>

                  <div className="bg-card rounded-3xl p-8 border-2 border-border hover:border-primary transition-colors">
                    <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto mb-4">
                      <Zap className="w-8 h-8 text-accent" />
                    </div>
                    <h3 className="text-xl font-display font-bold mb-3 text-foreground">vs AI</h3>
                    <p className="text-muted-foreground">
                      Challenge smart AI opponents with adjustable difficulty. Perfect for practice.
                    </p>
                  </div>

                  <div className="bg-card rounded-3xl p-8 border-2 border-border hover:border-primary transition-colors">
                    <div className="w-16 h-16 rounded-2xl bg-secondary/10 flex items-center justify-center mx-auto mb-4">
                      <Dices className="w-8 h-8 text-secondary" />
                    </div>
                    <h3 className="text-xl font-display font-bold mb-3 text-foreground">Pass & Play</h3>
                    <p className="text-muted-foreground">
                      Offline multiplayer on the same device. Great for family game nights.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}