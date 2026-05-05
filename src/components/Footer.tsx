import Link from "next/link";
import { Github, Twitter, Mail } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-muted/30 mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-3xl">🎮</span>
              <h3 className="text-xl font-display font-bold text-foreground">
                GameNight
              </h3>
            </div>
            <p className="text-sm text-muted-foreground">
              Bringing classic games to life with modern multiplayer features. Play with friends, challenge AI, or compete globally.
            </p>
          </div>

          <div>
            <h4 className="font-display font-semibold text-foreground mb-4">Games</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/games/uno" className="text-muted-foreground hover:text-primary transition-colors">Uno</Link></li>
              <li><Link href="/games/chess" className="text-muted-foreground hover:text-primary transition-colors">Chess</Link></li>
              <li><Link href="/games/tambola" className="text-muted-foreground hover:text-primary transition-colors">Tambola</Link></li>
              <li><Link href="/games/ludo" className="text-muted-foreground hover:text-primary transition-colors">Ludo</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-foreground mb-4">Community</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/leaderboard" className="text-muted-foreground hover:text-primary transition-colors">Leaderboard</Link></li>
              <li><Link href="/tournaments" className="text-muted-foreground hover:text-primary transition-colors">Tournaments</Link></li>
              <li><Link href="/rules" className="text-muted-foreground hover:text-primary transition-colors">Game Rules</Link></li>
              <li><Link href="/support" className="text-muted-foreground hover:text-primary transition-colors">Support</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-foreground mb-4">Connect</h4>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 rounded-xl bg-card border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-all">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-xl bg-card border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-all">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-xl bg-card border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-all">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>© {currentYear} GameNight. All rights reserved. Built with ❤️ for game lovers.</p>
        </div>
      </div>
    </footer>
  );
}