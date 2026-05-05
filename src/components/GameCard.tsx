import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, Gamepad2 } from "lucide-react";

interface GameCardProps {
  title: string;
  description: string;
  href: string;
  icon: React.ReactNode;
  minPlayers: number;
  maxPlayers: number;
  difficulty: "Easy" | "Medium" | "Hard";
  available: boolean;
}

export function GameCard({
  title,
  description,
  href,
  icon,
  minPlayers,
  maxPlayers,
  difficulty,
  available,
}: GameCardProps) {
  return (
    <Link href={available ? href : "#"} className={!available ? "pointer-events-none" : ""}>
      <Card className="game-card-hover border-2 border-border bg-card relative overflow-hidden group">
        {!available && (
          <div className="absolute inset-0 bg-muted/50 backdrop-blur-sm z-10 flex items-center justify-center">
            <Badge variant="secondary" className="text-lg px-6 py-2 font-display">
              Coming Soon
            </Badge>
          </div>
        )}
        
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500" />
        
        <CardHeader className="relative z-0">
          <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center mb-4 group-hover:bg-primary/30 transition-colors">
            <div className="text-primary scale-125">
              {icon}
            </div>
          </div>
          
          <CardTitle className="text-2xl font-display text-foreground">
            {title}
          </CardTitle>
          
          <CardDescription className="text-base text-muted-foreground">
            {description}
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-3">
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Users className="w-4 h-4" />
              <span>{minPlayers}-{maxPlayers} players</span>
            </div>
            
            <Badge 
              variant={difficulty === "Easy" ? "secondary" : difficulty === "Medium" ? "default" : "destructive"}
              className="font-display"
            >
              {difficulty}
            </Badge>
          </div>

          {available && (
            <div className="flex items-center gap-2 text-primary font-semibold text-sm group-hover:gap-3 transition-all">
              <Gamepad2 className="w-4 h-4" />
              <span>Play Now</span>
            </div>
          )}
        </CardContent>
      </Card>
    </Link>
  );
}