export type UnoColor = "red" | "yellow" | "green" | "blue" | "wild";

export type UnoCardType = 
  | "0" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9"
  | "skip" | "reverse" | "draw2"
  | "wild" | "wild-draw4";

export interface UnoCard {
  id: string;
  color: UnoColor;
  type: UnoCardType;
}

export interface UnoPlayer {
  id: string;
  name: string;
  hand: UnoCard[];
  isAI: boolean;
  hasCalledUno: boolean;
}

export interface UnoGameState {
  players: UnoPlayer[];
  currentPlayerIndex: number;
  direction: 1 | -1;
  drawPile: UnoCard[];
  discardPile: UnoCard[];
  currentColor: UnoColor;
  gameStatus: "setup" | "playing" | "finished";
  winner: string | null;
}

export type UnoAction =
  | { type: "PLAY_CARD"; cardId: string; chosenColor?: UnoColor }
  | { type: "DRAW_CARD" }
  | { type: "CALL_UNO" }
  | { type: "NEXT_TURN" };