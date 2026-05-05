import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { User, Trophy, Settings } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center group-hover:scale-110 transition-transform">
            <span className="text-2xl">🎮</span>
          </div>
          <div>
            <h1 className="text-2xl font-display font-bold text-foreground">
              GameNight
            </h1>
            <p className="text-xs text-muted-foreground">
              Classic Games, Modern Fun
            </p>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <Link href="/games" className="text-foreground hover:text-primary transition-colors font-semibold">
            Games
          </Link>
          <Link href="/leaderboard" className="text-foreground hover:text-primary transition-colors font-semibold">
            Leaderboard
          </Link>
          <Link href="/about" className="text-foreground hover:text-primary transition-colors font-semibold">
            About
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" className="rounded-xl">
            <Trophy className="w-5 h-5" />
          </Button>
          
          <Button variant="ghost" size="icon" className="rounded-xl">
            <Settings className="w-5 h-5" />
          </Button>

          <Button className="rounded-xl bg-primary hover:bg-primary/90 gap-2">
            <User className="w-4 h-4" />
            <span className="hidden sm:inline">Profile</span>
          </Button>
        </div>
      </div>
    </header>
  );
}