import { TambolaTicket, TambolaPlayer, TambolaGameState, TambolaWinType } from "@/types/tambola";

function generateTicket(): TambolaTicket {
  const ticket: (number | null)[][] = Array(3).fill(null).map(() => Array(9).fill(null));
  
  const ranges = [
    [1, 9], [10, 19], [20, 29], [30, 39], [40, 49],
    [50, 59], [60, 69], [70, 79], [80, 90]
  ];
  
  for (let row = 0; row < 3; row++) {
    const filledColumns = new Set<number>();
    while (filledColumns.size < 5) {
      filledColumns.add(Math.floor(Math.random() * 9));
    }
    
    Array.from(filledColumns).forEach(col => {
      const [min, max] = ranges[col];
      let num: number;
      do {
        num = Math.floor(Math.random() * (max - min + 1)) + min;
      } while (
        ticket[0][col] === num || 
        ticket[1][col] === num || 
        ticket[2][col] === num
      );
      ticket[row][col] = num;
    });
  }
  
  for (let col = 0; col < 9; col++) {
    const columnNumbers = [ticket[0][col], ticket[1][col], ticket[2][col]]
      .filter(n => n !== null) as number[];
    columnNumbers.sort((a, b) => a - b);
    
    let idx = 0;
    for (let row = 0; row < 3; row++) {
      if (ticket[row][col] !== null) {
        ticket[row][col] = columnNumbers[idx++];
      }
    }
  }
  
  return {
    id: Math.random().toString(36).substr(2, 9),
    numbers: ticket,
    markedNumbers: new Set(),
  };
}

export function initializeTambolaGame(playerNames: string[], ticketsPerPlayer: number = 1): TambolaGameState {
  const players: TambolaPlayer[] = playerNames.map(name => ({
    id: Math.random().toString(36).substr(2, 9),
    name,
    tickets: Array(ticketsPerPlayer).fill(null).map(() => generateTicket()),
    claims: {},
  }));
  
  const allNumbers = Array.from({ length: 90 }, (_, i) => i + 1);
  
  return {
    players,
    currentPlayer: 0,
    calledNumbers: [],
    lastCalledNumber: null,
    remainingNumbers: shuffleArray(allNumbers),
    isGameActive: true,
    winners: {
      topLine: null,
      middleLine: null,
      bottomLine: null,
      fullHouse: null,
    },
  };
}

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export function callNextNumber(gameState: TambolaGameState): TambolaGameState {
  if (gameState.remainingNumbers.length === 0) {
    return { ...gameState, isGameActive: false };
  }
  
  const [nextNumber, ...remaining] = gameState.remainingNumbers;
  
  return {
    ...gameState,
    calledNumbers: [...gameState.calledNumbers, nextNumber],
    lastCalledNumber: nextNumber,
    remainingNumbers: remaining,
  };
}

export function markNumber(
  gameState: TambolaGameState,
  playerId: string,
  ticketId: string,
  number: number
): TambolaGameState {
  const newPlayers = gameState.players.map(player => {
    if (player.id !== playerId) return player;
    
    const newTickets = player.tickets.map(ticket => {
      if (ticket.id !== ticketId) return ticket;
      
      if (!gameState.calledNumbers.includes(number)) return ticket;
      
      const hasNumber = ticket.numbers.flat().includes(number);
      if (!hasNumber) return ticket;
      
      const newMarked = new Set(ticket.markedNumbers);
      newMarked.add(number);
      
      return {
        ...ticket,
        markedNumbers: newMarked,
      };
    });
    
    return {
      ...player,
      tickets: newTickets,
    };
  });
  
  return {
    ...gameState,
    players: newPlayers,
  };
}

export function validateClaim(
  ticket: TambolaTicket,
  winType: TambolaWinType
): boolean {
  const { numbers, markedNumbers } = ticket;
  
  switch (winType) {
    case "topLine":
      return numbers[0].every(num => num === null || markedNumbers.has(num));
    case "middleLine":
      return numbers[1].every(num => num === null || markedNumbers.has(num));
    case "bottomLine":
      return numbers[2].every(num => num === null || markedNumbers.has(num));
    case "fullHouse":
      return numbers.flat().every(num => num === null || markedNumbers.has(num));
    default:
      return false;
  }
}

export function claimWin(
  gameState: TambolaGameState,
  playerId: string,
  ticketId: string,
  winType: TambolaWinType
): TambolaGameState {
  const player = gameState.players.find(p => p.id === playerId);
  if (!player) return gameState;
  
  const ticket = player.tickets.find(t => t.id === ticketId);
  if (!ticket) return gameState;
  
  if (gameState.winners[winType]) return gameState;
  
  if (!validateClaim(ticket, winType)) return gameState;
  
  const newWinners = {
    ...gameState.winners,
    [winType]: player.name,
  };
  
  const newPlayers = gameState.players.map(p => {
    if (p.id !== playerId) return p;
    return {
      ...p,
      claims: {
        ...p.claims,
        [winType]: true,
      },
    };
  });
  
  const allWinnersClaimed = Object.values(newWinners).every(w => w !== null);
  
  return {
    ...gameState,
    winners: newWinners,
    players: newPlayers,
    isGameActive: !allWinnersClaimed,
  };
}

export function autoMarkTicket(
  gameState: TambolaGameState,
  playerId: string,
  ticketId: string
): TambolaGameState {
  let currentState = gameState;
  
  for (const number of gameState.calledNumbers) {
    currentState = markNumber(currentState, playerId, ticketId, number);
  }
  
  return currentState;
}