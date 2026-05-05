export interface TambolaTicket {
  id: string;
  numbers: (number | null)[][];
  markedNumbers: Set<number>;
}

export interface TambolaPlayer {
  id: string;
  name: string;
  tickets: TambolaTicket[];
  claims: {
    topLine?: boolean;
    middleLine?: boolean;
    bottomLine?: boolean;
    fullHouse?: boolean;
  };
}

export interface TambolaGameState {
  players: TambolaPlayer[];
  currentPlayer: number;
  calledNumbers: number[];
  lastCalledNumber: number | null;
  remainingNumbers: number[];
  isGameActive: boolean;
  winners: {
    topLine: string | null;
    middleLine: string | null;
    bottomLine: string | null;
    fullHouse: string | null;
  };
}

export type TambolaWinType = "topLine" | "middleLine" | "bottomLine" | "fullHouse";