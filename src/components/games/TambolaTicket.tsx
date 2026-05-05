import { TambolaTicket } from "@/types/tambola";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface TambolaTicketProps {
  ticket: TambolaTicket;
  calledNumbers: number[];
  onMarkNumber: (number: number) => void;
  onClaim: (winType: "topLine" | "middleLine" | "bottomLine" | "fullHouse") => void;
  canClaim: boolean;
}

export function TambolaTicketDisplay({ 
  ticket, 
  calledNumbers, 
  onMarkNumber, 
  onClaim,
  canClaim 
}: TambolaTicketProps) {
  const isNumberCalled = (num: number | null) => {
    if (num === null) return false;
    return calledNumbers.includes(num);
  };

  const isNumberMarked = (num: number | null) => {
    if (num === null) return false;
    return ticket.markedNumbers.has(num);
  };

  const checkLineComplete = (rowIndex: number): boolean => {
    return ticket.numbers[rowIndex].every(
      num => num === null || ticket.markedNumbers.has(num)
    );
  };

  const checkFullHouse = (): boolean => {
    return ticket.numbers.flat().every(
      num => num === null || ticket.markedNumbers.has(num)
    );
  };

  return (
    <div className="space-y-4">
      <div className="border-4 border-foreground rounded-xl overflow-hidden bg-card shadow-lg">
        {ticket.numbers.map((row, rowIndex) => (
          <div key={rowIndex} className="grid grid-cols-9 border-b-2 last:border-b-0 border-foreground/20">
            {row.map((num, colIndex) => (
              <div
                key={colIndex}
                onClick={() => num && isNumberCalled(num) && !isNumberMarked(num) && onMarkNumber(num)}
                className={cn(
                  "aspect-square flex items-center justify-center border-r last:border-r-0 border-foreground/20",
                  "text-lg md:text-xl font-display font-bold transition-all",
                  num === null ? "bg-muted/30" : "bg-card",
                  isNumberMarked(num) && "bg-accent text-white",
                  isNumberCalled(num) && !isNumberMarked(num) && "ring-2 ring-inset ring-primary animate-pulse cursor-pointer hover:bg-primary/10",
                  !isNumberCalled(num) && num !== null && "text-muted-foreground"
                )}
              >
                {num || ""}
              </div>
            ))}
          </div>
        ))}
      </div>

      {canClaim && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          <Button
            onClick={() => onClaim("topLine")}
            disabled={!checkLineComplete(0)}
            variant={checkLineComplete(0) ? "default" : "outline"}
            size="sm"
            className="rounded-xl text-xs"
          >
            Top Line
          </Button>
          <Button
            onClick={() => onClaim("middleLine")}
            disabled={!checkLineComplete(1)}
            variant={checkLineComplete(1) ? "default" : "outline"}
            size="sm"
            className="rounded-xl text-xs"
          >
            Middle Line
          </Button>
          <Button
            onClick={() => onClaim("bottomLine")}
            disabled={!checkLineComplete(2)}
            variant={checkLineComplete(2) ? "default" : "outline"}
            size="sm"
            className="rounded-xl text-xs"
          >
            Bottom Line
          </Button>
          <Button
            onClick={() => onClaim("fullHouse")}
            disabled={!checkFullHouse()}
            variant={checkFullHouse() ? "default" : "outline"}
            size="sm"
            className="rounded-xl text-xs"
          >
            Full House
          </Button>
        </div>
      )}
    </div>
  );
}

interface CalledNumbersDisplayProps {
  calledNumbers: number[];
  lastCalled: number | null;
}

export function CalledNumbersDisplay({ calledNumbers, lastCalled }: CalledNumbersDisplayProps) {
  return (
    <div className="space-y-4">
      {lastCalled && (
        <div className="text-center p-8 bg-primary/10 rounded-3xl border-4 border-primary">
          <p className="text-sm font-display text-muted-foreground mb-2">Last Called</p>
          <p className="text-6xl font-display font-bold text-primary animate-bounce-in">
            {lastCalled}
          </p>
        </div>
      )}

      <div className="bg-muted/30 rounded-xl p-4">
        <h4 className="font-display font-bold text-foreground mb-3 text-sm">
          Called Numbers ({calledNumbers.length}/90)
        </h4>
        <div className="grid grid-cols-10 gap-1 max-h-64 overflow-y-auto">
          {Array.from({ length: 90 }, (_, i) => i + 1).map(num => (
            <div
              key={num}
              className={cn(
                "aspect-square rounded-lg flex items-center justify-center text-xs font-display font-bold transition-all",
                calledNumbers.includes(num)
                  ? "bg-accent text-white scale-100"
                  : "bg-card/50 text-muted-foreground/30 scale-90"
              )}
            >
              {num}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}