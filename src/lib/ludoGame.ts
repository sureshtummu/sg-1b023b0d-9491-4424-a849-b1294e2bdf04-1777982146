import { LudoPlayer, LudoToken, LudoGameState, LudoColor, LUDO_PATHS, SAFE_POSITIONS } from "@/types/ludo";

export function initializeLudoGame(playerConfigs: { name: string; color: LudoColor; isAI: boolean }[]): LudoGameState {
  const players: LudoPlayer[] = playerConfigs.map(config => ({
    id: Math.random().toString(36).substr(2, 9),
    name: config.name,
    color: config.color,
    isAI: config.isAI,
    tokens: Array(4).fill(null).map((_, i) => ({
      id: `${config.color}-${i}`,
      color: config.color,
      position: -1,
      isHome: true,
      isFinished: false,
    })),
  }));

  return {
    players,
    currentPlayerIndex: 0,
    diceValue: null,
    canRoll: true,
    selectedTokenId: null,
    winner: null,
    moveHistory: [],
  };
}

export function rollDice(): number {
  return Math.floor(Math.random() * 6) + 1;
}

export function canTokenMove(token: LudoToken, diceValue: number, allTokens: LudoToken[]): boolean {
  if (token.isFinished) return false;
  
  if (token.isHome) {
    return diceValue === 6;
  }
  
  const newPosition = token.position + diceValue;
  const path = LUDO_PATHS[token.color];
  
  if (newPosition > 50) return false;
  
  if (newPosition === 51) return true;
  
  const actualBoardPosition = path[newPosition];
  const tokensOnPosition = allTokens.filter(
    t => !t.isHome && !t.isFinished && t.position >= 0 && LUDO_PATHS[t.color][t.position] === actualBoardPosition
  );
  
  const sameColorTokens = tokensOnPosition.filter(t => t.color === token.color);
  
  return sameColorTokens.length === 0;
}

export function getMovableTokens(player: LudoPlayer, diceValue: number, allPlayers: LudoPlayer[]): LudoToken[] {
  const allTokens = allPlayers.flatMap(p => p.tokens);
  return player.tokens.filter(token => canTokenMove(token, diceValue, allTokens));
}

export function moveToken(
  gameState: LudoGameState,
  tokenId: string,
  diceValue: number
): LudoGameState {
  const currentPlayer = gameState.players[gameState.currentPlayerIndex];
  const token = currentPlayer.tokens.find(t => t.id === tokenId);
  
  if (!token) return gameState;
  
  const allTokens = gameState.players.flatMap(p => p.tokens);
  if (!canTokenMove(token, diceValue, allTokens)) return gameState;
  
  const newPlayers = gameState.players.map(player => {
    if (player.id !== currentPlayer.id) return player;
    
    const newTokens = player.tokens.map(t => {
      if (t.id !== tokenId) return t;
      
      if (t.isHome && diceValue === 6) {
        return { ...t, isHome: false, position: 0 };
      }
      
      const newPosition = t.position + diceValue;
      
      if (newPosition === 51) {
        return { ...t, position: 51, isFinished: true };
      }
      
      return { ...t, position: newPosition };
    });
    
    return { ...player, tokens: newTokens };
  });
  
  const movedToken = newPlayers[gameState.currentPlayerIndex].tokens.find(t => t.id === tokenId)!;
  const actualBoardPosition = movedToken.isFinished ? -1 : LUDO_PATHS[movedToken.color][movedToken.position];
  
  const capturedPlayers = newPlayers.map(player => {
    if (player.id === currentPlayer.id) return player;
    if (!SAFE_POSITIONS.includes(actualBoardPosition)) {
      const capturedTokens = player.tokens.map(t => {
        if (t.isHome || t.isFinished) return t;
        const tPosition = LUDO_PATHS[t.color][t.position];
        if (tPosition === actualBoardPosition) {
          return { ...t, position: -1, isHome: true };
        }
        return t;
      });
      return { ...player, tokens: capturedTokens };
    }
    return player;
  });
  
  const winner = capturedPlayers.find(p => p.tokens.every(t => t.isFinished));
  
  const shouldRollAgain = diceValue === 6 && !winner;
  const nextPlayerIndex = shouldRollAgain 
    ? gameState.currentPlayerIndex 
    : (gameState.currentPlayerIndex + 1) % gameState.players.length;
  
  return {
    ...gameState,
    players: capturedPlayers,
    currentPlayerIndex: nextPlayerIndex,
    diceValue: shouldRollAgain ? diceValue : null,
    canRoll: shouldRollAgain ? true : true,
    selectedTokenId: null,
    winner: winner || null,
    moveHistory: [
      ...gameState.moveHistory,
      `${currentPlayer.name} rolled ${diceValue} and moved ${token.color} token`,
    ],
  };
}

export function getTokenColor(color: LudoColor): string {
  const colors = {
    red: "bg-red-500",
    blue: "bg-blue-500",
    green: "bg-green-500",
    yellow: "bg-yellow-500",
  };
  return colors[color];
}