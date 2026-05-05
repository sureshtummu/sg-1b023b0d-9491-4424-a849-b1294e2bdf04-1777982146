import { ChessPiece, ChessColor, PieceType, ChessGameState, ChessMove } from "@/types/chess";

export function initializeBoard(): (ChessPiece | null)[][] {
  const board: (ChessPiece | null)[][] = Array(8).fill(null).map(() => Array(8).fill(null));
  
  const backRow: PieceType[] = ["rook", "knight", "bishop", "queen", "king", "bishop", "knight", "rook"];
  
  for (let i = 0; i < 8; i++) {
    board[0][i] = { type: backRow[i], color: "black" };
    board[1][i] = { type: "pawn", color: "black" };
    board[6][i] = { type: "pawn", color: "white" };
    board[7][i] = { type: backRow[i], color: "white" };
  }
  
  return board;
}

export function initializeChessGame(): ChessGameState {
  return {
    board: initializeBoard(),
    currentTurn: "white",
    selectedSquare: null,
    validMoves: [],
    moveHistory: [],
    isCheck: false,
    isCheckmate: false,
    isStalemate: false,
    winner: null,
    capturedPieces: {
      white: [],
      black: [],
    },
  };
}

export function isValidMove(
  board: (ChessPiece | null)[][],
  from: [number, number],
  to: [number, number],
  piece: ChessPiece
): boolean {
  const [fromRow, fromCol] = from;
  const [toRow, toCol] = to;
  
  if (toRow < 0 || toRow > 7 || toCol < 0 || toCol > 7) return false;
  
  const targetPiece = board[toRow][toCol];
  if (targetPiece && targetPiece.color === piece.color) return false;
  
  const rowDiff = Math.abs(toRow - fromRow);
  const colDiff = Math.abs(toCol - fromCol);
  
  switch (piece.type) {
    case "pawn":
      return isValidPawnMove(board, from, to, piece);
    case "rook":
      return (rowDiff === 0 || colDiff === 0) && isPathClear(board, from, to);
    case "knight":
      return (rowDiff === 2 && colDiff === 1) || (rowDiff === 1 && colDiff === 2);
    case "bishop":
      return rowDiff === colDiff && isPathClear(board, from, to);
    case "queen":
      return (rowDiff === colDiff || rowDiff === 0 || colDiff === 0) && isPathClear(board, from, to);
    case "king":
      return rowDiff <= 1 && colDiff <= 1;
    default:
      return false;
  }
}

function isValidPawnMove(
  board: (ChessPiece | null)[][],
  from: [number, number],
  to: [number, number],
  piece: ChessPiece
): boolean {
  const [fromRow, fromCol] = from;
  const [toRow, toCol] = to;
  const direction = piece.color === "white" ? -1 : 1;
  const startRow = piece.color === "white" ? 6 : 1;
  
  if (toCol === fromCol) {
    if (toRow === fromRow + direction && !board[toRow][toCol]) {
      return true;
    }
    if (fromRow === startRow && toRow === fromRow + 2 * direction && 
        !board[toRow][toCol] && !board[fromRow + direction][fromCol]) {
      return true;
    }
  }
  
  if (Math.abs(toCol - fromCol) === 1 && toRow === fromRow + direction) {
    return board[toRow][toCol] !== null && board[toRow][toCol]!.color !== piece.color;
  }
  
  return false;
}

function isPathClear(
  board: (ChessPiece | null)[][],
  from: [number, number],
  to: [number, number]
): boolean {
  const [fromRow, fromCol] = from;
  const [toRow, toCol] = to;
  
  const rowDir = toRow > fromRow ? 1 : toRow < fromRow ? -1 : 0;
  const colDir = toCol > fromCol ? 1 : toCol < fromCol ? -1 : 0;
  
  let currentRow = fromRow + rowDir;
  let currentCol = fromCol + colDir;
  
  while (currentRow !== toRow || currentCol !== toCol) {
    if (board[currentRow][currentCol] !== null) return false;
    currentRow += rowDir;
    currentCol += colDir;
  }
  
  return true;
}

export function getAllValidMoves(
  board: (ChessPiece | null)[][],
  position: [number, number]
): [number, number][] {
  const piece = board[position[0]][position[1]];
  if (!piece) return [];
  
  const validMoves: [number, number][] = [];
  
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      if (isValidMove(board, position, [row, col], piece)) {
        validMoves.push([row, col]);
      }
    }
  }
  
  return validMoves;
}

export function makeMove(
  gameState: ChessGameState,
  from: [number, number],
  to: [number, number]
): ChessGameState {
  const newBoard = gameState.board.map(row => [...row]);
  const piece = newBoard[from[0]][from[1]];
  
  if (!piece) return gameState;
  
  const capturedPiece = newBoard[to[0]][to[1]];
  
  newBoard[to[0]][to[1]] = { ...piece, hasMoved: true };
  newBoard[from[0]][from[1]] = null;
  
  const newCapturedPieces = { ...gameState.capturedPieces };
  if (capturedPiece) {
    newCapturedPieces[piece.color].push(capturedPiece);
  }
  
  const move: ChessMove = { from, to, piece, captured: capturedPiece || undefined };
  
  const isCheck = isKingInCheck(newBoard, gameState.currentTurn === "white" ? "black" : "white");
  const nextTurn = gameState.currentTurn === "white" ? "black" : "white";
  
  return {
    ...gameState,
    board: newBoard,
    currentTurn: nextTurn,
    selectedSquare: null,
    validMoves: [],
    moveHistory: [...gameState.moveHistory, move],
    isCheck,
    capturedPieces: newCapturedPieces,
  };
}

function isKingInCheck(board: (ChessPiece | null)[][], kingColor: ChessColor): boolean {
  let kingPosition: [number, number] | null = null;
  
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const piece = board[row][col];
      if (piece && piece.type === "king" && piece.color === kingColor) {
        kingPosition = [row, col];
        break;
      }
    }
    if (kingPosition) break;
  }
  
  if (!kingPosition) return false;
  
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const piece = board[row][col];
      if (piece && piece.color !== kingColor) {
        if (isValidMove(board, [row, col], kingPosition, piece)) {
          return true;
        }
      }
    }
  }
  
  return false;
}

export function getPieceSymbol(piece: ChessPiece): string {
  const symbols = {
    king: piece.color === "white" ? "♔" : "♚",
    queen: piece.color === "white" ? "♕" : "♛",
    rook: piece.color === "white" ? "♖" : "♜",
    bishop: piece.color === "white" ? "♗" : "♝",
    knight: piece.color === "white" ? "♘" : "♞",
    pawn: piece.color === "white" ? "♙" : "♟",
  };
  
  return symbols[piece.type];
}