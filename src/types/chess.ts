export type ChessColor = "white" | "black";
export type PieceType = "king" | "queen" | "rook" | "bishop" | "knight" | "pawn";

export interface ChessPiece {
  type: PieceType;
  color: ChessColor;
  hasMoved?: boolean;
}

export interface ChessSquare {
  piece: ChessPiece | null;
  position: [number, number];
}

export interface ChessMove {
  from: [number, number];
  to: [number, number];
  piece: ChessPiece;
  captured?: ChessPiece;
  isPromotion?: boolean;
  isCastling?: boolean;
  isEnPassant?: boolean;
}

export interface ChessGameState {
  board: (ChessPiece | null)[][];
  currentTurn: ChessColor;
  selectedSquare: [number, number] | null;
  validMoves: [number, number][];
  moveHistory: ChessMove[];
  isCheck: boolean;
  isCheckmate: boolean;
  isStalemate: boolean;
  winner: ChessColor | null;
  capturedPieces: {
    white: ChessPiece[];
    black: ChessPiece[];
  };
}