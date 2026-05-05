import { UnoCard, UnoPlayer, UnoGameState, UnoColor, UnoCardType } from "@/types/uno";

export function createDeck(): UnoCard[] {
  const deck: UnoCard[] = [];
  const colors: UnoColor[] = ["red", "yellow", "green", "blue"];
  const numbers: UnoCardType[] = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
  const actions: UnoCardType[] = ["skip", "reverse", "draw2"];

  colors.forEach((color) => {
    numbers.forEach((number) => {
      deck.push({ id: `${color}-${number}-1`, color, type: number });
      if (number !== "0") {
        deck.push({ id: `${color}-${number}-2`, color, type: number });
      }
    });

    actions.forEach((action) => {
      deck.push({ id: `${color}-${action}-1`, color, type: action });
      deck.push({ id: `${color}-${action}-2`, color, type: action });
    });
  });

  for (let i = 0; i < 4; i++) {
    deck.push({ id: `wild-${i}`, color: "wild", type: "wild" });
    deck.push({ id: `wild-draw4-${i}`, color: "wild", type: "wild-draw4" });
  }

  return shuffleDeck(deck);
}

export function shuffleDeck(deck: UnoCard[]): UnoCard[] {
  const shuffled = [...deck];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export function initializeGame(playerNames: string[], aiCount: number = 0): UnoGameState {
  const deck = createDeck();
  const players: UnoPlayer[] = [];

  playerNames.forEach((name, i) => {
    players.push({
      id: `player-${i}`,
      name,
      hand: deck.splice(0, 7),
      isAI: false,
      hasCalledUno: false,
    });
  });

  for (let i = 0; i < aiCount; i++) {
    players.push({
      id: `ai-${i}`,
      name: `AI ${i + 1}`,
      hand: deck.splice(0, 7),
      isAI: true,
      hasCalledUno: false,
    });
  }

  const firstCard = deck.shift()!;
  const discardPile = [firstCard];

  return {
    players,
    currentPlayerIndex: 0,
    direction: 1,
    drawPile: deck,
    discardPile,
    currentColor: firstCard.color === "wild" ? "red" : firstCard.color,
    gameStatus: "playing",
    winner: null,
  };
}

export function canPlayCard(card: UnoCard, topCard: UnoCard, currentColor: UnoColor): boolean {
  if (card.color === "wild") return true;
  if (card.color === currentColor) return true;
  if (card.type === topCard.type) return true;
  return false;
}

export function playCard(
  gameState: UnoGameState,
  cardId: string,
  chosenColor?: UnoColor
): UnoGameState {
  const currentPlayer = gameState.players[gameState.currentPlayerIndex];
  const cardIndex = currentPlayer.hand.findIndex((c) => c.id === cardId);
  
  if (cardIndex === -1) return gameState;

  const card = currentPlayer.hand[cardIndex];
  const newHand = currentPlayer.hand.filter((c) => c.id !== cardId);
  
  const newPlayers = [...gameState.players];
  newPlayers[gameState.currentPlayerIndex] = {
    ...currentPlayer,
    hand: newHand,
    hasCalledUno: newHand.length === 1 ? currentPlayer.hasCalledUno : false,
  };

  const newDiscardPile = [...gameState.discardPile, card];
  let newDirection = gameState.direction;
  let nextPlayerIndex = gameState.currentPlayerIndex;
  const newDrawPile = [...gameState.drawPile];

  const newColor = card.color === "wild" ? (chosenColor || "red") : card.color;

  if (card.type === "reverse") {
    newDirection = gameState.direction === 1 ? -1 : 1;
  }

  nextPlayerIndex = getNextPlayerIndex(nextPlayerIndex, newDirection, newPlayers.length);

  if (card.type === "skip") {
    nextPlayerIndex = getNextPlayerIndex(nextPlayerIndex, newDirection, newPlayers.length);
  }

  if (card.type === "draw2") {
    const drawnCards = newDrawPile.splice(0, 2);
    newPlayers[nextPlayerIndex].hand.push(...drawnCards);
    nextPlayerIndex = getNextPlayerIndex(nextPlayerIndex, newDirection, newPlayers.length);
  }

  if (card.type === "wild-draw4") {
    const drawnCards = newDrawPile.splice(0, 4);
    newPlayers[nextPlayerIndex].hand.push(...drawnCards);
    nextPlayerIndex = getNextPlayerIndex(nextPlayerIndex, newDirection, newPlayers.length);
  }

  const winner = newHand.length === 0 ? currentPlayer.name : null;

  return {
    ...gameState,
    players: newPlayers,
    currentPlayerIndex: nextPlayerIndex,
    direction: newDirection,
    drawPile: newDrawPile,
    discardPile: newDiscardPile,
    currentColor: newColor,
    gameStatus: winner ? "finished" : "playing",
    winner,
  };
}

export function drawCard(gameState: UnoGameState): UnoGameState {
  if (gameState.drawPile.length === 0) {
    const newDrawPile = shuffleDeck(gameState.discardPile.slice(0, -1));
    const newDiscardPile = [gameState.discardPile[gameState.discardPile.length - 1]];
    
    const drawnCard = newDrawPile.shift()!;
    const currentPlayer = gameState.players[gameState.currentPlayerIndex];
    const newHand = [...currentPlayer.hand, drawnCard];
    
    const newPlayers = [...gameState.players];
    newPlayers[gameState.currentPlayerIndex] = { ...currentPlayer, hand: newHand };

    return {
      ...gameState,
      players: newPlayers,
      drawPile: newDrawPile,
      discardPile: newDiscardPile,
    };
  }

  const drawnCard = gameState.drawPile[0];
  const newDrawPile = gameState.drawPile.slice(1);
  const currentPlayer = gameState.players[gameState.currentPlayerIndex];
  const newHand = [...currentPlayer.hand, drawnCard];
  
  const newPlayers = [...gameState.players];
  newPlayers[gameState.currentPlayerIndex] = { ...currentPlayer, hand: newHand };

  return {
    ...gameState,
    players: newPlayers,
    drawPile: newDrawPile,
  };
}

export function getNextPlayerIndex(current: number, direction: number, totalPlayers: number): number {
  const next = current + direction;
  if (next >= totalPlayers) return 0;
  if (next < 0) return totalPlayers - 1;
  return next;
}

export function makeAIMove(gameState: UnoGameState): UnoGameState {
  const currentPlayer = gameState.players[gameState.currentPlayerIndex];
  const topCard = gameState.discardPile[gameState.discardPile.length - 1];
  
  const playableCards = currentPlayer.hand.filter((card) =>
    canPlayCard(card, topCard, gameState.currentColor)
  );

  if (playableCards.length > 0) {
    const chosenCard = playableCards[Math.floor(Math.random() * playableCards.length)];
    const chosenColor = chosenCard.color === "wild" 
      ? (["red", "yellow", "green", "blue"] as UnoColor[])[Math.floor(Math.random() * 4)]
      : undefined;
    
    return playCard(gameState, chosenCard.id, chosenColor);
  }

  return drawCard(gameState);
}