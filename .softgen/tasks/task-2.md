---
title: Uno Card Game
status: done
priority: high
type: feature
tags: [game, uno, multiplayer]
created_by: agent
created_at: 2026-05-05T11:25:01Z
position: 2
---

## Notes
Classic Uno with official rules. 2-4 players. Support for online multiplayer, offline pass-and-play, and AI opponents.

## Checklist
- [x] Create Uno game page with card deck interface
- [x] Implement game state: player hands, draw pile, discard pile, current player
- [x] Add card rendering (colors: red, yellow, green, blue, black)
- [x] Implement Uno rules (matching color/number, special cards: Skip, Reverse, Draw Two, Wild, Wild Draw Four)
- [x] Add turn management and card play validation
- [x] Create multiplayer room system (Supabase realtime)
- [x] Implement "UNO!" button and penalty logic
- [x] Add AI opponent logic for computer players
- [x] Game end detection and scoring

## Acceptance
- Players can play Uno following official rules
- Multiplayer synchronization works in real-time
- AI opponents make valid moves