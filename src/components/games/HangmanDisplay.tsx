import { getHangmanParts } from "@/lib/hangmanGame";
import { cn } from "@/lib/utils";

interface HangmanDisplayProps {
  wrongGuesses: number;
  maxWrongGuesses: number;
}

export function HangmanDisplay({ wrongGuesses, maxWrongGuesses }: HangmanDisplayProps) {
  const parts = getHangmanParts(wrongGuesses);
  
  return (
    <div className="flex flex-col items-center justify-center p-8 bg-muted/30 rounded-3xl border-2 border-border">
      <svg
        width="200"
        height="250"
        viewBox="0 0 200 250"
        className="mb-4"
      >
        <line x1="10" y1="230" x2="150" y2="230" stroke="currentColor" strokeWidth="4" className="text-foreground" />
        <line x1="50" y1="230" x2="50" y2="20" stroke="currentColor" strokeWidth="4" className="text-foreground" />
        <line x1="50" y1="20" x2="130" y2="20" stroke="currentColor" strokeWidth="4" className="text-foreground" />
        <line x1="130" y1="20" x2="130" y2="50" stroke="currentColor" strokeWidth="4" className="text-foreground" />
        
        {parts.includes("head") && (
          <circle cx="130" cy="70" r="20" stroke="currentColor" strokeWidth="4" fill="none" className="text-primary animate-fade-in" />
        )}
        
        {parts.includes("body") && (
          <line x1="130" y1="90" x2="130" y2="150" stroke="currentColor" strokeWidth="4" className="text-primary animate-fade-in" />
        )}
        
        {parts.includes("left-arm") && (
          <line x1="130" y1="110" x2="100" y2="130" stroke="currentColor" strokeWidth="4" className="text-primary animate-fade-in" />
        )}
        
        {parts.includes("right-arm") && (
          <line x1="130" y1="110" x2="160" y2="130" stroke="currentColor" strokeWidth="4" className="text-primary animate-fade-in" />
        )}
        
        {parts.includes("left-leg") && (
          <line x1="130" y1="150" x2="110" y2="190" stroke="currentColor" strokeWidth="4" className="text-primary animate-fade-in" />
        )}
        
        {parts.includes("right-leg") && (
          <line x1="130" y1="150" x2="150" y2="190" stroke="currentColor" strokeWidth="4" className="text-primary animate-fade-in" />
        )}
      </svg>
      
      <div className="text-center space-y-2">
        <p className="text-sm font-display text-muted-foreground">
          Wrong Guesses: {wrongGuesses} / {maxWrongGuesses}
        </p>
        <div className="flex gap-1">
          {Array.from({ length: maxWrongGuesses }).map((_, i) => (
            <div
              key={i}
              className={cn(
                "w-3 h-3 rounded-full",
                i < wrongGuesses ? "bg-primary" : "bg-muted"
              )}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

interface LetterButtonProps {
  letter: string;
  onClick: (letter: string) => void;
  disabled: boolean;
}

export function LetterButton({ letter, onClick, disabled }: LetterButtonProps) {
  return (
    <button
      onClick={() => onClick(letter)}
      disabled={disabled}
      className={cn(
        "w-10 h-10 sm:w-12 sm:h-12 rounded-xl font-display font-bold text-lg transition-all",
        "border-2 border-border hover:border-primary hover:scale-110",
        "disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:border-border",
        "bg-card hover:bg-primary/10 active:scale-95"
      )}
    >
      {letter}
    </button>
  );
}