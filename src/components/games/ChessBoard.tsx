import { ChessGameState, ChessPiece } from "@/types/chess";
import { getPieceSymbol } from "@/lib/chessGame";
import { cn } from "@/lib/utils";

interface ChessBoardProps {
  gameState: ChessGameState;
  onSquareClick: (row: number, col: number) => void;
}

export function ChessBoard({ gameState, onSquareClick }: ChessBoardProps) {
  const files = ["a", "b", "c", "d", "e", "f", "g", "h"];
  const ranks = ["8", "7", "6", "5", "4", "3", "2", "1"];

  const isSquareLight = (row: number, col: number) => (row + col) % 2 === 0;
  const isSelected = (row: number, col: number) =>
    gameState.selectedSquare?.[0] === row && gameState.selectedSquare?.[1] === col;
  const isValidMove = (row: number, col: number) =>
    gameState.validMoves.some(([r, c]) => r === row && c === col);

  return (
    <div className="inline-block">
      <div className="grid grid-cols-8 border-4 border-foreground rounded-xl overflow-hidden shadow-2xl">
        {Array.from({ length: 8 }).map((_, row) =>
          Array.from({ length: 8 }).map((_, col) => {
            const piece = gameState.board[row][col];
            const light = isSquareLight(row, col);
            const selected = isSelected(row, col);
            const valid = isValidMove(row, col);

            return (
              <div
                key={`${row}-${col}`}
                onClick={() => onSquareClick(row, col)}
                className={cn(
                  "w-16 h-16 md:w-20 md:h-20 flex items-center justify-center cursor-pointer relative transition-all",
                  light ? "bg-cream hover:bg-cream/80" : "bg-secondary hover:bg-secondary/80",
                  selected && "ring-4 ring-primary ring-inset",
                  valid && "ring-4 ring-accent ring-inset"
                )}
              >
                {piece && (
                  <span className="text-5xl md:text-6xl select-none">
                    {getPieceSymbol(piece)}
                  </span>
                )}
                
                {valid && !piece && (
                  <div className="w-4 h-4 rounded-full bg-accent/50" />
                )}
                
                {valid && piece && (
                  <div className="absolute inset-0 border-4 border-accent rounded-lg" />
                )}

                {col === 0 && (
                  <div className="absolute left-1 top-1 text-xs font-display font-bold opacity-50">
                    {ranks[row]}
                  </div>
                )}
                
                {row === 7 && (
                  <div className="absolute right-1 bottom-1 text-xs font-display font-bold opacity-50">
                    {files[col]}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

interface CapturedPiecesProps {
  pieces: ChessPiece[];
  color: "white" | "black";
}

export function CapturedPieces({ pieces, color }: CapturedPiecesProps) {
  if (pieces.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2 p-4 bg-muted/30 rounded-xl">
      {pieces.map((piece, i) => (
        <span key={i} className="text-3xl opacity-60">
          {getPieceSymbol(piece)}
        </span>
      ))}
    </div>
  );
}